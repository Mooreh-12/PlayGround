const http=require('http');const fs=require('fs');const path=require('path');
const crypto=require('crypto');
const files={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const queue=new Set();const matches=new Map();const clients=new Map();
const server=http.createServer((req,res)=>{
  let pathname=req.url==='/'?'/index.html':req.url.split('?')[0];pathname=decodeURIComponent(pathname);
  const file=path.join(__dirname,pathname);
  if(pathname!=='/ws'&&(file.startsWith(__dirname)&&fs.existsSync(file)&&fs.statSync(file).isFile())){res.writeHead(200,{'Content-Type':files[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});fs.createReadStream(file).pipe(res)}else if(pathname!=='/ws'){res.writeHead(404);res.end('Not found')}else {res.writeHead(426);res.end('WebSocket required')}
});

server.on('upgrade',(req,socket,head)=>{
 if(req.url!=='/ws'){socket.destroy();return}
 const accept=crypto.createHash('sha1').update(req.headers['sec-websocket-key']+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
 socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
 const id=crypto.randomUUID();const c={socket,id,nick:'Kierowca',track:'',match:null};clients.set(id,c);
 let buf=Buffer.alloc(0);
 socket.on('data',chunk=>{buf=Buffer.concat([buf,chunk]);while(buf.length>=2){const first=buf[0],second=buf[1],masked=(second&128)!==0;let len=second&127,off=2;if(len===126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4}else if(len===127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10}if(!masked||buf.length<off+4+len)return;const key=buf.subarray(off,off+4);off+=4;const payload=buf.subarray(off,off+len);buf=buf.subarray(off+len);if((first&15)===8){socket.end();return}for(let i=0;i<payload.length;i++)payload[i]^=key[i%4];if(first&15===1){try{handle(id,JSON.parse(payload.toString()))}catch{}}}});
 socket.on('close',()=>leave(id));socket.on('error',()=>leave(id));
 sendSocket(socket,{type:'welcome',id});
});

function sendSocket(socket,obj){if(socket.destroyed)return;const p=Buffer.from(JSON.stringify(obj));let h;if(p.length<126)h=Buffer.from([129,128+p.length]);else{h=Buffer.alloc(4);h[0]=129;h[1]=254;h.writeUInt16BE(p.length,2)}socket.write(h);socket.write(p)}
function send(id,obj){const c=clients.get(id);if(c)sendSocket(c.socket,obj)}
function leave(id){const c=clients.get(id);if(!c)return;queue.delete(c);if(c.match){matches.get(c.match)?.delete(id);broadcastMatch(c.match,{type:'leave',id})}clients.delete(id)}
function handle(id,msg){const c=clients.get(id);if(!c)return;c.nick=String(msg.nick||c.nick).slice(0,16);c.track=String(msg.track||c.track);
 if(msg.type==='join'){queue.add(c);send(id,{type:'queue',position:[...queue].indexOf(c)+1});tryMatch();}
 if(msg.type==='leave'){queue.delete(c);send(id,{type:'left'})}
 if(msg.type==='state'||msg.type==='finish'||msg.type==='race-ready'){if(c.match)for(const cid of matches.get(c.match)||[])if(cid!==id)send(cid,{...msg,id})}
}
function tryMatch(){const arr=[...queue];if(arr.length<2)return;const group=arr.slice(0,4);for(const c of group){queue.delete(c);c.match='race-'+Math.random().toString(36).slice(2,8)}const mid='race-'+Math.random().toString(36).slice(2,8);const ids=[];for(const c of group){c.match=mid;ids.push(c.id)}matches.set(mid,new Set(ids));for(const c of group)send(c.id,{type:'match',players:ids.map(cid=>({id:cid,nick:clients.get(cid)?.nick||'Kierowca'})),track:c.track});}
function broadcastMatch(mid,msg){for(const id of matches.get(mid)||[])send(id,msg)}

const port=process.env.PORT||3002;server.listen(port,'0.0.0.0',()=>console.log(`APEX public matchmaking server: http://0.0.0.0:${port}`));
