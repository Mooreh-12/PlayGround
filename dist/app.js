const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
let W=innerWidth,H=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
function resize(){W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}resize();addEventListener('resize',resize);

const state={x:W*.5,y:H*.58,coins:0,bottle:0,can:0,xp:0,level:1,mission:0,near:null,walk:0,invincible:0};
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

const obstacles=[
 {x:.12,y:.36,w:170,h:95,t:'shop'}, {x:.77,y:.28,w:230,h:150,t:'machine'},
 {x:.38,y:.16,w:150,h:55,t:'bench'}, {x:.62,y:.72,w:150,h:85,t:'bins'},
 {x:.16,y:.76,w:180,h:70,t:'garden'}, {x:.88,y:.63,w:130,h:140,t:'tree'}
];

function seeded(n){const x=Math.sin(n*999.17)*43758.5453;return x-Math.floor(x)}
let items=[];
for(let i=0;i<30;i++){let x,y,ok=false;for(let tries=0;tries<40&&!ok;tries++){x=80+seeded(i*3+tries)*Math.max(600,W-160);y=120+seeded(i*7+tries)*Math.max(360,H-170);ok=Math.abs(x-W*.77)>170||Math.abs(y-H*.28)>120}items.push({x,y,type:i%3?'bottle':'can',taken:false,bob:seeded(i)*6})}

function rectPx(o){return{x:o.x<2?o.x*W:o.x,y:o.y<2?o.y*H:o.y,w:o.w,h:o.h}}
const walls=[{x:0,y:0,w:W,h:82},{x:0,y:H-35,w:W,h:35}];

function roundRect(x,y,w,h,r,c){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=c;ctx.fill()}
function ellipse(x,y,w,h,c){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}

function drawWorld(){
 ctx.clearRect(0,0,W,H);
 // grass and roads
 ctx.fillStyle='#82c66a';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#c8d7a7';ctx.fillRect(0,H*.50,W,62);ctx.fillRect(W*.48,0,72,H);
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;ctx.setLineDash([18,16]);ctx.beginPath();ctx.moveTo(0,H*.53);ctx.lineTo(W,H*.53);ctx.moveTo(W*.505,0);ctx.lineTo(W*.505,H);ctx.stroke();ctx.setLineDash([]);

 // small environmental details
 for(let i=0;i<55;i++){const x=(seeded(i)*W),y=(seeded(i+40)*H);if(Math.abs(y-H*.53)<40||Math.abs(x-W*.505)<50)continue;ctx.fillStyle=i%2?'#73b95d':'#96d47d';ctx.beginPath();ctx.arc(x,y,2+(i%3),0,7);ctx.fill()}
 drawBuildings();
 items.forEach(drawItem);
 drawPlayer();
}
function drawBuildings(){
 // shop
 let o=rectPx(obstacles[0]);roundRect(o.x,o.y,o.w,o.h,12,'#f1d2a2');roundRect(o.x,o.y-14,o.w,28,8,'#b64d54');ctx.fillStyle='#fff6df';ctx.fillRect(o.x+18,o.y+28,48,50);ctx.fillStyle='#72bed0';ctx.fillRect(o.x+24,o.y+34,36,38);ctx.fillStyle='#476b47';ctx.fillRect(o.x+110,o.y+42,36,45);
 // machine
 o=rectPx(obstacles[1]);roundRect(o.x,o.y,o.w,o.h,14,'#b8c8b0');roundRect(o.x+18,o.y+20,o.w-36,105,10,'#e8eee1');roundRect(o.x+36,o.y+38,70,70,8,'#3f8f67');roundRect(o.x+42,o.y+44,58,26,5,'#b7ed39');ctx.fillStyle='#172035';ctx.fillRect(o.x+120,o.y+35,18,18);ctx.fillRect(o.x+120,o.y+64,18,18);ctx.fillStyle='#6ac28c';ctx.beginPath();ctx.arc(o.x+129,o.y+43,5,0,7);ctx.fill();
 // bench
 o=rectPx(obstacles[2]);roundRect(o.x,o.y,o.w,o.h,8,'#f1c87d');ctx.fillStyle='#6f4d34';ctx.fillRect(o.x+12,o.y+8,o.w-24,12);ctx.fillRect(o.x+12,o.y+32,o.w-24,12);
 // bins
 o=rectPx(obstacles[3]);roundRect(o.x,o.y,o.w,o.h,10,'#719d70');for(let i=0;i<3;i++){roundRect(o.x+18+i*43,o.y+15,34,58,7,i===0?'#5d8fc1':i===1?'#e4bd4b':'#55a66c')}
 // garden
 o=rectPx(obstacles[4]);roundRect(o.x,o.y,o.w,o.h,18,'#a66f45');for(let i=0;i<7;i++)ellipse(o.x+20+i*23,o.y+35+(i%2)*14,18,24,i%2?'#efc454':'#69ad58');
 // tree
 o=rectPx(obstacles[5]);ellipse(o.x+65,o.y+55,55,64,'#3d9a59');ellipse(o.x+40,o.y+35,38,42,'#57ac64');ellipse(o.x+85,o.y+28,42,46,'#63b76b');ctx.fillStyle='#71543a';ctx.fillRect(o.x+56,o.y+85,18,55)
}

