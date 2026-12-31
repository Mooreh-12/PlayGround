/* MQTTNet – lekki klient MQTT-over-WebSocket do obecności i zaproszeń online */
(function () {
  const BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt',
    'wss://test.mosquitto.org:8081/'
  ];
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function randomId() {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let s = '';
    for (let i = 0; i < 12; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return 'imp' + s;
  }
  function encodeLen(n) {
    const out = [];
    do { let b = n % 128; n = Math.floor(n / 128); if (n > 0) b |= 128; out.push(b); } while (n > 0);
    return out;
  }
  function encodeStr(s) {
    const b = enc.encode(s);
    return [b.length >> 8, b.length & 255, ...b];
  }
  function packet(typeByte, body) {
    return new Uint8Array([typeByte, ...encodeLen(body.length), ...body]);
  }
  function buildConnect(clientId) {
    const body = [0, 4, 77, 81, 84, 84, 4, 2, 0, 30, ...encodeStr(clientId)];
    return packet(0x10, body);
  }
  function buildSubscribe(pid, filter) {
    const body = [pid >> 8, pid & 255, ...encodeStr(filter), 0];
    return packet(0x82, body);
  }
  function buildPublish(topic, payload) {
    return packet(0x30, [...encodeStr(topic), ...enc.encode(payload)]);
  }
  function topicMatch(filter, topic) {
    if (filter === topic) return true;
    const f = filter.split('/'), t = topic.split('/');
    for (let i = 0; i < f.length; i++) {
      if (f[i] === '#') return true;
      if (f[i] === '+') { if (t[i] == null) return false; continue; }
      if (f[i] !== t[i]) return false;
    }
    return f.length === t.length;
  }

  const N = {
    clientId: randomId(),
    prefix: 'impresownia/v2/',
    status: 'idle',
    ws: null,
    brokers: BROKERS,
    brokerIdx: 0,
    pid: 1,
    rx: new Uint8Array(0),
    filters: new Map(),
    statusCb: null,
    reconnectTimer: null,
    pingTimer: null,
    connTimer: null,
    attempts: 0,
    closing: false,
    lastError: ''
  };

  function setStatus(s) {
    if (N.status === s) return;
    N.status = s;
    if (N.statusCb) { try { N.statusCb(s, N.lastError); } catch (e) {} }
  }
  function topicOf(name, extra) { return N.prefix + name + (extra ? '/' + extra : ''); }
  N.topic = topicOf;

  function clearTimers() {
    clearInterval(N.pingTimer); N.pingTimer = null;
    clearTimeout(N.connTimer); N.connTimer = null;
  }
  function scheduleReconnect() {
    if (N.closing || N.reconnectTimer) return;
    const delay = Math.min(6000, 1500 + N.attempts * 700);
    N.reconnectTimer = setTimeout(() => { N.reconnectTimer = null; open(); }, delay);
  }
  function dropSocket() {
    const ws = N.ws; N.ws = null;
    if (ws) {
      ws.onopen = ws.onmessage = ws.onerror = ws.onclose = null;
      try { ws.close(); } catch (e) {}
    }
  }
  function failBroker(reason) {
    if (N.closing) { setStatus('offline'); return; }
    clearTimers();
    N.lastError = reason || '';
    dropSocket();
    N.rx = new Uint8Array(0);
    N.attempts++;
    if (N.attempts % 2 === 0) N.brokerIdx = (N.brokerIdx + 1) % N.brokers.length;
    setStatus('offline');
    scheduleReconnect();
  }

  function open() {
    if (N.closing || N.ws) return;
    const url = N.brokers[N.brokerIdx];
    setStatus('connecting');
    let ws;
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { failBroker('WebSocket niedostępny'); return; }
    ws.binaryType = 'arraybuffer';
    N.ws = ws;
    let opened = false;
    ws.onopen = () => {
      if (N.ws !== ws) return;
      opened = true;
      try { ws.send(buildConnect(N.clientId)); } catch (e) { failBroker('Błąd połączenia'); return; }
      clearTimeout(N.connTimer);
      N.connTimer = setTimeout(() => { if (N.ws === ws && N.status !== 'online') failBroker('Brak odpowiedzi serwera'); }, 7000);
    };
    ws.onmessage = ev => {
      if (N.ws !== ws) return;
      const chunk = new Uint8Array(ev.data);
      const merged = new Uint8Array(N.rx.length + chunk.length);
      merged.set(N.rx, 0); merged.set(chunk, N.rx.length);
      N.rx = merged;
      parseBuffer();
    };
    ws.onerror = () => { if (N.ws === ws) failBroker('Błąd sieci'); };
    ws.onclose = () => {
      if (N.ws === ws) {
        if (!opened) failBroker('Nie udało się połączyć');
        else failBroker('Rozłączono');
      }
    };
  }

  function onConnected() {
    clearTimeout(N.connTimer); N.connTimer = null;
    N.attempts = 0;
    N.filters.forEach((set, filter) => sendSubscribe(filter));
    setStatus('online');
    clearInterval(N.pingTimer);
    N.pingTimer = setInterval(() => {
      if (N.ws && N.ws.readyState === 1) { try { N.ws.send(new Uint8Array([0xC0, 0x00])); } catch (e) {} }
    }, 18000);
  }

  function sendSubscribe(filter) {
    if (!N.ws || N.ws.readyState !== 1) return;
    const pid = N.pid++; if (N.pid > 65000) N.pid = 1;
    try { N.ws.send(buildSubscribe(pid, filter)); } catch (e) {}
  }

  function parseBuffer() {
    while (N.rx.length >= 2) {
      let mult = 1, len = 0, pos = 1, digit, done = false;
      while (pos < N.rx.length) {
        digit = N.rx[pos++];
        len += (digit & 127) * mult;
        mult *= 128;
        if ((digit & 128) === 0) { done = true; break; }
        if (pos > 5) { failBroker('Błąd pakietu'); return; }
      }
      if (!done || N.rx.length < pos + len) return;
      const packetBytes = N.rx.slice(0, pos + len);
      N.rx = N.rx.slice(pos + len);
      handlePacket(packetBytes, pos, len);
    }
  }

  function handlePacket(p, offset, len) {
    const type = p[0] >> 4;
    if (type === 2) { // CONNACK
      const rc = p[offset + 1];
      if (rc === 0) onConnected();
      else failBroker('Serwer odrzucił połączenie (kod ' + rc + ')');
      return;
    }
    if (type === 3) { // PUBLISH
      const qos = (p[0] >> 1) & 3;
      const tLen = (p[offset] << 8) | p[offset + 1];
      const topic = dec.decode(p.slice(offset + 2, offset + 2 + tLen));
      let payloadStart = offset + 2 + tLen;
      if (qos > 0) payloadStart += 2;
      const payloadText = dec.decode(p.slice(payloadStart, offset + len));
      let data = null;
      try { data = JSON.parse(payloadText); } catch (e) { return; }
      N.filters.forEach((cbs, filter) => {
        if (!topicMatch(filter, topic)) return;
        cbs.forEach(cb => { try { cb(data, topic); } catch (e) { console.warn('MQTT callback', e); } });
      });
    }
  }

  N.onStatus = fn => { N.statusCb = fn; if (fn) { try { fn(N.status, N.lastError); } catch (e) {} } };
  N.connect = () => { N.closing = false; N.attempts = 0; open(); };
  N.close = () => {
    N.closing = true;
    clearTimers(); clearTimeout(N.reconnectTimer); N.reconnectTimer = null;
    if (N.ws && N.ws.readyState === 1) { try { N.ws.send(new Uint8Array([0xE0, 0x00])); } catch (e) {} }
    dropSocket();
    N.rx = new Uint8Array(0);
    setStatus('offline');
  };
  function fullTopic(filter) {
    if (filter.startsWith(N.prefix)) return filter;
    return N.prefix + filter;
  }
  N.subscribe = (filter, cb) => {
    const full = fullTopic(filter);
    if (!N.filters.has(full)) N.filters.set(full, new Set());
    N.filters.get(full).add(cb);
    if (N.status === 'online') sendSubscribe(full);
  };
  N.unsubscribe = (filter, cb) => {
    const full = fullTopic(filter);
    if (!N.filters.has(full)) return;
    if (cb) N.filters.get(full).delete(cb);
    else N.filters.delete(full);
  };
  N.publish = (name, obj, extra) => {
    if (N.status !== 'online' || !N.ws || N.ws.readyState !== 1) return false;
    const topic = N.prefix + name + (extra ? '/' + extra : '');
    try { N.ws.send(buildPublish(topic, JSON.stringify(obj))); return true; } catch (e) { return false; }
  };
  N.publishTopic = (topic, obj) => {
    if (N.status !== 'online' || !N.ws || N.ws.readyState !== 1) return false;
    try { N.ws.send(buildPublish(topic, JSON.stringify(obj))); return true; } catch (e) { return false; }
  };
  N.retry = () => { N.attempts = 0; N.lastError = ''; if (!N.ws) open(); };

  window.MQTTNet = N;
})();
