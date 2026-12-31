import * as THREE from 'three';

const tracks = [
  {name:'NEON HARBOR', location:'GDYNIA · 3 OKRĄŻENIA', weather:'SUCHO', accent:'#d2f34b', laps:3},
  {name:'MIDNIGHT CIRCUIT', location:'TOKIO · 4 OKRĄŻENIA', weather:'DESZCZ', accent:'#62d8ff', laps:4},
  {name:'ALPINE PASS', location:'INNSBRUCK · 3 OKRĄŻENIA', weather:'ŚNIEG', accent:'#f7f4dc', laps:3},
  {name:'SOLAR DESERT', location:'DUBAJ · 5 OKRĄŻEŃ', weather:'GORĄCO', accent:'#ffb64d', laps:5}
];
const cars=[
 {name:'VORTEX GT',type:'SPORT · RWD',color:'#d2f34b',speed:1.00,accel:1.00},
 {name:'PHANTOM R',type:'TURBO · AWD',color:'#57a9ff',speed:1.08,accel:.95},
 {name:'NIGHTSHADE',type:'CLASSIC · RWD',color:'#f2efdf',speed:.92,accel:1.12},
 {name:'EMBER 900',type:'SUPERCAR · AWD',color:'#ff703e',speed:1.12,accel:1.05}
];
let trackIndex=0, carIndex=0, nickname=localStorage.getItem('apex-nickname')||'';
let renderer,scene,camera,world,previewRenderer,previewScene,previewCamera,previewCar;
let active=false,racing=false,keys={},speed=0,nitro=100,lap=1,totalTime=0,carAngle=0,progress=0;
let ws=null, matchState='idle', onlinePlayers=new Map(), localLap=1;

const $=id=>document.getElementById(id);

function makeCar(color,scale=1){
 const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.8*scale,.48*scale,4*scale),new THREE.MeshStandardMaterial({color,metalness:.65,roughness:.25}));
 body.position.y=.55*scale;g.add(body);
 const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.42*scale,.42*scale,1.65*scale),new THREE.MeshStandardMaterial({color:'#101915',metalness:.8,roughness:.15}));cabin.position.set(0,.93*scale,-.15*scale);g.add(cabin);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(1.45*scale,.08*scale,1.1*scale),new THREE.MeshStandardMaterial({color,metalness:.7,roughness:.2}));roof.position.set(0,1.17*scale,-.15*scale);g.add(roof);
 for(const x of [-.82,.82])for(const z of [-1.25,1.25]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.38*scale,.38*scale,.28*scale,16),new THREE.MeshStandardMaterial({color:'#090b0a',roughness:.7}));w.rotation.z=Math.PI/2;w.position.set(x,.42*scale,z);g.add(w)}
 const lightMat=new THREE.MeshStandardMaterial({color:'#efffc1',emissive:'#dfff8a',emissiveIntensity:4});
 for(const x of [-.58,.58]){const l=new THREE.Mesh(new THREE.BoxGeometry(.28*scale,.11*scale,.05*scale),lightMat);l.position.set(x,.62*scale,-2.01*scale);g.add(l)}
 g.userData.base=body;return g;
}

