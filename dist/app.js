const questions = [
 {q:'Które miasto jest stolicą Polski?',o:['Kraków','Warszawa','Gdańsk','Poznań'],a:1,c:'Warszawa jest stolicą Polski od 1596 roku.',k:'Geografia'},
 {q:'Jak nazywa się najwyższy szczyt Polski?',o:['Śnieżka','Rysy','Giewont','Babia Góra'],a:1,c:'Rysy mierzą 2499 m n.p.m.',k:'Geografia'},
 {q:'Kto napisał „Pan Tadeusz”?',o:['Henryk Sienkiewicz','Adam Mickiewicz','Bolesław Prus','Julian Tuwim'],a:1,c:'Powieść poetycka Mickiewicza ukazała się w 1834 roku.',k:'Literatura'},
 {q:'W którym roku Polska odzyskała niepodległość?',o:['1918','1920','1939','1945'],a:0,c:'11 listopada 1918 roku zakończył się zaborczy system polityczny.',k:'Historia'},
 {q:'Jaką nazwę nosi biało-czerwona flaga Polski?',o:['Orzeł biały','Barwy narodowe','Banderia','Polski znak'],a:1,c:'Biały i czerwony są polskimi barwami narodowymi.',k:'Symbole'},
 {q:'Która rzeka przepływa przez Warszawę?',o:['Odra','Wisła','Warta','Bug'],a:1,c:'Wisła przepływa przez Warszawę i uchodzi do Morza Bałtyckiego.',k:'Geografia'},
 {q:'Jakie zwierzę przedstawia polski znak państwowy?',o:['Żubr','Orzeł','Lew','Sokół'],a:1,c:'Godłem Polski jest biały orzeł w koronie.',k:'Symbole'},
 {q:'Kto był pierwszym królem Polski koronowanym w Gnieźnie?',o:['Kazimierz Wielki','Bolesław Chrobry','Mieszko I','Władysław Jagiełło'],a:1,c:'Bolesław Chrobry został koronowany w 1025 roku.',k:'Historia'},
 {q:'Jak nazywa się tradycyjna polska pieśń żartobliwa o przechadzkach?',o:['Baba Jaga','Wlazł kotek na płotek','Panie Janie','Mazurek Dąbrowskiego'],a:1,c:'„Wlazł kotek na płotek” to popularna dziecięca piosenka.',k:'Kultura'},
 {q:'Które Morze graniczy z północnymi wybrzeżami Polski?',o:['Czarne','Bałtyckie','Adriatyckie','Północne'],a:1,c:'Polska ma dostęp do Morza Bałtyckiego.',k:'Geografia'},
 {q:'Jak nazywa się polski hymn narodowy?',o:['Rota','Mazurek Dąbrowskiego','Hejnał','Warszawianka'],a:1,c:'Pełna nazwa hymnu to „Pieśń Legionów Polskich we Włoszech”.',k:'Kultura'},
 {q:'W którym mieście znajduje się Wawel?',o:['Warszawa','Kraków','Gdańsk','Wrocław'],a:1,c:'Wawel to zamek królewski i katedra w Krakowie.',k:'Historia'},
 {q:'Kto napisał „Quo vadis”?',o:['Adam Mickiewicz','Henryk Sienkiewicz','Janusz Korczak','Zbigniew Herbert'],a:1,c:'Powieść Henryka Sienkiewicza zdobyła Nagrodę Nobla dla autora.',k:'Literatura'},
 {q:'Który piernik jest symbolem Torunia?',o:['Miodowy','Staropolski','Świąteczny','Poznański'],a:1,c:'Toruń słynie z tradycji wypieku piernika.',k:'Polskie miasta'},
 {q:'Jak nazywa się największe polskie jezioro?',o:['Śniardwy','Hańcza','Mamry','Gopło'],a:0,c:'Śniardwy znajduje się na Mazurach i ma ponad 113 km².',k:'Geografia'},
 {q:'Kto namalował „Autoportret z paletą”?',o:['Jan Matejko','Jacek Malczewski','Olga Boznańska','Tamara Łempicka'],a:1,c:'Jacek Malczewski był przedstawicielem symbolizmu.',k:'Sztuka'},
 {q:'W którym roku wybuchła II wojna światowa?',o:['1914','1939','1945','1956'],a:1,c:'Niemcy napadły na Polskę 1 września 1939 roku.',k:'Historia'},
 {q:'Jakie miasto słynie z Ratusza i Szwejka?',o:['Wrocław','Poznań','Praga','Gdynia'],a:1,c:'Poznań słynie m.in. z koziołków na ratuszowej wieży.',k:'Polskie miasta'},
 {q:'Która waluta obowiązuje w Polsce?',o:['Euro','Złoty','Korona','Marka'],a:1,c:'Formalną nazwą polskiej waluty jest złoty.',k:'Polityka'},
 {q:'Co mierzy się jednostką „hektar”?',o:['Czas','Powierzchnię','Ciśnienie','Odległość'],a:1,c:'Hektar to 10 000 metrów kwadratowych.',k:'Wiedza ogólna'},
 {q:'Jakiego gatunku była szopka z Krakowa?',o:['Płaskoziemskie kino','Architektoniczna makieta','Obraz ikonowy','Kolejka'],a:1,c:'Szopka krakowska to architektoniczna makieta łączona z teatrem lalek.',k:'Tradycje'},
 {q:'Który ocean nie istnieje w pobliżu Polski?',o:['Atlantycki','Spokojny','Bałtycki','Niebo'],a:1,c:'Morze Bałtyckie należy do Oceanu Atlantyckiego, ale Spokojnego nie ma w pobliżu Europy.',k:'Geografia'},
 {q:'Kim był Jan Matejko?',o:['Poetą','Malarzem','Astronomem','Kompozytorem'],a:1,c:'Jan Matejko tworzył wielkie obrazy historyczne.',k:'Sztuka'},
 {q:'Jaka jest najdłuższa rzeka płynąca przez Polskę?',o:['Odra','Wisła','Warta','Bug'],a:1,c:'Wisła ma około 1047 km, a jej prawie cały bieg leży w Polsce.',k:'Geografia'},
 {q:'Kiedy obchodzimy Narodowe Święto Niepodległości?',o:['1 maja','11 listopada','3 maja','31 grudnia'],a:1,c:'Święto przypada 11 listopada.',k:'Historia'},
 {q:'Z jakiego regionu pochodzi oscypek?',o:['Mazowsza','Podhala','Pomorza','Śląska'],a:1,c:'Oscypek to podhalański ser wędzony z owczego mleka.',k:'Tradycje'},
 {q:'Jak nazywa się stolica województwa dolnośląskiego?',o:['Lublin','Wrocław','Opole','Zielona Góra'],a:1,c:'Wrocław jest stolicą województwa dolnośląskiego.',k:'Geografia'},
 {q:'Jakie znaczenie ma biało-czerwona szachownica lotnicza?',o:['Herb miasta','Znak Sił Zbrojnych','Logo zawodów','Motyw ludowy'],a:1,c:'Szachownica jest znakiem rozpoznawczym polskiego lotnictwa wojskowego i cywilnego.',k:'Symbole'}
];

