const $=id=>document.getElementById(id);
const defaults={level:1,stage:1,highestStage:1,gold:100,gems:8,attackLevel:1,healthLevel:1,critLevel:1,attack:34,baseMaxHp:150,maxHp:150,hp:150,enemyMaxHp:48,enemyHp:48,enemyLevel:1,speed:1,combo:0,offlineSeconds:0,ascensions:0,ascensionBonus:0,dailyAt:0,bossTime:30,treasures:{damage:0,gold:0,health:0}};
let state={...defaults,treasures:{...defaults.treasures}};
let last=performance.now(),enemyTick=0,attackTimer=0,passiveTimer=0,saveTimer=0,bossTimerPaused=false;
const enemies=['Mściciel','Cień Lasu','Wilk Żaru','Strażnik Mchu','Ork Kamienny','Demon Jaskra'];

try{const saved=JSON.parse(localStorage.getItem('idleKingdomSave'));if(saved){state={...defaults,...saved,treasures:{...defaults.treasures,...(saved.treasures||{})}};const away=Math.min(7200,Math.max(0,Math.floor((Date.now()-saved.savedAt)/1000)));state.offlineSeconds=away;if(!isBoss())state.bossTime=30}}catch(e){}

function format(n){n=Math.max(0,Math.floor(n));if(n>=1e9)return (n/1e9).toFixed(1)+'B';if(n>=1e6)return (n/1e6).toFixed(1)+'M';if(n>=1e3)return (n/1e3).toFixed(1)+'K';return n}
function isBoss(){return state.stage%5===0}
function cost(type){const base=type==='attack'?18:type==='health'?22:55;return Math.floor(base*Math.pow(type==='attack'?1.38:type==='health'?1.42:1.52,state[type+'Level']))}
function enemyScale(){return state.stage<=10?1+((state.stage-1)*.055):1.55*Math.pow(1.075,state.stage-10)}
function treasurePower(type){return state.treasures[type]||0}
function goldMultiplier(){return 1+treasurePower('gold')*.08+state.ascensionBonus*.1}
function damageMultiplier(){return 1+treasurePower('damage')*.1+state.ascensionBonus*.12}
function healthMultiplier(){return 1+treasurePower('health')*.12}

function render(){
  const hpPct=Math.max(0,state.hp/state.maxHp*100),enemyPct=Math.max(0,state.enemyHp/state.enemyMaxHp*100);
  $('heroHpBar').style.width=hpPct+'%';$('enemyHpBar').style.width=enemyPct+'%';
  $('heroHpText').textContent=`${Math.ceil(state.hp)} / ${Math.ceil(state.maxHp)}`;
  $('goldText').textContent=format(state.gold);$('gemText').textContent=format(state.gems);
  $('stageText').textContent=state.stage;$('enemyLevel').textContent=state.enemyLevel;$('levelBadge').textContent=state.level;
  $('heroPower').textContent=`${state.attack} DP`;
  $('enemyName').textContent=isBoss()?`Boss: ${enemies[(state.stage/5-1)%enemies.length]}`:enemies[(state.stage-1)%enemies.length];
  $('attackLevel').textContent=`Poziom ${state.attackLevel}`;$('healthLevel').textContent=`Poziom ${state.healthLevel}`;
  $('critLevel').textContent=`Poziom ${state.critLevel} • ${Math.round(5+state.critLevel*1.5)}%`;
  $('attackCost').textContent=format(cost('attack'));$('healthCost').textContent=format(cost('health'));$('critCost').textContent=format(cost('crit'));
  $('battleTimer').textContent=isBoss()?`BOSS ${Math.max(0,Math.ceil(state.bossTime))}s`:`${state.combo}×`;
  $('statusText').textContent=isBoss()?'Boss':'Walka';

  const elapsed=Date.now()-state.dailyAt,available=!state.dailyAt||elapsed>=86400000;
  $('dailyStatus').textContent=available?'Dostępna':`Za ${formatTime(Math.ceil((86400000-elapsed)/1000))}`;$('dailyBtn').disabled=!available;
  $('ascensionStatus').textContent=state.stage>=25?`+${5+state.ascensionBonus*2}% stałego bonusu`:'Wymaga fazy 25';
}