function initPreview(){
 const host=$('preview3d'); previewRenderer=new THREE.WebGLRenderer({antialias:true,alpha:true});previewRenderer.setPixelRatio(Math.min(devicePixelRatio,2));previewRenderer.setSize(host.clientWidth,host.clientHeight);previewRenderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(previewRenderer.domElement);
 previewScene=new THREE.Scene();previewCamera=new THREE.PerspectiveCamera(34,host.clientWidth/host.clientHeight,.1,100);previewCamera.position.set(6,3.2,8);previewCamera.lookAt(0,.7,0);
 previewScene.add(new THREE.HemisphereLight('#dfffd0','#172019',2));const sun=new THREE.DirectionalLight('#fff',3);sun.position.set(-5,8,6);previewScene.add(sun);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(8,64),new THREE.MeshStandardMaterial({color:'#132319',roughness:.8,metalness:.1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.02;previewScene.add(floor);
 const ring=new THREE.Mesh(new THREE.RingGeometry(5.1,5.16,64),new THREE.MeshBasicMaterial({color:'#d2f34b',side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.02;previewScene.add(ring);updatePreviewCar();
}
function updatePreviewCar(){if(previewCar)previewScene.remove(previewCar);previewCar=makeCar(cars[carIndex].color,1.25);previewCar.rotation.y=-.55;previewScene.add(previewCar)}
function previewLoop(){requestAnimationFrame(previewLoop);if(previewCar)previewCar.rotation.y+=.0018;previewRenderer.render(previewScene,previewCamera)}

function initWorld(){
 const host=$('world3d');host.innerHTML='';renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
 scene=new THREE.Scene();scene.background=new THREE.Color(trackIndex===1?'#071013':trackIndex===2?'#9ba6a3':'#071611');scene.fog=new THREE.FogExp2(scene.background,trackIndex===2?.018:.012);
 camera=new THREE.PerspectiveCamera(62,host.clientWidth/host.clientHeight,.1,500);
 scene.add(new THREE.HemisphereLight('#dfffcf','#20261b',2));const sun=new THREE.DirectionalLight('#fffce5',3.2);sun.position.set(-30,60,-20);scene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(700,700),new THREE.MeshStandardMaterial({color:trackIndex===2?'#80908a':trackIndex===3?'#9a7042':'#151e19',roughness:.9}));ground.rotation.x=-Math.PI/2;scene.add(ground);
 const roadMat=new THREE.MeshStandardMaterial({color:'#202722',roughness:.55,metalness:.15});
 const pts=[];for(let i=0;i<100;i++){const a=i/100*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*48,0,Math.sin(a)*30));}
 for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];const d=p.distanceTo(q);const r=new THREE.Mesh(new THREE.BoxGeometry(10,.08,d),roadMat);r.position.copy(p).lerp(q,.5);r.lookAt(q);r.rotateY(Math.PI/2);scene.add(r)}
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const x=Math.cos(a)*66,z=Math.sin(a)*42;if(trackIndex===2){const b=new THREE.Mesh(new THREE.ConeGeometry(3,10,7),new THREE.MeshStandardMaterial({color:'#e4eee8',roughness:.8}));b.position.set(x,5,z);scene.add(b)}else{const b=new THREE.Mesh(new THREE.BoxGeometry(5,Math.random()*8+4,5),new THREE.MeshStandardMaterial({color:i%2?'#1c2d25':'#26372d',roughness:.5}));b.position.set(x,b.geometry.parameters.height/2,z);scene.add(b)}}
 world=makeCar(cars[carIndex].color,.9);world.position.set(0,.2,24);scene.add(world);
 for(let i=0;i<4;i++){if(i===0)continue;const p=makeCar(i%2?'#e9edf0':'#ff4f45',.72);p.position.set((i%2?1:-1)*3,.2,24+i*2.5);p.visible=false;scene.add(p);p.userData.remote=true;p.userData.index=i}
}

function updateUI(){
 $('trackName').textContent=tracks[trackIndex].name;$('trackLocation').textContent=tracks[trackIndex].location;$('showcaseTrack').textContent=tracks[trackIndex].name;$('raceTrack').textContent=tracks[trackIndex].name;
 $('carName').textContent=cars[carIndex].name;$('carType').textContent=cars[carIndex].type;updatePreviewCar();document.documentElement.style.setProperty('--lime',cars[carIndex].color);
}
function buildCards(){ $('carCards').innerHTML=cars.map((c,i)=>`<button class="car-card ${i===carIndex?'selected':''}" data-car="${i}"><span><small>${c.type}</small><strong>${c.name}</strong></span><i class="mini-car" style="--car:${c.color}"></i></button>`).join('');document.querySelectorAll('.car-card').forEach(b=>b.onclick=()=>{carIndex=+b.dataset.car;buildCards();updateUI()})}

