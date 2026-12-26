const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
let W=innerWidth,H=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
const WORLD_W=2200,WORLD_H=1400;
function resize(){W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}resize();addEventListener('resize',resize);

const state={x:1100,y:840,coins:0,bottle:0,can:0,xp:0,level:1,mission:0,near:null,bonus:false,owned:{bench:0,tree:0,bin:0},cameraX:0,cameraY:0,machineInside:false};
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

const machine={x:1650,y:360};
let items=[],decor=[];
function seeded(n){const x=Math.sin(n*999.17)*43758.5453;return x-Math.floor(x)}
function spawnItems(){items=[];for(let i=0;i<90;i++){let x,y,ok=false;for(let tries=0;tries<40&&!ok;tries++){x=100+seeded(i*5+tries)*2000;y=140+seeded(i*11+tries)*1120;ok=Math.abs(x-machine.x)>130||Math.abs(y-machine.y)>130}items.push({x,y,type:seeded(i*4)>.68?'can':'bottle',taken:false,bob:seeded(i)*6,respawn:0})}}
spawnItems();

function roundRect(x,y,w,h,r,c){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=c;ctx.fill()}
function ellipse(x,y,w,h,c){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}

function drawItem(it){if(it.taken)return;const bob=Math.sin(performance.now()/220+it.bob)*2;ctx.save();ctx.translate(it.x,it.y+bob);ctx.scale(.72,.72);ctx.shadowColor='rgba(0,0,0,.18)';ctx.shadowBlur=4;ctx.shadowOffsetY=4;if(it.type==='bottle'){ctx.fillStyle='#65cad5';ctx.strokeStyle='#2f4960';ctx.lineWidth=3;roundRect(-10,-24,20,38,5,'#65cad5');ctx.fillStyle='#fff';ctx.fillRect(-7,-10,14,7);roundRect(-5,-31,10,9,3,'#65cad5')}else{ctx.fillStyle='#e9aa39';ctx.strokeStyle='#2f4960';ctx.lineWidth=3;roundRect(-15,-20,30,40,7,'#e9aa39');ctx.fillStyle='#f1f1df';ctx.fillRect(-12,-8,24,12)}ctx.restore()}

function drawWorld(){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 ctx.translate(-state.cameraX,-state.cameraY);
 ctx.fillStyle='#82c66a';ctx.fillRect(0,0,WORLD_W,WORLD_H);
 ctx.fillStyle='#c8d7a7';ctx.fillRect(0,680,WORLD_W,150);ctx.fillRect(1050,0,140,WORLD_H);
 ctx.strokeStyle='rgba(255,255,255,.38)';ctx.lineWidth=4;ctx.setLineDash([24,18]);ctx.beginPath();ctx.moveTo(0,755);ctx.lineTo(WORLD_W,755);ctx.moveTo(1120,0);ctx.lineTo(1120,WORLD_H);ctx.stroke();ctx.setLineDash([]);
 for(let i=0;i<180;i++){const x=seeded(i)*WORLD_W,y=seeded(i+400)*WORLD_H;if(Math.abs(y-755)<70||Math.abs(x-1120)<70)continue;ctx.fillStyle=i%2?'#73b95d':'#96d47d';ctx.beginPath();ctx.arc(x,y,2+(i%3),0,7);ctx.fill()}
 // budynki i miejsca
 roundRect(280,410,260,150,16,'#f1d2a2');roundRect(280,390,260,42,10,'#b64d54');ctx.fillStyle='#72bed0';ctx.fillRect(320,480,85,65);
 drawMachine();
 roundRect(820,250,220,80,10,'#f1c87d');ctx.fillStyle='#6f4d34';ctx.fillRect(840,270,180,14);ctx.fillRect(840,300,180,14);
 roundRect(1880,930,230,110,18,'#719d70');for(let i=0;i<3;i++)roundRect(1900+i*67,950,54,70,8,i===0?'#5d8fc1':i===1?'#e4bd4b':'#55a66c');
 roundRect(420,1050,300,130,20,'#a66f45');for(let i=0;i<9;i++)ellipse(448+i*29,1115+(i%2)*20,20,28,i%2?'#efc454':'#69ad58');
 drawTrees();drawDecor();items.forEach(drawItem);drawPlayer();
 ctx.setTransform(dpr,0,0,dpr,0,0);
}

