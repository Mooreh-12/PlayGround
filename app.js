const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
let W=innerWidth,H=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
const WORLD_W=2200,WORLD_H=1400;
function resize(){W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}resize();addEventListener('resize',resize);

const state={x:1100,y:840,angle:Math.PI/2,coins:0,bottle:0,can:0,xp:0,level:1,mission:0,near:null,bonus:false,owned:{bench:0,tree:0,bin:0},machineInside:false};
const keys={};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

const machine={x:1650,y:360};
let items=[],decor=[];
function seeded(n){const x=Math.sin(n*999.17)*43758.5453;return x-Math.floor(x)}
function spawnItems(){items=[];for(let i=0;i<90;i++){let x,y,ok=false;for(let tries=0;tries<40&&!ok;tries++){x=100+seeded(i*5+tries)*2000;y=140+seeded(i*11+tries)*1120;ok=Math.abs(x-machine.x)>130||Math.abs(y-machine.y)>130}items.push({x,y,type:seeded(i*4)>.68?'can':'bottle',taken:false,bob:seeded(i)*6,respawn:0})}}spawnItems();

function roundRect(x,y,w,h,r,c){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=c;ctx.fill()}
function ellipse(x,y,w,h,c){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}

function project(x,y,z=0){
  const dx=x-state.x,dy=y-state.y,sa=Math.sin(state.angle),ca=Math.cos(state.angle);
  const depth=dx*sa-dy*ca,side=dx*ca+dy*sa;
  if(depth<18)return null;
  const horizon=H*.47,focal=Math.min(W,H)*.78;
  return {x:W/2+side/depth*focal,y:horizon+z/depth*focal,w:focal/depth,depth};
}

function drawSky(){
  const g=ctx.createLinearGradient(0,0,0,H*.55);g.addColorStop(0,'#74bad4');g.addColorStop(.75,'#cfdfbd');g.addColorStop(1,'#eff0cf');ctx.fillStyle=g;ctx.fillRect(0,0,W,H*.55);
  ctx.fillStyle='rgba(255,255,255,.78)';ellipse(W*.12,H*.14,W*.08,W*.025,'rgba(255,255,255,.7)');ellipse(W*.78,H*.12,W*.1,W*.03,'rgba(255,255,255,.7)');
  ctx.fillStyle='#74a568';ctx.beginPath();ctx.moveTo(0,H*.46);for(let i=0;i<=12;i++){const x=i/12*W,y=H*.34+(i%3)*18}for(let i=0;i<=12;i++){const x=i/12*W,y=H*.40-(i%4)*8;ctx.lineTo(x,y)}ctx.lineTo(W,H*.55);ctx.lineTo(0,H*.55);ctx.fill();
}
function drawGround(){
  const horizon=H*.47;ctx.fillStyle='#78bd62';ctx.fillRect(0,horizon,W,H-horizon);
  const vanX=W/2-Math.tan(0)*100;
  ctx.strokeStyle='rgba(55,112,67,.13)';ctx.lineWidth=1;
  for(let i=-12;i<=12;i++){const p1=project(state.x+Math.cos(state.angle)*100+Math.cos(state.angle+Math.PI/2)*i*35,state.y+Math.sin(state.angle)*100+Math.sin(state.angle+Math.PI/2)*i*35,0);}
  // движение текстуры сетки от точки зрения
  for(let d=20;d<900;d+=55){const y=horizon+(H-horizon)*d/900;ctx.globalAlpha=.12*(d/900);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}ctx.globalAlpha=1;
}

function drawBillboard(it){
  const p=project(it.x,it.y,0);if(!p)return;
  const s=Math.max(5,Math.min(W,H)*.065*p.w);
  ctx.save();ctx.translate(p.x,p.y-s*.48);ctx.shadowColor='rgba(29,55,35,.25)';ctx.shadowBlur=s*.15;ctx.shadowOffsetY=s*.12;
  if(it.type==='bottle'){roundRect(-s*.28,-s*.85,s*.56,s*.85,s*.12,'#65cad5');ctx.fillStyle='#edf8ef';ctx.fillRect(-s*.19,-s*.48,s*.38,s*.22);roundRect(-s*.16,-s*1.07,s*.32,s*.24,s*.07,'#75c5cf')}else{roundRect(-s*.38,-s*.72,s*.76,s*.72,s*.15,'#e8a834');ctx.fillStyle='#f1f1df';ctx.fillRect(-s*.29,-s*.42,s*.58,s*.24)}ctx.restore();
}