function drawItem(it){if(it.taken)return;const bob=Math.sin(performance.now()/220+it.bob)*2;ctx.save();ctx.translate(it.x,it.y+bob);ctx.scale(.72,.72);ctx.shadowColor='rgba(0,0,0,.18)';ctx.shadowBlur=4;ctx.shadowOffsetY=4;if(it.type==='bottle'){ctx.fillStyle='#65cad5';ctx.strokeStyle='#2f4960';ctx.lineWidth=3;roundRect(-10,-24,20,38,5,'#65cad5');ctx.fillStyle='#fff';ctx.fillRect(-7,-10,14,7);roundRect(-5,-31,10,9,3,'#65cad5')}else{ctx.fillStyle='#e9aa39';ctx.strokeStyle='#2f4960';ctx.lineWidth=3;roundRect(-15,-20,30,40,7,'#e9aa39');ctx.fillStyle='#f1f1df';ctx.fillRect(-12,-8,24,12)}ctx.restore()}

function drawPlayer(){const x=state.x,y=state.y;ctx.save();ctx.translate(x,y);ellipse(0,22,23,8,'rgba(35,62,43,.24)');ctx.fillStyle='#2455a1';roundRect(-16,-7,32,31,8,'#2455a1');ctx.fillStyle='#f0ba84';ellipse(-11,28,8,13,'#3d4055');ellipse(11,28,8,13,'#3d4055');ctx.fillStyle='#f1bd8d';ellipse(0,-13,17,20,'#f1bd8d');ctx.fillStyle='#d9a178';ctx.fillRect(-16,-18,32,6);ctx.fillStyle='#4b3329';ellipse(0,-24,18,9,'#4b3329');ctx.restore();}

function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function update(){let dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l;const speed=3.8;let nx=state.x+dx*speed,ny=state.y+dy*speed;if(nx>24&&nx<W-24)state.x=nx;if(ny>90&&ny<H-25)state.y=ny;state.walk+=.15}
 const machine={x:W*.77,y:H*.28};
 state.near=null;
 for(const it of items){if(!it.taken&&dist({x:state.x,y:state.y},it)<42){state.near={kind:'item',item:it};break}}
 if(!state.near&&Math.abs(state.x-W*.77)<150&&Math.abs(state.y-H*.28)<130&& (state.bottle+state.can)>0)state.near={kind:'machine'};
 updateTutorialArrow();
 document.getElementById('prompt').classList.toggle('show',!!state.near);
 document.getElementById('prompt').querySelector('span').textContent=state.near?.kind==='machine'?'Oddaj opakowania':state.near?.item?.type==='can'?'Podnieś puszkę':'Podnieś butelkę';
 drawWorld();requestAnimationFrame(update)}

function interact(){if(!state.near)return;if(state.near.kind==='item'){const it=state.near.item;if(!it.taken&&(state.bottle+state.can)<12){it.taken=true;if(it.type==='bottle')state.bottle++;else state.can++;state.mission++;updateUI();toast(it.type==='bottle'?'+1 butelka':' +1 puszka')}}else if(state.near.kind==='machine'){const n=state.bottle+state.can;if(n){const reward=n*15;state.coins+=reward;state.bottle=0;state.can=0;state.xp+=n*10;while(state.xp>=100){state.xp-=100;state.level++}updateUI();toast(`Oddano ${n} — +${reward} monet`);confetti()}}}
document.getElementById('interact').addEventListener('pointerdown',interact);

function updateUI(){document.getElementById('bottleCount').textContent=state.bottle;document.getElementById('canCount').textContent=state.can;document.getElementById('coins').textContent=state.coins;document.getElementById('level').textContent=state.level;document.getElementById('xpBar').style.width=state.xp+'%';document.getElementById('capacity').textContent=(state.bottle+state.can)+' / 12';const goal=10,progress=Math.min(state.mission,goal);document.getElementById('missionProgress').textContent=progress+' / '+goal;document.getElementById('missionBar').style.width=(progress/goal*100)+'%';if(progress>=goal){document.getElementById('missionTitle').textContent='Zadanie ukończone!';document.getElementById('missionIcon').textContent='✓'}}
let toastTimer;function toast(text){const el=document.getElementById('toast');el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1400)}
function confetti(){toast('♻ Świetna ekologia!')}

// Dotykowy D-pad
const dpadButtons=document.querySelectorAll('.dpad button');
dpadButtons.forEach(button=>{
 const key=button.dataset.key;
 const press=e=>{e.preventDefault();keys[key]=true;button.classList.add('pressed')};
 const release=()=>{keys[key]=false;button.classList.remove('pressed')};
 button.addEventListener('pointerdown',press);
 button.addEventListener('pointerup',release);
 button.addEventListener('pointercancel',release);
 button.addEventListener('pointerleave',release);
});

function updateTutorialArrow(){
 const arrow=document.getElementById('routeArrow');
 if(!arrow||arrow.offsetParent===null)return;
 const dx=W*.77-state.x,dy=H*.28-state.y;
 const angle=Math.atan2(dy,dx)*180/Math.PI+90;
 arrow.style.transform=`translateX(-50%) rotate(${angle}deg)`;
}
document.getElementById('tutorialClose').addEventListener('click',()=>document.getElementById('tutorial').classList.add('hidden'));

updateUI();update();