function formatTime(seconds){const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60);return h?`${h}h ${m}m`:`${m}m`}
function showDamage(text){const pop=$('damagePop');pop.textContent=text;pop.classList.remove('show');void pop.offsetWidth;pop.classList.add('show')}

function hitPlayer(){
  const hero=$('hero'),enemy=$('enemy');hero.classList.remove('attack');void hero.offsetWidth;hero.classList.add('attack');
  let damage=state.attack*(.88+Math.random()*0.24)*damageMultiplier();
  const critChance=.05+state.critLevel*.015;if(Math.random()<critChance){damage*=2;showDamage('KRYT '+Math.round(damage));state.combo++}else{showDamage(Math.round(damage));state.combo=Math.min(state.combo+1,99)}
  if(state.combo>0&&state.combo%10===0)damage*=1.5;
  state.enemyHp-=damage;enemy.classList.remove('hit');void enemy.offsetWidth;enemy.classList.add('hit');
  if(state.enemyHp<=0)setTimeout(nextEnemy,220);
}

function enemyHit(){let damage=isBoss()?Math.max(1,2+state.enemyLevel*.8):Math.max(1,1+state.enemyLevel*.48);damage*=1-Math.min(.15,state.healthLevel*.003);if(Math.random()<.08)damage*=1.35;state.hp-=damage;if(state.hp<=0){state.hp=state.maxHp;state.stage=Math.max(1,state.stage-1);state.combo=0;setEnemy();$('statusText').textContent='Wznowienie'}}

function setEnemy(){
  state.enemyLevel=1+Math.floor(state.stage/4);const boss=isBoss()?2.8:1;
  const hp=48*enemyScale()*boss*(.96+Math.random()*.08);state.enemyMaxHp=Math.round(hp);state.enemyHp=state.enemyMaxHp;
  state.hp=Math.min(state.maxHp,state.hp+Math.round(state.maxHp*.18));
  if(isBoss()&&state.bossTime<=0)state.bossTime=30;if(!isBoss())state.bossTime=30;
  render();
}

function nextEnemy(){
  if(isBoss())state.gems+=2;
  const baseReward=isBoss()?42:10;state.gold+=Math.round(baseReward*enemyScale()*goldMultiplier()*1.1);
  state.stage++;state.highestStage=Math.max(state.highestStage,state.stage);
  if(state.stage%10===0){state.level++;state.gems++;state.maxHp=Math.round(state.maxHp*1.03);state.hp=state.maxHp}
  unlockTreasures();state.combo=Math.min(state.combo,99);state.bossTime=30;setEnemy();
}

function unlockTreasures(){
  if(state.stage>=10&&treasurePower('damage')===0)state.treasures.damage=1;
  if(state.stage>=20&&treasurePower('gold')===0)state.treasures.gold=1;
  if(state.stage>=30&&treasurePower('health')===0)state.treasures.health=1;
}

function applyOffline(){if(state.offlineSeconds<60)return;const seconds=state.offlineSeconds;const reward=Math.floor(seconds/30*(6+state.stage*2)*goldMultiplier());state.gold+=reward;$('statusText').textContent=`AFK: +${format(reward)} złota`;setTimeout(()=>{$('statusText').textContent=isBoss()?'Boss':'Walka'},2600)}

function buyUpgrade(type){const c=cost(type);if(state.gold<c)return false;state.gold-=c;state[type+'Level']++;if(type==='attack')state.attack=Math.round(34*Math.pow(1.24,state.attackLevel-1));if(type==='health'){const base=Math.round(150*Math.pow(1.2,state.healthLevel-1));state.maxHp=Math.round(base*healthMultiplier());state.hp=state.maxHp}return true}

function buyMax(type){let count=0;while(count<100&&buyUpgrade(type))count++;save();render();return count}