function startRace(isOnline=false){
 $('lobby').style.display='none';$('race').classList.remove('hidden');initWorld();racing=false;active=true;speed=0;nitro=100;lap=1;totalTime=0;progress=0;carAngle=0; $('finish').classList.add('hidden');
 let n=3; $('countdown').classList.remove('hidden');$('countdown').textContent=n;const timer=setInterval(()=>{n--;if(n<=0){clearInterval(timer);$('countdown').classList.add('hidden');racing=true;raceLoop()}else $('countdown').textContent=n},700);
 if(isOnline)send({type:'race-ready',lap:1})
}

function raceLoop(){if(!active)return;requestAnimationFrame(raceLoop);const dt=Math.min(.033,(performance.now()-raceLoop.prev)/1000||.016);raceLoop.prev=performance.now();if(racing){const c=cars[carIndex];const steering=(keys.ArrowLeft||keys.KeyA?1:0)-(keys.ArrowRight||keys.KeyD?1:0);const throttle=keys.ArrowUp||keys.KeyW;const braking=keys.ArrowDown||keys.KeyS;const boost=(keys.Space||keys.Nitro)&&nitro>0;if(throttle) speed+=55*c.accel*dt;if(braking)speed-=85*dt;speed*=braking?.97:.99;if(!throttle&&!braking)speed*=.985;speed=Math.max(0,Math.min(c.speed*(boost?78:64),speed));if(boost&&throttle){nitro=Math.max(0,nitro-24*dt)}else nitro=Math.min(100,nitro+5*dt);carAngle+=steering*dt*(speed/32)*1.7;progress+=speed*dt*.012;if(progress>=1){progress-=1;lap++;$('lap').textContent=`${lap} / ${tracks[trackIndex].laps}`;if(lap>tracks[trackIndex].laps)finishRace()}totalTime+=dt;world.rotation.y=-carAngle;world.position.x=Math.sin(carAngle)*.8;const a=-Math.PI/2+progress*Math.PI*2;world.position.z=24*Math.cos(a*0.2)*.01+8;camera.position.lerp(new THREE.Vector3(world.position.x,4.6,world.position.z+9),.09);camera.lookAt(world.position.x,1,world.position.z-7);$('speed').textContent=String(Math.round(speed)).padStart(3,'0');$('nitroBar').style.width=nitro+'%';$('timer').textContent=formatTime(totalTime);send({type:'state',x:world.position.x,z:world.position.z,rot:-carAngle,lap,speed})}
 renderer.render(scene,camera)}

function formatTime(v){const m=Math.floor(v/60),s=Math.floor(v%60),ms=Math.floor((v%1)*1000);return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(ms).padStart(3,'0')}`}
function finishRace(){racing=false;$('finishTitle').textContent=lap>tracks[trackIndex].laps?'META!':'KONIEC';$('finish').classList.remove('hidden');send({type:'finish',time:totalTime,lap})}

function connectWS(){
 const proto=location.protocol==='https:'?'wss':'ws';const url=`${proto}://${location.host}/ws`;
 try{ws=new WebSocket(url);ws.onopen=()=>{$('netStatus').textContent='PUBLIC MATCHMAKING';$('roomStatus').textContent='PUBLICZNE'};ws.onclose=()=>{setTimeout(connectWS,3000)};ws.onmessage=e=>handleServer(JSON.parse(e.data));}catch(e){$('netStatus').textContent='TRYB SOLO'}
}
function send(data){if(ws?.readyState===1)ws.send(JSON.stringify({nick:nickname||'Kierowca',car:cars[carIndex].name,...data}))}
function handleServer(msg){
 if(msg.type==='queue'){$('waitingText')&&( $('waitingText').textContent=`W kolejce · ${msg.position||1} gracz`)}
 if(msg.type==='match'){$('onlineModal')?.classList.add('hidden');$('netStatus').textContent=`RAJD · ${msg.players?.length||0} GRACZY`;startRace(true)}
 if(msg.type==='players'){}
 if(msg.type==='state'&&msg.id!==undefined){if(!scene)return;const p=scene.children.find(o=>o.userData?.remote&&o.userData.index===msg.id);if(p){p.visible=true;p.position.lerp(new THREE.Vector3(msg.x,msg.z,msg.z),.2);p.rotation.y=-msg.rot}}
}

