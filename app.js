
const categoryGroups=[['🌍','Geografia',['Państwa i stolice','Cuda natury','Europa','Azja','Ameryka','Afryka','Oceany i morza','Stolice świata','Flagi świata','Podróże']],['🔬','Nauka',['Astronomia','Fizyka','Chemia','Biologia','Anatomia człowieka','Matematyka','Ekologia','Technologia','Wynalazki','Nauka dla dzieci']],['📜','Historia',['Starożytność','Średniowiecze','Historia Polski','XX wiek','Władcy i królowie','Wojny i bitwy','Mitologie świata','Archeologia','Historia Europy','Wielkie odkrycia']],['🎬','Kultura',['Kino','Seriale','Muzyka','Literatura','Sztuka','Teatr','Gwiazdy i celebryci','Animacja','Komiksy','Kultura polska']],['🏅','Sport',['Piłka nożna','Koszykówka','Tenis','Igrzyska olimpijskie','Formuła 1','Siatkówka','Sporty zimowe','Sporty walki','Lekkoatletyka','Sport w Polsce']],['🍓','Lifestyle',['Kuchnia świata','Jedzenie','Zdrowie','Moda','Zwierzęta','Rośliny','Dom i ogród','Języki obce','Motoryzacja','Zawody']],['🧩','Rozrywka',['Gry wideo','Gry planszowe','Zagadki logiczne','Bajki i baśnie','Pokemon','Harry Potter','Władca Pierścieni','Anime i manga','Internet','Memoriał popkultury']],['🪐','Przyroda',['Ssaki','Ptaki','Owady','Gady i płazy','Dinozaury','Kosmos','Pogoda i klimat','Lasy','Rzeki i jeziora','Morza i oceany']],['💻','Cyfrowy świat',['Komputery','Programowanie','Media społecznościowe','Cyberbezpieczeństwo','Sztuczna inteligencja','Telefony','Internet i sieć','Elektronika','Robotyka','Startupy']],['💰','Wiedza ogólna',['Polska','Świat','Rekordy świata','Ważne daty','Symbole','Słynne osoby','Język polski','Rekordy natury','Codzienna wiedza','Quiz mix']],['🧭','Miejsca',['Polskie miasta','Zamki','Zabytki świata','Parki narodowe','Wyspy','Góry świata','Wulkany','Mosty i tunele','Muzea','Cuda architektury']],['🎨','Hobby',['Fotografia','Rysunek','Rękodzieło','Książki','Podróże koleją','Kemping','Wędkarstwo','Taniec','Instrumenty','Kolekcjonerstwo']]];
const palette=['#a98bff','#7ce6dd','#ffc36d','#ff8bb3','#a7d96c','#86a8ff','#e58bff','#70c8ff'];
const categories=categoryGroups.flatMap((g,gi)=>g[2].map((name,i)=>({name,icon:g[0],group:g[1],tint:palette[(gi+i)%8],id:gi*10+i,plays:Math.max(180,980-(gi*53+i*29)%750),count:500})));
const questionSets={
'Wiedza ogólna':[['Jaka jest stolica Australii?',['Sydney','Canberra','Melbourne','Perth'],1],['Która planeta jest największa?',['Saturn','Mars','Jowisz','Neptun'],2],['Ile boków ma sześciokąt?',['5','6','7','8'],1],['Który ocean jest największy?',['Atlantycki','Indyjski','Arktyczny','Spokojny'],3],['W którym roku Polska weszła do UE?',['1999','2001','2004','2007'],2],['Jaki gaz rośliny pobierają?',['Tlen','Azot','Dwutlenek węgla','Wodór'],2],['Jaką walutę ma Japonia?',['Won','Jen','Juan','Rupia'],1],['Ile kontynentów wyróżnia się najczęściej?',['5','6','7','8'],2],['Jaki jest najtwardszy minerał?',['Kwarc','Diament','Topaz','Szafir'],1],['Ile minut trwa połowa meczu piłki nożnej?',['40','45','50','60'],1],['Co jest stolicą Hiszpanii?',['Barcelona','Sewilla','Madryt','Walencja'],2],['Jaki instrument ma klawisze i pedały?',['Harfa','Fortepian','Obój','Wiolonczela'],1]],
'Geografia':[['Jaka jest stolica Kanady?',['Toronto','Ottawa','Vancouver','Montreal'],1],['Która rzeka przepływa przez Egipt?',['Amazonka','Nil','Dunaj','Ganges'],1],['Gdzie leży pustynia Atakama?',['Afryka','Azja','Ameryka Płd.','Australia'],2],['Jakie jest najwyższe pasmo górskie?',['Alpy','Andy','Himalaje','Kaukaz'],2],['Które państwo ma kształt buta?',['Grecja','Włochy','Portugalia','Chorwacja'],1],['Jaka jest stolica Norwegii?',['Bergen','Oslo','Trondheim','Stavanger'],1],['Które morze leży między Europą i Afryką?',['Bałtyckie','Czarne','Śródziemne','Północne'],2],['Największy kraj świata?',['Kanada','Chiny','Rosja','USA'],2],['Na jakim kontynencie leży Peru?',['Azja','Afryka','Ameryka Płd.','Europa'],2],['Jaka jest stolica Włoch?',['Mediolan','Rzym','Neapol','Turyn'],1]],
'Nauka':[['Jaki pierwiastek ma symbol O?',['Złoto','Tlen','Osm','Wodór'],1],['Ile kości ma dorosły człowiek?',['106','206','306','406'],1],['Jak nazywa się centrum atomu?',['Elektron','Proton','Jądro','Orbita'],2],['Która planeta ma wyraźne pierścienie?',['Wenus','Saturn','Merkury','Mars'],1],['Jednostka natężenia prądu?',['Wolt','Wat','Amper','Om'],2],['Podstawowa jednostka życia?',['Atom','Komórka','Tkanka','Organ'],1],['Pierwiastek kwadratowy z 81?',['7','8','9','10'],2],['Który narząd pompuje krew?',['Płuca','Wątroba','Serce','Nerki'],2],['Przejście ciała stałego w ciecz?',['Parowanie','Topnienie','Sublimacja','Kondensacja'],1],['Najwięcej w atmosferze Ziemi jest?',['Tlenu','Azotu','Argonu','CO₂'],1]],
'Historia':[['Kiedy zakończyła się II wojna światowa w Europie?',['1943','1944','1945','1946'],2],['Pierwszy król Polski?',['Mieszko I','Bolesław Chrobry','Kazimierz Wielki','Jagiełło'],1],['Gdzie powstały igrzyska olimpijskie?',['Włochy','Grecja','Egipt','Turcja'],1],['W którym roku uchwalono Konstytucję 3 maja?',['1772','1791','1795','1815'],1],['Kto zbudował piramidy w Gizie?',['Rzymianie','Majowie','Egipcjanie','Persowie'],2],['Jak nazywał się statek Kolumba?',['Santa Maria','Victoria','Endeavour','Mayflower'],0],['Kiedy upadł mur berliński?',['1985','1987','1989','1991'],2],['Pierwsza kobieta z Noblem?',['Ada Lovelace','Maria Skłodowska-Curie','Rosalind Franklin','Jane Addams'],1],['Stolica starożytnego Cesarstwa Rzymskiego?',['Ateny','Rzym','Sparta','Kartagina'],1],['Kto napisał „O obrotach sfer niebieskich”?',['Kopernik','Galileusz','Newton','Kepler'],0]],
'Kino':[['Kto wyreżyserował „Titanica” z 1997 r.?',['Spielberg','James Cameron','Ridley Scott','Peter Jackson'],1],['Czarodziej z blizną w kształcie błyskawicy?',['Ron','Harry','Neville','Draco'],1],['Które studio stworzyło „Toy Story”?',['DreamWorks','Pixar','Ghibli','Aardman'],1],['Nagroda amerykańskiej akademii filmowej?',['Grammy','Emmy','Oscar','Tony'],2],['Kto wcielił się w Jacka Sparrowa?',['Orlando Bloom','Johnny Depp','Hugh Jackman','Brad Pitt'],1],['Miasto, w którym rozgrywa się „Ratatuj”?',['Londyn','Paryż','Rzym','Madryt'],1],['Film o planecie Pandora?',['Diuna','Avatar','Interstellar','Grawitacja'],1],['Zielony ogr z popularnej animacji?',['Fiona','Shrek','Osioł','Farquaad'],1],['Kto zagrał Iron Mana w MCU?',['Chris Evans','Robert Downey Jr.','Chris Hemsworth','Mark Ruffalo'],1],['Szkoła magii Harry’ego Pottera?',['Beauxbatons','Hogwart','Durmstrang','Ilvermorny'],1]],
'Piłka nożna':[['Ilu zawodników jednej drużyny gra na boisku?',['9','10','11','12'],2],['Co ile lat odbywają się piłkarskie MŚ?',['2','3','4','5'],2],['Turniej klubowy UEFA?',['NBA','Liga Mistrzów','Wimbledon','Super Bowl'],1],['Ile punktów za ligowe zwycięstwo?',['1','2','3','4'],2],['Pole przed bramką to?',['Koło środkowe','Pole karne','Linia boczna','Ławka'],1],['Ile trwa połowa meczu?',['35','40','45','50'],2],['Kto zdobył MŚ w 2022 r.?',['Francja','Argentyna','Brazylia','Chorwacja'],1],['Czerwona kartka oznacza?',['Rzut wolny','Ostrzeżenie','Wykluczenie','Rzut rożny'],2],['Bramkarz po angielsku?',['Forward','Keeper','Goalkeeper','Referee'],2],['Skąd pochodzi FC Barcelona?',['Włochy','Hiszpania','Portugalia','Francja'],1]]};
const fallbackSets={'Kultura':questionSets.Kino,'Lifestyle':questionSets['Wiedza ogólna'],'Przyroda':questionSets.Nauka,'Cyfrowy świat':questionSets.Nauka,'Miejsca':questionSets.Geografia,'Hobby':questionSets.Kino,'Rozrywka':questionSets.Kino};
const defaultState={name:'Kuba',username:'kuba',points:2460,played:24,correct:196,level:4,streak:3,allowRatings:true,allowComments:true,comments:[],ratings:[5,5,5,5,4],history:[['Geografia','Trening','8 / 10','Dziś'],['Kino','Pojedynek','Wygrana','Wczoraj'],['Nauka','Trening','9 / 10','Wczoraj'],['Historia','Szybki quiz','7 / 10','24.05']],quizIndex:0,correctNow:0};
function readStorage(key,fallback){try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback}catch{return fallback}}
const ADMIN_ACCOUNTS={Kuba:{password:'123456',role:'admin',displayName:'Kuba'}};
let state={...defaultState,...readStorage('quizora-state',{})},sessionUser=readStorage('quizora-session',null),currentCategory=categories[0],currentQuestions=[],selected=null,timerId=null,seconds=20,quizKind='Trening',ratingGiven=0;
if(state.name==='Aleksandra'||state.username==='aleksandra'){state.name='Kuba';state.username='kuba';}
const removedUsernames=['michal_krk','lena.quiz','spam_bot','aleksandra'];
state.comments=Array.isArray(state.comments)?state.comments.filter(c=>c&&!removedUsernames.includes(c.name)).map(c=>c.name==='Ty'?{...c,name:'Kuba'}:c):[];
const isAdmin=()=>sessionUser?.role==='admin';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],save=()=>localStorage.setItem('quizora-state',JSON.stringify(state));
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2500)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderCategories(target,items){$(target).innerHTML=items.map(c=>`<button class="category-card" style="--tint:${c.tint}25" data-category="${c.id}"><span class="cat-icon">${c.icon}</span><div class="cat-name">${c.name}</div><div class="cat-meta">500+ pytań · ${c.plays.toLocaleString('pl-PL')} gier</div><span class="cat-arrow">↗</span></button>`).join('')}
function renderComments(){
  $('#comments').innerHTML=state.comments.map(c=>`<div class="comment"><b>${escapeHtml(c.name)}</b><p>${escapeHtml(c.text)}</p></div>`).join('')||'<p class="sub">Brak komentarzy. Zostaw pierwszy!</p>';
  $('#newComment').style.display=state.allowComments?'block':'none';
  $$('[data-action="post-comment"]').forEach(b=>b.style.display=state.allowComments?'inline-flex':'none');
  const ratingField=$('#ratingField')||$('#ratingStars').closest('.field');
  if(ratingField)ratingField.style.display=state.allowRatings?'':'none';
  const commentField=$('#commentField');
  if(commentField)commentField.style.display=state.allowComments?'':'none';
  $('#ratingStars').style.display=state.allowRatings?'block':'none';
  const count=$('#commentCount');
  if(count)count.textContent=`· ${state.comments.length}`;
  renderRatingStars();
}
function renderRatingStars(){
  const el=$('#ratingStars');
  if(!el)return;
  const avg=state.ratings.length?state.ratings.reduce((a,b)=>a+b,0)/state.ratings.length:0;
  const shown=ratingGiven||Math.round(avg);
  el.innerHTML=[1,2,3,4,5].map(n=>`<span data-rating="${n}" role="button" tabindex="0" aria-label="${n} z 5 gwiazdek">${n<=shown?'★':'☆'}</span>`).join(' ');
  const badge=$('#profileRatingBadge');
  if(badge)badge.textContent=state.ratings.length?`⭐ ${avg.toFixed(1)} ocena`:'☆ Brak ocen';
}
function rateProfile(value){
  if(!state.allowRatings){toast('Oceny profilu są wyłączone.');return;}
  if(!Number.isInteger(value)||value<1||value>5)return;
  ratingGiven=value;
  state.ratings.push(value);
  save();
  renderRatingStars();
  toast(`Dziękujemy za ocenę ${value}/5!`);
}
function refreshHome(){renderCategories('#featuredCategories',categories.slice(0,8));$('#homePlayed').textContent=state.played;$('#homePoints').textContent=state.points.toLocaleString('pl-PL');$('#homeLevel').textContent=state.level;$('#homeAccuracy').textContent=Math.round(state.correct/Math.max(1,state.played*10)*100)+'%';$('#sideName').textContent=state.name;$('#sideAvatar').textContent=state.name[0].toUpperCase();$('#sideLevel').textContent=state.level;$('#streak').textContent=state.streak;$('#bigAvatar').textContent=state.name[0].toUpperCase();$('#profileName').textContent=state.name;$('#profileTag').textContent='@'+state.username+' · Konto od maja 2025';$('#profileLevel').textContent=state.level;const al=$('#adminUserLevel');if(al)al.textContent=state.level;const mr=$('#myRank');if(mr)mr.textContent='#1';$('#profilePoints').textContent=state.points.toLocaleString('pl-PL');$('#profileQuizzes').textContent=state.played;$('#statsPlayed').textContent=state.played;$('#statsCorrect').textContent=state.correct;$('#allowRatings').checked=state.allowRatings;$('#allowComments').checked=state.allowComments;const rl=$('#ratingLabel');if(rl)rl.textContent='Oceń '+state.name;renderComments();renderStats()}
function renderStats(){let hs=[40,58,47,83,66,100,75];$('#chart').innerHTML=hs.map((n,i)=>`<div style="flex:1;height:${n}%;border-radius:8px 8px 3px 3px;background:${i===5?'linear-gradient(#c8f36a,#75b95b)':'linear-gradient(#a98bff,#6451a4)'};opacity:${i===5?1:.73};position:relative"><span style="position:absolute;top:-19px;left:50%;transform:translateX(-50%);font-size:9px;color:#b9bfd0">${[68,74,60,82,72,96,81][i]}%</span></div>`).join('');$('#bestCategories').innerHTML=['Wiedza ogólna','Geografia','Nauka','Historia'].map((n,i)=>`<div style="margin:14px 0"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:7px"><b>${n}</b><span style="color:var(--lime)">${[94,88,82,76][i]}%</span></div><div style="height:6px;border-radius:20px;background:#303549"><div style="height:100%;width:${[94,88,82,76][i]}%;background:var(--purple);border-radius:20px"></div></div></div>`).join('');$('#historyRows').innerHTML=state.history.map(r=>`<tr>${r.map(x=>`<td>${escapeHtml(x)}</td>`).join('')}</tr>`).join('');$('#leaderboard').innerHTML=[[state.username,state.points.toLocaleString('pl-PL')]].map((u,i)=>`<div class="leader-row"><span class="rank">🥇</span><div class="avatar" style="width:34px;height:34px;font-size:12px">${escapeHtml(u[0][0].toUpperCase())}</div><div class="leader-name">${escapeHtml(u[0])} <span class="badge-soft">Ty</span></div><div class="leader-score">${u[1]} pkt</div></div>`).join('');$('#adminCategories').innerHTML=categories.slice(0,10).map(c=>`<tr><td>${c.icon} ${c.name}</td><td>500</td><td>PL</td><td><span class="online-pill">● Aktywna</span></td><td><button class="text-link" data-action="category-edit">Edytuj</button></td></tr>`).join('');$('#adminCategory').innerHTML=categories.map(c=>`<option>${c.name}</option>`).join('')}
function setFor(category){return questionSets[category.name]||fallbackSets[category.group]||questionSets['Wiedza ogólna'];}
fallbackSets['Geografia']=questionSets.Geografia;fallbackSets['Nauka']=questionSets.Nauka;fallbackSets['Historia']=questionSets.Historia;fallbackSets['Sport']=questionSets['Piłka nożna'];fallbackSets['Kultura']=questionSets.Kino;fallbackSets['Wiedza ogólna']=questionSets['Wiedza ogólna'];
function navigate(view){if(view==='admin'&&!isAdmin()){toast('Zaloguj się na konto z rangą administratora.');view='profile'}$$('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+view));$$('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===view));const label={home:'Start',categories:'Kategorie',duel:'Pojedynek',stats:'Statystyki',ranking:'Ranking',profile:'Profil',admin:'Panel admina',quiz:'Quiz'};$('#crumbTitle').textContent=label[view]||view;if(view==='categories')renderAllCategories();if(view==='admin')renderAdmin();window.scrollTo({top:0,behavior:'smooth'})}
function renderAllCategories(){let q=$('#categorySearch').value.toLowerCase(),sort=$('#categorySort').value;let list=categories.filter(c=>c.name.toLowerCase().includes(q)||c.group.toLowerCase().includes(q));if(sort==='az')list.sort((a,b)=>a.name.localeCompare(b.name,'pl'));else if(sort==='new')list=[...list].reverse();else list.sort((a,b)=>b.plays-a.plays);$('#categoryCount').textContent=`${list.length} kategorii`;renderCategories('#allCategories',list)}
function startQuiz(category,kind='Trening'){currentCategory=category;quizKind=kind;currentQuestions=setFor(category).map((q,i)=>({text:q[0],choices:q[1],answer:q[2],base:i})).sort(()=>Math.random()-.5).slice(0,10);state.quizIndex=0;state.correctNow=0;selected=null;$('#quizMode').textContent=kind.toUpperCase();navigate('quiz');showQuestion()}
function showQuestion(){clearInterval(timerId);selected=null;seconds=20;let q=currentQuestions[state.quizIndex];$('#quizCategory').textContent=`${currentCategory.icon} ${currentCategory.name}`;$('#questionCount').textContent=`${state.quizIndex+1} / 10`;$('#questionText').textContent=q.text;$('#progressBar').style.width=`${state.quizIndex*10}%`;$('#timer').textContent=seconds;$('#answerFeedback').textContent='Wybierz jedną odpowiedź';$('#nextQuestion').disabled=true;$('#nextQuestion').textContent=state.quizIndex===9?'Zobacz wynik':'Następne →';$('#answers').innerHTML=q.choices.map((a,i)=>`<button class="answer" data-answer="${i}"><span class="badge-soft" style="margin-right:9px">${String.fromCharCode(65+i)}</span>${escapeHtml(a)}</button>`).join('');timerId=setInterval(()=>{seconds--;$('#timer').textContent=seconds;if(seconds<=0){clearInterval(timerId);if(selected===null){selected=-1;markAnswer()}}},1000)}
function markAnswer(){let q=currentQuestions[state.quizIndex];$$('.answer').forEach((el,i)=>{el.disabled=true;if(i===q.answer)el.classList.add('correct');if(i===selected&&i!==q.answer)el.classList.add('wrong')});if(selected===q.answer){state.correctNow++;$('#answerFeedback').textContent='Poprawna odpowiedź! +100 pkt';$('#answerFeedback').style.color='var(--lime)'}else{$('#answerFeedback').textContent=selected===-1?'Czas minął!':'Nie tym razem — dobra odpowiedź jest zaznaczona.';$('#answerFeedback').style.color='var(--pink)'}$('#nextQuestion').disabled=false}
function finishQuiz(){clearInterval(timerId);let score=state.correctNow,earned=score*100+(score===10?200:0);state.points+=earned;state.played++;state.correct+=score;state.level=Math.floor(state.points/650)+1;let result=`${score} / 10`;state.history.unshift([currentCategory.name,quizKind,result,'Teraz']);state.history=state.history.slice(0,12);save();refreshHome();showModal(`<div class="close-row"><div><div style="font-size:45px">${score>=7?'🏆':'✨'}</div><h2>${score>=7?'Świetny wynik!':'Dobra robota!'}</h2><p class="sub">Ukończono: ${currentCategory.name}</p></div><button class="icon-btn" data-action="close-modal">×</button></div><div style="background:#111521;border-radius:17px;padding:20px;text-align:center;margin:15px 0"><div style="font:700 40px 'Space Grotesk';color:var(--lime)">${score}<span class="sub"> / 10</span></div><div class="sub">+${earned} punktów wiedzy</div></div><button class="btn btn-primary" style="width:100%" data-action="again">Zagraj ponownie →</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="close-modal">Wróć do startu</button>`)}
function showModal(html){$('#modalContent').innerHTML=html;$('#modal').classList.add('show')}
function closeModal(){$('#modal').classList.remove('show');$('#modalContent').innerHTML=''}
function editProfile(){showModal(`<div class="close-row"><div><h2>Edytuj profil</h2><p class="sub">Zmień swoje dane i ustaw hasło.</p></div><button class="icon-btn" data-action="close-modal">×</button></div><div class="field"><label>Nick</label><input id="editName" value="${escapeHtml(state.name)}" maxlength="20"></div><div class="field"><label>Ustaw hasło (opcjonalnie)</label><input id="editPassword" type="password" placeholder="Minimum 8 znaków"></div><p class="sub" style="font-size:10px">Hasło demo jest przechowywane lokalnie. W prawdziwej aplikacji wymagany jest bezpieczny serwer.</p><button class="btn btn-primary" style="width:100%" data-action="save-profile">Zapisz zmiany</button>`)}
function beginMatch(opponent='SuperQuiz AI'){let btn=$('#matchButton');if(btn){btn.disabled=true;btn.textContent='⏳ Szukamy przeciwnika...'}setTimeout(()=>{if(btn){btn.disabled=false;btn.textContent='⚔ Znajdź przeciwnika'}showModal(`<div class="close-row"><div><div style="font-size:38px">⚔️</div><h2>Rywal znaleziony!</h2><p class="sub">${escapeHtml(opponent)} · Poziom 5</p></div><button class="icon-btn" data-action="close-modal">×</button></div><div style="display:flex;justify-content:center;align-items:center;gap:25px;padding:22px;background:#111521;border-radius:17px;margin:17px 0"><div style="text-align:center"><div class="avatar" style="margin:auto">${escapeHtml(state.name[0]||'?')}</div><p class="sub">Ty</p></div><b style="color:var(--pink)">VS</b><div style="text-align:center"><div class="avatar" style="margin:auto;background:linear-gradient(130deg,#7ce6dd,#a98bff)">${escapeHtml(opponent[0].toUpperCase())}</div><p class="sub">${escapeHtml(opponent)}</p></div></div><p class="sub" style="text-align:center;font-size:11px">Demo: pojedynki działają lokalnie, bez synchronizacji z innym telefonem.</p><button class="btn btn-primary" style="width:100%" data-action="start-duel">Rozpocznij pojedynek →</button>`)},1500)}
function switchAdminTab(tab){
  if(!isAdmin()){toast('Brak uprawnień administratora.');return;}
  $$('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  $$('.admin-pane').forEach(p=>{p.style.display=p.id==='admin-'+tab?'block':'none'});
}
function renderAuthUI(){
  const admin=isAdmin();
  const navBtn=$('#adminNavBtn');if(navBtn)navBtn.hidden=!admin;
  const loginTrigger=$('#adminLoginTrigger');if(loginTrigger)loginTrigger.hidden=admin;
  const logoutBtn=$('#profileLogoutBtn');if(logoutBtn)logoutBtn.hidden=!admin;
  const badge=$('#adminRoleBadge');if(badge)badge.hidden=!admin;
  const sessionName=$('#adminSessionName');if(sessionName)sessionName.textContent=admin?sessionUser.nick:'—';
}
function renderAdmin(){
  if(!isAdmin())return;
  renderAuthUI();
  renderStats();
  switchAdminTab($$('[data-tab].active')[0]?.dataset.tab||'config');
}
function findAccount(nick){
  const input=String(nick||'').trim().toLowerCase();
  const key=Object.keys(ADMIN_ACCOUNTS).find(k=>k.toLowerCase()===input);
  return key?{nick:key,...ADMIN_ACCOUNTS[key]}:null;
}
function openAdminLogin(){
  if(isAdmin()){navigate('admin');return;}
  showModal(`<div class="close-row"><div><div style="font-size:34px">⚙️</div><h2>Logowanie administratora</h2><p class="sub">Panel jest dostępny wyłącznie dla kont z rangą administratora.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div id="adminLogin"><div class="field"><label for="adminNick">Nick administratora</label><input id="adminNick" autocomplete="username" placeholder="Nick"></div><div class="field"><label for="adminPass">Hasło</label><input id="adminPass" type="password" autocomplete="current-password" placeholder="Hasło"></div><button class="btn btn-primary" style="width:100%" data-action="admin-login">Zaloguj się →</button><p class="sub" style="font-size:10px;margin:12px 0 0">Dostęp demonstracyjny: Kuba / 123456. Wersja lokalna — w produkcji wymagany jest backend i bezpieczne role.</p></div>`);
  setTimeout(()=>$('#adminNick')?.focus(),0);
}
function loginAdmin(){
  const account=findAccount($('#adminNick')?.value);
  const password=$('#adminPass')?.value||'';
  if(!account||account.password!==password){toast('Nieprawidłowy nick lub hasło.');return;}
  if(account.role!=='admin'){toast('To konto nie ma rangi administratora.');return;}
  setSession({nick:account.nick,role:account.role});
  closeModal();
  renderAdmin();
  navigate('admin');
  toast('Zalogowano jako administrator.');
}
function setSession(user){
  sessionUser=user;
  if(user)localStorage.setItem('quizora-session',JSON.stringify(user));
  else localStorage.removeItem('quizora-session');
  renderAuthUI();
}
function logoutAdmin(){
  setSession(null);
  closeModal();
  navigate('home');
  toast('Wylogowano administratora.');
}
async function copyInvite(){
  try{
    if(navigator.clipboard?.writeText){await navigator.clipboard.writeText('QZ-7K2P');}
    else{throw new Error('clipboard unavailable');}
    toast('Kod zaproszenia skopiowany!');
    closeModal();
  }catch{
    toast('Nie udało się skopiować kodu. Skopiuj go ręcznie: QZ-7K2P');
  }
}
function handleAdminLoginEnter(e){
  if(e.key==='Enter'&&(e.target.id==='adminNick'||e.target.id==='adminPass')){e.preventDefault();loginAdmin();}
}
function handleRatingKey(e){
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-rating]')){e.preventDefault();rateProfile(Number(e.target.dataset.rating));}
}
document.addEventListener('keydown',e=>{
  handleAdminLoginEnter(e);
  handleRatingKey(e);
  if(e.key==='Escape')closeModal();
});
document.addEventListener('click',e=>{
  if(e.target===$('#modal')){closeModal();return;}
  const tab=e.target.closest('[data-tab]');
  if(tab){switchAdminTab(tab.dataset.tab);return;}
  const nav=e.target.closest('[data-view]');
  if(nav){navigate(nav.dataset.view);return;}
  const cat=e.target.closest('[data-category]');
  if(cat){startQuiz(categories[Number(cat.dataset.category)]);return;}
  const ans=e.target.closest('[data-answer]');
  if(ans&&selected===null){clearInterval(timerId);selected=Number(ans.dataset.answer);markAnswer();return;}
  const rating=e.target.closest('[data-rating]');
  if(rating){rateProfile(Number(rating.dataset.rating));return;}
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(!action)return;
  switch(action){
    case'quick-play':startQuiz(categories[0]);break;
    case'daily':startQuiz(categories[99],'Quiz dnia');break;
    case'leave-quiz':clearInterval(timerId);navigate('home');break;
    case'edit-profile':editProfile();break;
    case'open-admin-login':openAdminLogin();break;
    case'admin-login':loginAdmin();break;
    case'admin-logout':logoutAdmin();break;
    case'post-comment':{
      if(!state.allowComments){toast('Komentarze są wyłączone.');break;}
      const text=$('#newComment').value.trim();
      if(!text){toast('Wpisz treść komentarza.');break;}
      state.comments.unshift({name:state.name,text});
      $('#newComment').value='';
      save();renderComments();toast('Komentarz dodany!');
      break;
    }
    case'save-config':toast('Konfiguracja zapisana (demo).');break;
    case'matchmaking':beginMatch();break;
    case'challenge':beginMatch('SuperQuiz AI');break;
    case'invite':showModal(`<div class="close-row"><div><h2>Zaproś znajomego</h2><p class="sub">Udostępnij kod pojedynku.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="card" style="text-align:center;font:700 30px 'Space Grotesk';letter-spacing:5px;margin:18px 0;color:var(--lime)">QZ-7K2P</div><button class="btn btn-primary" style="width:100%" data-action="copy-invite">⧉ Kopiuj kod</button>`);break;
    case'copy-invite':copyInvite();break;
    case'close-modal':closeModal();break;
    case'again':closeModal();startQuiz(currentCategory,quizKind);break;
    case'start-duel':closeModal();startQuiz(categories[0],'Pojedynek 1v1');break;
    case'save-profile':{
      const name=$('#editName').value.trim();
      if(!name){toast('Nick nie może być pusty.');break;}
      const pass=$('#editPassword').value;
      if(pass&&pass.length<8){toast('Hasło powinno mieć min. 8 znaków.');break;}
      state.name=name;
      state.username=name.toLowerCase().replace(/\s+/g,'_');
      save();refreshHome();closeModal();toast('Profil zaktualizowany!');
      break;
    }
    case'google-login':toast('Logowanie Google wymaga backendu — to wersja demo.');break;
    case'user-action':toast('Zarządzanie użytkownikiem (demo).');break;
    case'moderate':toast('Zgłoszenie otwarte do weryfikacji.');break;
    case'category-edit':toast('Kategoria gotowa do edycji (demo).');break;
    case'add-question':
      if(!isAdmin()){toast('Brak uprawnień administratora.');break;}
      showModal(`<div class="close-row"><div><h2>Dodaj pytanie</h2><p class="sub">Uzupełnij treść i odpowiedzi.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="field"><label for="newQuestion">Treść pytania</label><textarea id="newQuestion" placeholder="Wpisz pytanie..."></textarea></div><div class="field"><label for="newQuestionCategory">Kategoria</label><select id="newQuestionCategory">${categories.slice(0,30).map(c=>`<option>${c.name}</option>`).join('')}</select></div><button class="btn btn-primary" style="width:100%" data-action="save-question">Zapisz pytanie</button>`);
      break;
    case'save-question':
      if(!isAdmin()){toast('Brak uprawnień administratora.');break;}
      if(!$('#newQuestion')?.value.trim()){toast('Wpisz treść pytania.');break;}
      toast('Pytanie dodane do kolejki (demo).');closeModal();break;
  }
});
$('#nextQuestion').addEventListener('click',()=>{if(state.quizIndex===9)finishQuiz();else{state.quizIndex++;showQuestion()}});
$('#categorySearch')?.addEventListener('input',renderAllCategories);
$('#categorySort')?.addEventListener('change',renderAllCategories);
$('#allowRatings')?.addEventListener('change',e=>{state.allowRatings=e.target.checked;save();renderComments();toast(state.allowRatings?'Oceny profilu włączone.':'Oceny profilu wyłączone.')});
$('#allowComments')?.addEventListener('change',e=>{state.allowComments=e.target.checked;save();renderComments();toast(state.allowComments?'Komentarze włączone.':'Komentarze wyłączone.')});
$('#notifBtn')?.addEventListener('click',()=>toast('Brak nowych powiadomień.'));
refreshHome();
renderAuthUI();
save();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