function drawMachine(){
 const pulse=.5+Math.sin(performance.now()/260)*.5;
 ctx.save();ctx.translate(machine.x,machine.y);
 // Wyraźna strefa wejścia wskazuje miejsce automatycznego oddawania.
 ctx.beginPath();ctx.ellipse(0,82,116,24,0,0,Math.PI*2);ctx.fillStyle=`rgba(183,237,57,${.2+pulse*.16})`;ctx.fill();
 ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.setLineDash([10,7]);ctx.beginPath();ctx.ellipse(0,82,112,21,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 ctx.shadowColor='rgba(23,32,53,.28)';ctx.shadowBlur=12;ctx.shadowOffsetY=7;
 roundRect(-122,-78,244,160,20,'#172035');ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 roundRect(-114,-70,228,144,15,'#e9f4dc');roundRect(-102,-58,204,28,9,'#b7ed39');
 ctx.fillStyle='#172035';ctx.font='bold 15px Trebuchet MS, Arial';ctx.textAlign='center';ctx.fillText('PUNKT EKO — AUTOMAT',0,-39);
 roundRect(-78,-20,156,82,12,'#3f8f67');roundRect(-67,-10,134,34,7,'#b7ed39');
 ctx.fillStyle='#172035';ctx.font='bold 12px Trebuchet MS, Arial';ctx.fillText('ODDAJ OPAKOWANIA',0,12);
 roundRect(31,30,35,20,6,'#d9f2ff');ctx.fillStyle='#fff';ctx.fillRect(36,34,25,5);
 ctx.fillStyle='#172035';ctx.font='bold 10px Trebuchet MS, Arial';ctx.fillText('WEJDŹ, ABY ODDAĆ',0,91);
 ctx.restore();
}

function drawTrees(){for(const p of [{x:2040,y:290},{x:520,y:250},{x:1950,y:540},{x:150,y:730}]){ellipse(p.x,p.y,82,88,'#3d9a59');ellipse(p.x-30,p.y-20,52,55,'#57ac64');ellipse(p.x+35,p.y-35,58,62,'#63b76b');ctx.fillStyle='#71543a';ctx.fillRect(p.x-10,p.y+50,20,70)}}
function drawDecor(){for(const d of decor){if(d.type==='bench'){roundRect(d.x,d.y,110,28,7,'#f1c87d');ctx.fillStyle='#6f4d34';ctx.fillRect(d.x+8,d.y+5,94,7)}else if(d.type==='tree'){ellipse(d.x,d.y,45,52,'#43a15a');ellipse(d.x-20,d.y-16,32,36,'#63b76b');ctx.fillStyle='#71543a';ctx.fillRect(d.x-7,d.y+28,14,45)}else{roundRect(d.x,d.y,42,58,8,'#55a66c');ctx.fillStyle='#b7ed39';ctx.fillRect(d.x+10,d.y+14,22,8)}}}

function drawPlayer(){const x=state.x,y=state.y;ctx.save();ctx.translate(x,y);ellipse(0,22,23,8,'rgba(35,62,43,.24)');ctx.fillStyle='#2455a1';roundRect(-16,-7,32,31,8,'#2455a1');ctx.fillStyle='#f0ba84';ellipse(-11,28,8,13,'#3d4055');ellipse(11,28,8,13,'#3d4055');ctx.fillStyle='#f1bd8d';ellipse(0,-13,17,20,'#f1bd8d');ctx.fillStyle='#d9a178';ctx.fillRect(-16,-18,32,6);ctx.fillStyle='#4b3329';ellipse(0,-24,18,9,'#4b3329');ctx.restore();}

function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function update(){
 let dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l;const speed=state.bonus?5.8:3.8;state.x=Math.max(24,Math.min(WORLD_W-24,state.x+dx*speed));state.y=Math.max(90,Math.min(WORLD_H-25,state.y+dy*speed))}
 state.cameraX=Math.max(0,Math.min(WORLD_W-W,state.x-W/2));state.cameraY=Math.max(0,Math.min(WORLD_H-H,state.y-H/2));
 const now=performance.now();for(const it of items){if(it.taken&&now-it.respawn>18000){it.taken=false}}
 state.near=null;
 for(const it of items){if(!it.taken&&dist(state,it)<42){state.near={kind:'item',item:it};break}}
 const insideMachine=Math.abs(state.x-machine.x)<126&&Math.abs(state.y-machine.y)<84;
 if(insideMachine&&(state.bottle+state.can)>0)depositItems();
 state.machineInside=insideMachine;
 updateTutorialArrow();document.getElementById('prompt').classList.toggle('show',!!state.near);document.getElementById('prompt').querySelector('span').textContent=state.near?.kind==='machine'?'Wejdź na automat — oddaje sam':state.near?.item?.type==='can'?'Podnieś puszkę':'Podnieś butelkę';
 drawWorld();requestAnimationFrame(update)
}