function nicknameSetup(){const saved=localStorage.getItem('apex-nickname');if(saved){nickname=saved;$('profileName').textContent=saved.toUpperCase();$('avatar').textContent=saved[0].toUpperCase()}else{$('nameModal').classList.remove('hidden')}}

window.addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code))e.preventEvent?.()});
window.addEventListener('keyup',e=>keys[e.code]=false);
document.querySelectorAll('[data-key]').forEach(b=>{const c=b.dataset.key==='ArrowLeft'?'KeyA':b.dataset.key==='ArrowRight'?'KeyD':b.dataset.key==='ArrowUp'?'KeyW':b.dataset.key==='ArrowDown'?'KeyS':b.dataset.key;const set=v=>keys[c]=v;b.pointerdown=e=>{b.setPointerCapture(e.pointerId);set(true)};b.onpointerup=()=>set(false);b.onpointercancel=()=>set(false)});

$('nameForm').onsubmit=e=>{e.preventDefault();nickname=$('nickname').value.trim();localStorage.setItem('apex-nickname',nickname);$('profileName').textContent=nickname.toUpperCase();$('avatar').textContent=nickname[0].toUpperCase();$('nameModal').classList.add('hidden')};
$('profileBtn').onclick=()=>{$('nameModal').classList.remove('hidden');$('nickname').value=nickname};
$('prevTrack').onclick=()=>{trackIndex=(trackIndex-1+tracks.length)%tracks.length;updateUI()};$('nextTrack').onclick=()=>{trackIndex=(trackIndex+1)%tracks.length;updateUI()};
$('prevCar').onclick=()=>{carIndex=(carIndex-1+cars.length)%cars.length;buildCards();updateUI()};$('nextCar').onclick=()=>{carIndex=(carIndex+1)%cars.length;buildCards();updateUI()};
$('soloBtn').onclick=()=>startRace(false);
$('onlineBtn').onclick=()=>{$('onlineModal').classList.remove('hidden');if(!nickname)nicknameSetup()};
$('closeOnline').onclick=()=>{$('onlineModal').classList.add('hidden')};
$('exitRace').onclick=()=>{active=false;racing=false;$('race').classList.add('hidden');$('lobby').style.display='';if(ws&&matchState==='queue')send({type:'leave'})};
$('againBtn').onclick=()=>{$('finish').classList.add('hidden');startRace(matchState==='match')};

const queueBtn=document.createElement('button');queueBtn.className='start-btn';queueBtn.id='queueBtn';queueBtn.innerHTML='SZUKAJ PUBLICZNEGO WYŚCIGU <b>→</b>';
const onlineChoice=document.querySelector('.online-choice');if(onlineChoice){onlineChoice.innerHTML='';onlineChoice.appendChild(queueBtn);}
queueBtn.onclick=()=>{if(!nickname){$('nameModal').classList.remove('hidden');return}matchState='queue';$('waitingText')?.replaceChildren();const status=document.createElement('span');status.textContent='Szukanie graczy…';status.id='waitingText';document.querySelector('.waiting')?.replaceChildren(status);document.querySelector('.room-box')?.classList.remove('hidden');send({type:'join',track:tracks[trackIndex].name});$('netStatus').textContent='W KOLEJCE MATCHMAKINGU'};

buildCards();updateUI();initPreview();previewLoop();nicknameSetup();connectWS();