function doAscension(){if(state.stage<25)return;state.ascensions++;state.ascensionBonus=state.ascensions;state.stage=1;state.highestStage=Math.max(state.highestStage,1);state.level=1;state.attackLevel=1;state.healthLevel=1;state.critLevel=1;state.attack=34;state.baseMaxHp=150;state.maxHp=150*healthMultiplier();state.hp=state.maxHp;state.combo=0;unlockTreasures();setEnemy();save();render()}

function dailyReward(){const now=Date.now();if(state.dailyAt&&now-state.dailyAt<86400000)return;state.dailyAt=now;state.gold+=75+state.ascensions*25;state.gems+=5;save();render();showDamage('+5 KRYształu')}

function save(){localStorage.setItem('idleKingdomSave',JSON.stringify({...state,savedAt:Date.now()}))}

function loop(now){
  const dt=Math.min(.1,(now-last)/1000)*state.speed;last=now;enemyTick+=dt;attackTimer+=dt;passiveTimer+=dt;saveTimer+=dt;
  if(isBoss()&&!bossTimerPaused){state.bossTime-=dt;if(state.bossTime<=0){state.bossTime=30;state.stage=Math.max(1,state.stage-1);state.combo=0;setEnemy();showDamage('CZAS!')}}
  if(attackTimer>=1.15){attackTimer=0;hitPlayer()}if(enemyTick>=1.8){enemyTick=0;enemyHit()}
  if(passiveTimer>=30){passiveTimer=0;state.gold+=Math.round((4+state.stage*2)*goldMultiplier())}
  if(saveTimer>=5){saveTimer=0;save()}
  render();requestAnimationFrame(loop);
}

$('speedBtn').onclick=()=>{state.speed=state.speed===1?2:state.speed===2?3:1;$('speedBtn').textContent=state.speed+'×'};
document.querySelectorAll('.tabs button').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('open'));const id=btn.dataset.page==='hero'?'heroSheet':btn.dataset.page==='inventory'?'inventorySheet':btn.dataset.page==='guild'?'guildSheet':null;if(id)$(id).classList.add('open')});
document.querySelectorAll('.close-sheet').forEach(btn=>btn.onclick=()=>btn.closest('.sheet').classList.remove('open'));
document.querySelectorAll('.upgrade').forEach(btn=>btn.onclick=e=>{if(e.target.classList.contains('max-btn'))return;const type=btn.dataset.upgrade;if(buyUpgrade(type)){save();render()}});
document.querySelectorAll('.max-btn').forEach(btn=>btn.onclick=e=>{e.stopPropagation();buyMax(btn.dataset.max)});
$('dailyBtn').onclick=dailyReward;$('ascensionBtn').onclick=doAscension;

const inventory=$('inventoryGrid');['🗡','🛡','💍','🧪','⚔','🪙','📿','🧤'].forEach(icon=>{const el=document.createElement('div');el.className='item';el.textContent=icon;inventory.appendChild(el)});
const treasureInfo=[['damage','⚔','Siekacz','+10% obrażeń za poziom'],['gold','🪙','Skarbiec','+8% złota za poziom'],['health','♥','Amulet','+12% HP za poziom']];
const treasureGrid=$('treasureGrid');treasureInfo.forEach(([key,icon,name,desc])=>{const el=document.createElement('div');el.className='treasure';el.innerHTML=`<span>${icon}</span><div><b>${name}</b><small>${desc}</small></div><strong id="treasure-${key}">Zablokowany</strong>`;treasureGrid.appendChild(el)});
function renderTreasures(){treasureInfo.forEach(([key])=>{const el=$('treasure-'+key);if(el)el.textContent=treasurePower(key)?`Poziom ${treasurePower(key)}`:'Zablokowany'});}
const originalRender=render;render=function(){originalRender();renderTreasures()};

window.addEventListener('beforeunload',save);unlockTreasures();setEnemy();applyOffline();render();requestAnimationFrame(loop);