function drawTree(p){const q=project(p.x,p.y,0);if(!q)return;const s=Math.max(8,q.w*80);ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='#71543a';ctx.fillRect(-s*.09,-s*.75,s*.18,s*.75);ctx.fillStyle='#3d9a59';ellipse(-s*.05,-s*.95,s*.58,s*.62,'#4da75d');ellipse(s*.25,-s*.82,s*.48,s*.53,'#67b96b');ellipse(-s*.38,-s*.78,s*.42,s*.48,'#58ad63');ctx.restore()}
function drawBench(p){const q=project(p.x,p.y,0);if(!q)return;const s=Math.max(8,q.w*60);ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='#18351e';ctx.fillRect(-s*.38,-s*.18,s*.76,s*.12);ctx.fillStyle='#d69a52';roundRect(-s*.42,-s*.38,s*.84,s*.16,s*.05,'#e1ad67');ctx.fillStyle='#4d3528';ctx.fillRect(-s*.32,-s*.22,s*.09,s*.22);ctx.fillRect(s*.23,-s*.22,s*.09,s*.22);ctx.restore()}
function drawBin(p){const q=project(p.x,p.y,0);if(!q)return;const s=Math.max(8,q.w*45);ctx.save();ctx.translate(q.x,q.y);roundRect(-s*.38,-s*.78,s*.76,s*.78,s*.12,'#55a66c');roundRect(-s*.28,-s*.62,s*.56,s*.12,s*.04,'#b7ed39');ctx.restore()}

function drawMachine(){
  const q=project(machine.x,machine.y,0);if(!q)return;const s=Math.max(20,q.w*150);
  ctx.save();ctx.translate(q.x,q.y);
  // zielona strefa wejścia
  ctx.globalAlpha=.35;ellipse(0,-s*.02,s*.95,s*.22,'#b7ed39');ctx.globalAlpha=1;
  ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,s*.025);ctx.beginPath();ctx.ellipse(0,-s*.02,s*.92,s*.19,0,0,Math.PI*2);ctx.stroke();
  ctx.shadowColor='rgba(23,32,53,.28)';ctx.shadowBlur=s*.12;ctx.shadowOffsetY=s*.1;
  roundRect(-s*.58,-s*1.22,s*1.16,s*1.22,s*.12,'#172035');ctx.shadowColor='transparent';ctx.shadowBlur=0;
  roundRect(-s*.52,-s*1.14,s*1.04,s*1.08,s*.08,'#e9f4dc');roundRect(-s*.47,-s*1.06,s*.94,s*.18,s*.05,'#b7ed39');
  ctx.fillStyle='#172035';ctx.font=`900 ${Math.max(7,s*.055)}px Trebuchet MS`;ctx.textAlign='center';ctx.fillText('PUNKT EKO',0,-s*.94);
  roundRect(-s*.38,-s*.78,s*.76,s*.42,s*.07,'#3f8f67');roundRect(-s*.31,-s*.69,s*.62,s*.17,s*.05,'#b7ed39');
  ctx.fillStyle='#172035';ctx.font=`900 ${Math.max(6,s*.035)}px Trebuchet MS`;ctx.fillText('ODDAJ OPAKOWANIA',0,-s*.58);
  ctx.fillStyle='#172035';ctx.font=`900 ${Math.max(7,s*.042)}px Trebuchet MS`;ctx.fillText('WEJDŹ, ABY ODDAĆ',0,-s*.08);ctx.restore();
}

function visibleObjects(){
  drawSky();drawGround();
  const objs=[];
  for(const it of items)if(!it.taken)objs.push({kind:'item',obj:it,dist:Math.hypot(it.x-state.x,it.y-state.y)});
  objs.push({kind:'machine',obj:machine,dist:Math.hypot(machine.x-state.x,machine.y-state.y)});
  for(const d of decor)objs.push({kind:d.type,obj:d,dist:Math.hypot(d.x-state.x,d.y-state.y)});
  for(const d of [{x:520,y:250},{x:2040,y:290},{x:1950,y:540},{x:150,y:730},{x:420,y:1050},{x:1880,y:930}])objs.push({kind:'tree',obj:d,dist:Math.hypot(d.x-state.x,d.y-state.y)});
  objs.sort((a,b)=>b.dist-a.dist);
  for(const o of objs){const p=project(o.obj.x,o.obj.y,0);if(!p)continue;if(o.kind==='item')drawBillboard(o.obj);else if(o.kind==='machine')drawMachine();else if(o.kind==='bench')drawBench(o.obj);else if(o.kind==='bin')drawBin(o.obj);else drawTree(o.obj)}
}