function depositItems(){const n=state.bottle+state.can;if(!n)return;const reward=n*(state.bonus?18:15);state.coins+=reward;state.bottle=0;state.can=0;state.xp+=n*10;while(state.xp>=100){state.xp-=100;state.level++}updateUI();toast(`Automat: oddano ${n} — +${reward} monet`);confetti()}
function interact(){if(!state.near)return;if(state.near.kind==='item'){const it=state.near.item;if(!it.taken&&(state.bottle+state.can)<12){it.taken=true;it.respawn=performance.now();if(it.type==='bottle')state.bottle++;else state.can++;state.mission++;updateUI();toast(it.type==='bottle'?'+1 butelka':' +1 puszka')}}else if(state.near.kind==='machine')depositItems()}
document.getElementById('interact').addEventListener('pointerdown',interact);

function updateUI(){document.getElementById('bottleCount').textContent=state.bottle;document.getElementById('canCount').textContent=state.can;document.getElementById('coins').textContent=state.coins;document.getElementById('level').textContent=state.level;document.getElementById('xpBar').style.width=state.xp+'%';document.getElementById('capacity').textContent=(state.bottle+state.can)+' / 12';const goal=10,progress=Math.min(state.mission,goal);document.getElementById('missionProgress').textContent=progress+' / '+goal;document.getElementById('missionBar').style.width=(progress/goal*100)+'%';if(progress>=goal){document.getElementById('missionTitle').textContent='Zadanie ukończone!';document.getElementById('missionIcon').textContent='✓'}}
let toastTimer;function toast(text){const el=document.getElementById('toast');el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1400)}function confetti(){toast('♻ Świetna ekologia!')}

const dpadButtons=document.querySelectorAll('.dpad button');dpadButtons.forEach(button=>{const key=button.dataset.key;const press=e=>{e.preventDefault();keys[key]=true;button.classList.add('pressed')};const release=()=>{keys[key]=false;button.classList.remove('pressed')};button.addEventListener('pointerdown',press);button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('pointerleave',release)});

function updateTutorialArrow(){const arrow=document.getElementById('routeArrow');if(!arrow||arrow.offsetParent===null)return;const dx=machine.x-state.cameraX-state.x,dy=machine.y-state.cameraY-state.y;const angle=Math.atan2(dy,dx)*180/Math.PI+90;arrow.style.transform=`translateX(-50%) rotate(${angle}deg)`}
document.getElementById('tutorialClose').addEventListener('click',()=>document.getElementById('tutorial').classList.add('hidden'));

const shop=document.getElementById('shop');document.getElementById('shopToggle').addEventListener('click',()=>shop.classList.add('open'));document.getElementById('shopClose').addEventListener('click',()=>shop.classList.remove('open'));
document.querySelectorAll('[data-buy]').forEach(button=>button.addEventListener('click',()=>{const type=button.dataset.buy;const prices={bench:120,tree:180,bin:220,bonus:300};const cost=prices[type];if(state.coins<cost){toast(`Potrzeba ${cost-state.coins} ₡ więcej`);return}state.coins-=cost;if(type==='bonus'){state.bonus=true}else{const x=700+seeded(decor.length+state.owned[type])*800,y=520+seeded(decor.length+state.owned[type]+9)*650;decor.push({type,x,y});state.owned[type]++}updateUI();button.classList.add('bought');toast(type==='bonus'?'Kupiono magnetykę: szybszy ruch!':'Dodano nowy element do miasta!')}));

updateUI();update();