const state={screen:'home',mode:'solo',players:['Ty'],current:0,index:0,score:[0],answers:0,seconds:20,timer:null,selected:null,muted:false,room:''};

function app(){
 document.getElementById('app').innerHTML=`<main class="app-shell">
  <header class="topbar"><button class="brand" onclick="goHome()"><span class="brand-mark">P</span><span><b>POLSKA</b><small>QUIZ</small></span></button><div class="top-actions"><button class="icon-button" onclick="toggleSound()" aria-label="Dźwięk">${state.muted?'◼':'♪'}</button><button class="profile" onclick="openSetup('solo')">TY</button></div></header>
  ${state.screen==='home'?homeView():state.screen==='setup'?setupView():gameView()}
 </main>`;
}

function homeView(){
 return `<section class="home">
  <div class="hero-copy"><div class="eyebrow"><span></span> TESTUJ SWOJĄ WIEDZĘ</div><h1>POLSKA <em>QUIZ</em></h1><p>Odpowiadaj na pytania, zdobywaj punkty i sprawdź, kto zna Polskę najlepiej.</p>
   <div class="hero-actions"><button class="primary-btn" onclick="openSetup('solo')">GRAJ SOLO <b>→</b></button><button class="secondary-btn" onclick="openSetup('multi')">GRA JEDNAKOWĄ TELEFONAMI <span>••</span></button></div>
  </div>
  <div class="hero-panel"><div class="shield"><div class="shield-inner">ORZEŁ<br><span>POLSKI QUIZ</span></div></div><div class="score-card"><span>Łącznie pytań</span><strong>${questions.length}</strong></div></div>
 </section>
 <section class="info-row"><article><span class="info-icon">◎</span><div><b>Szybkie rundy</b><small>20 sekund na odpowiedź</small></div></article><article><span class="info-icon">＋</span><div><b>28 pytań</b><small>Historia, kultura i geografia</small></div></article><article><span class="info-icon">⚑</span><div><b>Grają razem</b><small>Tryb dla dwóch graczy</small></div></article></section>`;
}