function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function update(){
  let fx=(keys.d?1:0)-(keys.a?1:0),forward=(keys.w?1:0)-(keys.s?1:0);
  if(fx||forward){const sx=-Math.sin(state.angle),sy=Math.cos(state.angle);const dx=Math.cos(state.angle)*forward+sx*fx,dy=Math.sin(state.angle)*forward+sy*fx;const l=Math.hypot(dx,dy)||1;const speed=state.bonus?5.8:3.8;state.x=Math.max(24,Math.min(WORLD_W-24,state.x+dx/l*speed));state.y=Math.max(90,Math.min(WORLD_H-25,state.y+dy/l*speed))}
  const now=performance.now();for(const it of items)if(it.taken&&now-it.respawn>18000)it.taken=false;
  state.near=null;for(const it of items){if(!it.taken&&dist(state,it)<55){state.near={kind:'item',item:it};break}}
  const insideMachine=Math.abs(state.x-machine.x)<126&&Math.abs(state.y-machine.y)<84;if(insideMachine&&(state.bottle+state.can)>0)depositItems();state.machineInside=insideMachine;
  updateTutorialArrow();document.getElementById('prompt').classList.toggle('show',!!state.near);document.getElementById('prompt').querySelector('span').textContent=state.near?.item?.type==='can'?'Podnieś puszkę':'Podnieś butelkę';
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);visibleObjects();requestAnimationFrame(update)
}

function depositItems(){const n=state.bottle+state.can;if(!n)return;const reward=n*(state.bonus?18:15);state.coins+=reward;state.bottle=0;state.can=0;state.xp+=n*10;while(state.xp>=100){state.xp-=100;state.level++}updateUI();toast(`Automat: oddano ${n} — +${reward} monet`)}
function interact(){if(!state.near)return;const it=state.near.item;if(!it.taken&&(state.bottle+state.can)<12){it.taken=true;it.respawn=performance.now();if(it.type==='bottle')state.bottle++;else state.can++;state.mission++;updateUI();toast(it.type==='bottle'?'+1 butelka':' +1 puszka')}}
document.getElementById('interact').addEventListener('pointerdown',interact);

function updateUI(){document.getElementById('bottleCount').textContent=state.bottle;document.getElementById('canCount').textContent=state.can;document.getElementById('coins').textContent=state.coins;document.getElementById('level').textContent=state.level;document.getElementById('xpBar').style.width=state.xp+'%';document.getElementById('capacity').textContent=(state.bottle+state.can)+' / 12';const goal=10,progress=Math.min(state.mission,goal);document.getElementById('missionProgress').textContent=progress+' / '+goal;document.getElementById('missionBar').style.width=(progress/goal*100)+'%';if(progress>=goal){document.getElementById('missionTitle').textContent='Zadanie ukończone!';document.getElementById('missionIcon').textContent='✓'}}
let toastTimer;function toast(text){const el=document.getElementById('toast');el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1400)}

const dpadButtons=document.querySelectorAll('.dpad button');dpadButtons.forEach(button=>{const key=button.dataset.key;const press=e=>{e.preventDefault();keys[key]=true;button.classList.add('pressed')};const release=()=>{keys[key]=false;button.classList.remove('pressed')};button.addEventListener('pointerdown',press);button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('pointerleave',release)});
// Obrót pierwszoosobowy: mysz + przeciągnięcie dotykowe po ekranie.
let dragging=false,lastX=0;if(matchMedia('(pointer:fine)').matches){canvas.addEventListener('mousemove',e=>{if(e.buttons===1){state.angle+=(e.clientX-lastX)*.006}lastX=e.clientX})}
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture?.(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(dragging){state.angle+=(e.clientX-lastX)*.006;lastX=e.clientX}});canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);

function updateTutorialArrow(){const arrow=document.getElementById('routeArrow');if(!arrow||arrow.offsetParent===null)return;const dx=machine.x-state.x,dy=machine.y-state.y;const worldAngle=Math.atan2(dy,dx);let diff=worldAngle-state.angle;while(diff>Math.PI)diff-=Math.PI*2;while(diff<-Math.PI)diff+=Math.PI*2;arrow.style.transform=`translateX(-50%) rotate(${diff*180/Math.PI}deg)`}
document.getElementById('tutorialClose').addEventListener('click',()=>document.getElementById('tutorial').classList.add('hidden'));

const shop=document.getElementById('shop');document.getElementById('shopToggle').addEventListener('click',()=>shop.classList.add('open'));document.getElementById('shopClose').addEventListener('click',()=>shop.classList.remove('open'));
document.querySelectorAll('[data-buy]').forEach(button=>button.addEventListener('click',()=>{const type=button.dataset.buy;const prices={bench:120,tree:180,bin:220,bonus:300};const cost=prices[type];if(state.coins<cost){toast(`Potrzeba ${cost-state.coins} ₡ więcej`);return}state.coins-=cost;if(type==='bonus')state.bonus=true;else{const x=700+seeded(decor.length+state.owned[type])*800,y=520+seeded(decor.length+state.owned[type]+9)*650;decor.push({type,x,y});state.owned[type]++}updateUI();button.classList.add('bought');toast(type==='bonus'?'Kupiono magnetykę: szybszy ruch!':'Dodano nowy element do miasta!')}));

updateUI();update();