function openSetup(mode){clearInterval(state.timer);state.mode=mode;state.screen='setup';app()}
function setupView(){
 return `<section class="setup"><button class="back" onclick="goHome()">← WRÓĆ</button><div class="setup-card"><span class="eyebrow"><span></span>${state.mode==='solo'?'TRYB SOLO':'TRYB JEDNA URZĄDZENIE'}</span><h1>${state.mode==='solo'?'Wpisz swoje dane':'Podaj imiona graczy'}</h1>
  <label>Twój nick<input id="name1" value="Ty" maxlength="16"></label>
  ${state.mode==='multi'?`<label>Drugi gracz<input id="name2" value="Gracz 2" maxlength="16"></label>`:''}
  <div class="difficulty"><span>Poziom</span><div><button class="diff active" data-level="20" onclick="setDiff(this,20)">Standardowy</button><button class="diff" data-level="12" onclick="setDiff(this,12)">Szybki</button></div></div>
  <button class="primary-btn wide" onclick="startGame()">ZACZNIJ QUIZ <b>→</b></button>
 </div></section>`;
}

let timeLimit=20;
function setDiff(btn,sec){document.querySelectorAll('.diff').forEach(x=>x.classList.remove('active'));btn.classList.add('active');timeLimit=sec}

function startGame(){
 const n1=document.getElementById('name1')?.value.trim()||'Ty';
 const n2=document.getElementById('name2')?.value.trim()||'Gracz 2';
 state.players=state.mode==='multi'?[n1,n2]:[n1];state.score=state.players.map(()=>0);state.current=0;state.index=0;state.answers=0;state.seconds=timeLimit;state.selected=null;state.screen='game';
 app();showQuestion();
}

function gameView(){return `<section class="game-area"><div id="gameStage"></div></section>`}

function showQuestion(){
 clearInterval(state.timer);if(state.index>=questions.length)return finish();
 const q=questions[state.index];state.seconds=timeLimit;state.selected=null;
 document.getElementById('gameStage').innerHTML=`<div class="game-top"><div><span>PYTANIE ${state.index+1} Z ${questions.length}</span><div class="progress"><i style="width:${((state.index)/questions.length)*100}%"></i></div></div><div class="timer ${state.seconds<=5?'urgent':''}"><span>${state.seconds}</span><small>SEC</small></div></div>
 <div class="players">${state.players.map((p,i)=>`<div class="player ${i===state.current?'active':''}"><b>${p}</b><strong>${state.score[i]}</strong><small>pkt</small></div>`).join('')}</div>
 <div class="question-card"><span class="category">${q.k}</span><h2>${q.q}</h2><div class="answers">${q.o.map((o,i)=>`<button class="answer" onclick="pickAnswer(${i})"><span>${String.fromCharCode(65+i)}</span>${o}</button>`).join('')}</div></div>`;
 state.timer=setInterval(()=>{state.seconds--;const el=document.querySelector('.timer');if(el){el.innerHTML=`<span>${Math.max(0,state.seconds)}</span><small>SEC</small>`;el.classList.toggle('urgent',state.seconds<=5)}if(state.seconds<=0){pickAnswer(-1)}},1000);
}

function pickAnswer(i){if(state.selected!==null)return;state.selected=i;clearInterval(state.timer);
 const q=questions[state.index];const buttons=document.querySelectorAll('.answer');buttons.forEach((b,n)=>{b.disabled=true;if(n===q.a)b.classList.add('correct');if(n===i&&i!==q.a)b.classList.add('wrong')});
 const isCorrect=i===q.a;if(isCorrect){const points=100+state.seconds*5;state.score[state.current]+=points}
 document.querySelector('.players').innerHTML=state.players.map((p,n)=>`<div class="player ${n===state.current?'active':''}"><b>${p}</b><strong>${state.score[n]}</strong><small>pkt</small></div>`).join('');
 document.querySelector('.question-card').insertAdjacentHTML('beforeend',`<div class="feedback ${isCorrect?'good':'bad'}"><b>${isCorrect?'BRAWO!':'NIE Tym razem'}</b><span>${q.c}</span><button onclick="nextQuestion()">DALEJ →</button></div>`);
}

function nextQuestion(){state.answers++;state.index++;if(state.mode==='multi')state.current=(state.current+1)%state.players.length;showQuestion()}

function finish(){clearInterval(state.timer);const max=Math.max(...state.score);const winners=state.players.map((p,i)=>state.score[i]===max?p:null).filter(Boolean);document.getElementById('gameStage').innerHTML=`<div class="finish"><div class="finish-crown">♛</div><span class="eyebrow"><span></span>QUIZ UKOŃCZONY</span><h1>${winners.length>1?`REMIS!`:`${winners[0]} WYGRYWA!`}</h1><p>${state.mode==='multi'?'To była zacięta rozgrywka.':'Sprawdziłeś swoją wiedzę o Polsce.'}</p><div class="final-scores">${state.players.map((p,i)=>`<div><span>${p}</span><strong>${state.score[i]}</strong><small>PUNKTÓW</small></div>`).join('')}</div><div class="finish-actions"><button class="primary-btn" onclick="startGame()">GRAJ PONOWNIE <b>↻</b></button><button class="secondary-btn" onclick="goHome()">MENU</button></div></div>`}

function goHome(){clearInterval(state.timer);state.screen='home';app()}
function toggleSound(){state.muted=!state.muted;app()}
app();