
const categoryGroups=[['🌍','Geografia',['Państwa i stolice','Cuda natury','Europa','Azja','Ameryka','Afryka','Oceany i morza','Stolice świata','Flagi świata','Podróże']],['🔬','Nauka',['Astronomia','Fizyka','Chemia','Biologia','Anatomia człowieka','Matematyka','Ekologia','Technologia','Wynalazki','Nauka dla dzieci']],['📜','Historia',['Starożytność','Średniowiecze','Historia Polski','XX wiek','Władcy i królowie','Wojny i bitwy','Mitologie świata','Archeologia','Historia Europy','Wielkie odkrycia']],['🎬','Kultura',['Kino','Seriale','Muzyka','Literatura','Sztuka','Teatr','Gwiazdy i celebryci','Animacja','Komiksy','Kultura polska']],['🏅','Sport',['Piłka nożna','Koszykówka','Tenis','Igrzyska olimpijskie','Formuła 1','Siatkówka','Sporty zimowe','Sporty walki','Lekkoatletyka','Sport w Polsce']],['🍓','Lifestyle',['Kuchnia świata','Jedzenie','Zdrowie','Moda','Zwierzęta','Rośliny','Dom i ogród','Języki obce','Motoryzacja','Zawody']],['🧩','Rozrywka',['Gry wideo','Gry planszowe','Zagadki logiczne','Bajki i baśnie','Pokemon','Harry Potter','Władca Pierścieni','Anime i manga','Internet','Memoriał popkultury']],['🪐','Przyroda',['Ssaki','Ptaki','Owady','Gady i płazy','Dinozaury','Kosmos','Pogoda i klimat','Lasy','Rzeki i jeziora','Morza i oceany']],['💻','Cyfrowy świat',['Komputery','Programowanie','Media społecznościowe','Cyberbezpieczeństwo','Sztuczna inteligencja','Telefony','Internet i sieć','Elektronika','Robotyka','Startupy']],['💰','Wiedza ogólna',['Polska','Świat','Rekordy świata','Ważne daty','Symbole','Słynne osoby','Język polski','Rekordy natury','Codzienna wiedza','Quiz mix']],['🧭','Miejsca',['Polskie miasta','Zamki','Zabytki świata','Parki narodowe','Wyspy','Góry świata','Wulkany','Mosty i tunele','Muzea','Cuda architektury']],['🎨','Hobby',['Fotografia','Rysunek','Rękodzieło','Książki','Podróże koleją','Kemping','Wędkarstwo','Taniec','Instrumenty','Kolekcjonerstwo']],['🧩','Łamigłówki i umysł',['Zagadki liczbowe','Spostrzegawczość','Pamięć i skojarzenia','Szyfry i kody','Rebusy i gry słowne','Test IQ','Szybkie liczenie','Ciekawostki mózgu']],['🌐','Świat i współczesność',['Wydarzenia roku','Internet i memy','Znane marki','Wynalazki XXI wieku','Klimat i Ziemia','Kosmos i podróże','Sportowe gwiazdy','Polska współczesna']]];
const palette=['#a98bff','#7ce6dd','#ffc36d','#ff8bb3','#a7d96c','#86a8ff','#e58bff','#70c8ff'];
const categories=categoryGroups.flatMap((g,gi)=>g[2].map((name,i)=>({name,icon:g[0],group:g[1],tint:palette[(gi+i)%8],id:gi*10+i,plays:Math.max(180,980-(gi*53+i*29)%750),count:500})));
function loadCustomCategories(){try{const a=JSON.parse(localStorage.getItem('quizora-custom-categories')||'[]');return Array.isArray(a)?a.filter(c=>c&&c.name&&c.group):[]}catch{return[]}}
let disabledCatIds=new Set(readStorage('quizora-disabled-categories',[]));
loadCustomCategories().forEach(c=>{const nid=categories.reduce((m,x)=>Math.max(m,x.id),-1)+1;categories.push({name:String(c.name),icon:String(c.icon||'🎲'),group:String(c.group),tint:c.tint||palette[nid%palette.length],id:(Number.isInteger(c.id)&&!categories.some(x=>x.id===c.id))?c.id:nid,plays:120,count:500,custom:true})});
const catOverrides=readStorage('quizora-cat-overrides',{});
categories.forEach(c=>{const o=catOverrides[c.id];if(o){if(o.name)c.name=String(o.name);if(o.icon)c.icon=String(o.icon)}});
function saveCatOverrides(){localStorage.setItem('quizora-cat-overrides',JSON.stringify(catOverrides))}
function saveCustomCategories(){localStorage.setItem('quizora-custom-categories',JSON.stringify(categories.filter(c=>c.custom).map(c=>({name:c.name,icon:c.icon,group:c.group,tint:c.tint,id:c.id}))))}
function saveDisabledCats(){localStorage.setItem('quizora-disabled-categories',JSON.stringify([...disabledCatIds]))}
function isCatActive(c){return !disabledCatIds.has(c.id)}
function activeCategories(){return categories.filter(isCatActive)}
const questionSets={
'Wiedza ogólna':[['Jaka jest stolica Australii?',['Sydney','Canberra','Melbourne','Perth'],1],['Która planeta jest największa?',['Saturn','Mars','Jowisz','Neptun'],2],['Ile boków ma sześciokąt?',['5','6','7','8'],1],['Który ocean jest największy?',['Atlantycki','Indyjski','Arktyczny','Spokojny'],3],['W którym roku Polska weszła do UE?',['1999','2001','2004','2007'],2],['Jaki gaz rośliny pobierają?',['Tlen','Azot','Dwutlenek węgla','Wodór'],2],['Jaką walutę ma Japonia?',['Won','Jen','Juan','Rupia'],1],['Ile kontynentów wyróżnia się najczęściej?',['5','6','7','8'],2],['Jaki jest najtwardszy minerał?',['Kwarc','Diament','Topaz','Szafir'],1],['Ile minut trwa połowa meczu piłki nożnej?',['40','45','50','60'],1],['Co jest stolicą Hiszpanii?',['Barcelona','Sewilla','Madryt','Walencja'],2],['Jaki instrument ma klawisze i pedały?',['Harfa','Fortepian','Obój','Wiolonczela'],1]],
'Geografia':[['Jaka jest stolica Kanady?',['Toronto','Ottawa','Vancouver','Montreal'],1],['Która rzeka przepływa przez Egipt?',['Amazonka','Nil','Dunaj','Ganges'],1],['Gdzie leży pustynia Atakama?',['Afryka','Azja','Ameryka Płd.','Australia'],2],['Jakie jest najwyższe pasmo górskie?',['Alpy','Andy','Himalaje','Kaukaz'],2],['Które państwo ma kształt buta?',['Grecja','Włochy','Portugalia','Chorwacja'],1],['Jaka jest stolica Norwegii?',['Bergen','Oslo','Trondheim','Stavanger'],1],['Które morze leży między Europą i Afryką?',['Bałtyckie','Czarne','Śródziemne','Północne'],2],['Największy kraj świata?',['Kanada','Chiny','Rosja','USA'],2],['Na jakim kontynencie leży Peru?',['Azja','Afryka','Ameryka Płd.','Europa'],2],['Jaka jest stolica Włoch?',['Mediolan','Rzym','Neapol','Turyn'],1]],
'Nauka':[['Jaki pierwiastek ma symbol O?',['Złoto','Tlen','Osm','Wodór'],1],['Ile kości ma dorosły człowiek?',['106','206','306','406'],1],['Jak nazywa się centrum atomu?',['Elektron','Proton','Jądro','Orbita'],2],['Która planeta ma wyraźne pierścienie?',['Wenus','Saturn','Merkury','Mars'],1],['Jednostka natężenia prądu?',['Wolt','Wat','Amper','Om'],2],['Podstawowa jednostka życia?',['Atom','Komórka','Tkanka','Organ'],1],['Pierwiastek kwadratowy z 81?',['7','8','9','10'],2],['Który narząd pompuje krew?',['Płuca','Wątroba','Serce','Nerki'],2],['Przejście ciała stałego w ciecz?',['Parowanie','Topnienie','Sublimacja','Kondensacja'],1],['Najwięcej w atmosferze Ziemi jest?',['Tlenu','Azotu','Argonu','CO₂'],1]],
'Historia':[['Kiedy zakończyła się II wojna światowa w Europie?',['1943','1944','1945','1946'],2],['Pierwszy król Polski?',['Mieszko I','Bolesław Chrobry','Kazimierz Wielki','Jagiełło'],1],['Gdzie powstały igrzyska olimpijskie?',['Włochy','Grecja','Egipt','Turcja'],1],['W którym roku uchwalono Konstytucję 3 maja?',['1772','1791','1795','1815'],1],['Kto zbudował piramidy w Gizie?',['Rzymianie','Majowie','Egipcjanie','Persowie'],2],['Jak nazywał się statek Kolumba?',['Santa Maria','Victoria','Endeavour','Mayflower'],0],['Kiedy upadł mur berliński?',['1985','1987','1989','1991'],2],['Pierwsza kobieta z Noblem?',['Ada Lovelace','Maria Skłodowska-Curie','Rosalind Franklin','Jane Addams'],1],['Stolica starożytnego Cesarstwa Rzymskiego?',['Ateny','Rzym','Sparta','Kartagina'],1],['Kto napisał „O obrotach sfer niebieskich”?',['Kopernik','Galileusz','Newton','Kepler'],0]],
'Kino':[['Kto wyreżyserował „Titanica” z 1997 r.?',['Spielberg','James Cameron','Ridley Scott','Peter Jackson'],1],['Czarodziej z blizną w kształcie błyskawicy?',['Ron','Harry','Neville','Draco'],1],['Które studio stworzyło „Toy Story”?',['DreamWorks','Pixar','Ghibli','Aardman'],1],['Nagroda amerykańskiej akademii filmowej?',['Grammy','Emmy','Oscar','Tony'],2],['Kto wcielił się w Jacka Sparrowa?',['Orlando Bloom','Johnny Depp','Hugh Jackman','Brad Pitt'],1],['Miasto, w którym rozgrywa się „Ratatuj”?',['Londyn','Paryż','Rzym','Madryt'],1],['Film o planecie Pandora?',['Diuna','Avatar','Interstellar','Grawitacja'],1],['Zielony ogr z popularnej animacji?',['Fiona','Shrek','Osioł','Farquaad'],1],['Kto zagrał Iron Mana w MCU?',['Chris Evans','Robert Downey Jr.','Chris Hemsworth','Mark Ruffalo'],1],['Szkoła magii Harry’ego Pottera?',['Beauxbatons','Hogwart','Durmstrang','Ilvermorny'],1]],
'Piłka nożna':[['Ilu zawodników jednej drużyny gra na boisku?',['9','10','11','12'],2],['Co ile lat odbywają się piłkarskie MŚ?',['2','3','4','5'],2],['Turniej klubowy UEFA?',['NBA','Liga Mistrzów','Wimbledon','Super Bowl'],1],['Ile punktów za ligowe zwycięstwo?',['1','2','3','4'],2],['Pole przed bramką to?',['Koło środkowe','Pole karne','Linia boczna','Ławka'],1],['Ile trwa połowa meczu?',['35','40','45','50'],2],['Kto zdobył MŚ w 2022 r.?',['Francja','Argentyna','Brazylia','Chorwacja'],1],['Czerwona kartka oznacza?',['Rzut wolny','Ostrzeżenie','Wykluczenie','Rzut rożny'],2],['Bramkarz po angielsku?',['Forward','Keeper','Goalkeeper','Referee'],2],['Skąd pochodzi FC Barcelona?',['Włochy','Hiszpania','Portugalia','Francja'],1]]};
const fallbackSets={'Kultura':questionSets.Kino,'Lifestyle':questionSets['Wiedza ogólna'],'Przyroda':questionSets.Nauka,'Cyfrowy świat':questionSets.Nauka,'Miejsca':questionSets.Geografia,'Hobby':questionSets.Kino,'Rozrywka':questionSets.Kino};

/* ===== Losowy silnik pytań: odrębna pula dla każdej kategorii ===== */
function shuffleArr(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function randInt(min,max){return Math.floor(Math.random()*(max-min+1))+min}
function randOf(a){return a[Math.floor(Math.random()*a.length)]}
const FALLBACK_DISTRACTORS=['Europa','Azja','Afryka','Ameryka','Oceania','Polska','Warszawa','Niemcy','Francja','Japonia'];
function makeQ(text,correct,distractors){
  const c=String(correct);
  let ds=[...new Set((Array.isArray(distractors)?distractors:[]).map(String).filter(x=>x&&x!==c))];
  ds=shuffleArr(ds).slice(0,3);
  let guard=0;
  while(ds.length<3&&guard++<50){const x=randOf(FALLBACK_DISTRACTORS);if(x!==c&&!ds.includes(x))ds.push(x)}
  const choices=shuffleArr([c,...ds]);
  return {text:String(text),choices,answer:choices.indexOf(c),id:String(text)+'||'+c};
}
function pairsPool(pairs,fwdText,revText){
  const out=[];
  pairs.forEach(p=>{
    const L=String(p[0]),R=String(p[1]);
    out.push(makeQ(fwdText(p),R,pairs.filter(x=>String(x[1])!==R).map(x=>x[1])));
    if(revText)out.push(makeQ(revText(p),L,pairs.filter(x=>String(x[0])!==L).map(x=>x[0])));
  });
  return out;
}
function attrPool(items,getCorrect,poolValues,textFn){
  return items.map(it=>{const c=getCorrect(it);return makeQ(textFn(it),c,poolValues.filter(v=>String(v)!==String(c)))});
}
function qaPool(pairs,extraPool){
  const pool=extraPool&&extraPool.length?extraPool:pairs.map(p=>p[1]);
  return pairs.map(p=>makeQ(p[0],p[1],pool.filter(x=>String(x)!==String(p[1]))));
}
function handPool(list){return list.map(q=>Array.isArray(q[1])&&typeof q[2]==='number'?makeQ(q[0],q[1][q[2]],q[1].filter((x,i)=>i!==q[2])):makeQ(q[0],q[1],q[2]||[]))}
function numQ(text,correct,offsets){
  const ds=new Set();const offs=shuffleArr([...(offsets||[1,2,5,10])]);
  for(const o of offs){if(ds.size>=3)break;const v=Math.random()<.5?correct+o:correct-o;if(v>=0&&v!==correct)ds.add(v)}
  let g=0;while(ds.size<3&&g++<20){const v=correct+randInt(1,30);if(v!==correct)ds.add(v)}
  return makeQ(text,String(correct),[...ds].map(String));
}
function dedupePool(pool){
  const m=new Map();
  pool.forEach(q=>{if(q&&q.text&&!m.has(q.id))m.set(q.id,q)});
  return [...m.values()];
}

/* --- Dane geograficzne --- */
const CONTINENTS=['Europa','Azja','Ameryka Północna','Ameryka Południowa','Afryka','Oceania'];
const COUNTRIES=[
['Polska','Warszawa','Europa'],['Niemcy','Berlin','Europa'],['Francja','Paryż','Europa'],['Włochy','Rzym','Europa'],['Hiszpania','Madryt','Europa'],['Portugalia','Lizbona','Europa'],['Wielka Brytania','Londyn','Europa'],['Irlandia','Dublin','Europa'],['Holandia','Amsterdam','Europa'],['Belgia','Bruksela','Europa'],['Szwajcaria','Berno','Europa'],['Austria','Wiedeń','Europa'],['Czechy','Praga','Europa'],['Słowacja','Bratysława','Europa'],['Węgry','Budapeszt','Europa'],['Grecja','Ateny','Europa'],['Norwegia','Oslo','Europa'],['Szwecja','Sztokholm','Europa'],['Finlandia','Helsinki','Europa'],['Dania','Kopenhaga','Europa'],['Islandia','Reykjavík','Europa'],['Chorwacja','Zagrzeb','Europa'],['Rumunia','Bukareszt','Europa'],['Bułgaria','Sofia','Europa'],['Ukraina','Kijów','Europa'],['Litwa','Wilno','Europa'],['Łotwa','Ryga','Europa'],['Estonia','Tallinn','Europa'],
['Japonia','Tokio','Azja'],['Chiny','Pekin','Azja'],['Indie','Nowe Delhi','Azja'],['Tajlandia','Bangkok','Azja'],['Wietnam','Hanoi','Azja'],['Korea Południowa','Seul','Azja'],['Indonezja','Dżakarta','Azja'],['Mongolia','Ułan Bator','Azja'],['Nepal','Katmandu','Azja'],['Turcja','Ankara','Azja'],['Iran','Teheran','Azja'],['Irak','Bagdad','Azja'],['Arabia Saudyjska','Rijad','Azja'],
['Egipt','Kair','Afryka'],['Maroko','Rabat','Afryka'],['Algieria','Algier','Afryka'],['Nigeria','Abudża','Afryka'],['Kenia','Nairobi','Afryka'],['Etiopia','Addis Abeba','Afryka'],['Południowa Afryka','Pretoria','Afryka'],['Tanzania','Dodoma','Afryka'],['Ghana','Akra','Afryka'],
['Stany Zjednoczone','Waszyngton','Ameryka Północna'],['Kanada','Ottawa','Ameryka Północna'],['Meksyk','Meksyk','Ameryka Północna'],
['Brazylia','Brasília','Ameryka Południowa'],['Argentyna','Buenos Aires','Ameryka Południowa'],['Chile','Santiago','Ameryka Południowa'],['Peru','Lima','Ameryka Południowa'],['Kolumbia','Bogota','Ameryka Południowa'],['Wenezuela','Caracas','Ameryka Południowa'],
['Australia','Canberra','Oceania'],['Nowa Zelandia','Wellington','Oceania'],['Fidżi','Suva','Oceania'],
['Albania','Tirana','Europa'],['Andora','Andorra la Vella','Europa'],['Białoruś','Mińsk','Europa'],['Bośnia i Hercegowina','Sarajewo','Europa'],['Luksemburg','Luksemburg','Europa'],['Macedonia Północna','Skopje','Europa'],['Malta','Valletta','Europa'],['Mołdawia','Kiszyniów','Europa'],['Czarnogóra','Podgorica','Europa'],
['Azerbejdżan','Baku','Azja'],['Bangladesz','Dhaka','Azja'],['Bhutan','Thimphu','Azja'],['Filipiny','Manila','Azja'],['Jordania','Amman','Azja'],['Kazachstan','Astana','Azja'],['Kirgistan','Biszkek','Azja'],['Kuwejt','Kuwejt','Azja'],['Liban','Bejrut','Azja'],['Mjanma','Naypyidaw','Azja'],['Oman','Maskat','Azja'],['Pakistan','Islamabad','Azja'],['Syria','Damaszek','Azja'],['Uzbekistan','Taszkent','Azja'],['Zjednoczone Emiraty Arabskie','Abu Zabi','Azja'],['Katar','Doha','Azja'],['Bahrajn','Manama','Azja'],['Jemen','Sana','Azja'],
['Angola','Luanda','Afryka'],['Botswana','Gaborone','Afryka'],['Czad','Ndżamena','Afryka'],['Kamerun','Jaunde','Afryka'],['Libia','Trypolis','Afryka'],['Madagaskar','Antananarywa','Afryka'],['Mali','Bamako','Afryka'],['Mozambik','Maputo','Afryka'],['Namibia','Windhuk','Afryka'],['Niger','Niamey','Afryka'],['Rwanda','Kigali','Afryka'],['Senegal','Dakar','Afryka'],['Sudan','Chartum','Afryka'],['Tunezja','Tunis','Afryka'],['Uganda','Kampala','Afryka'],['Zambia','Lusaka','Afryka'],['Zimbabwe','Harare','Afryka'],['Mauretania','Nawakszott','Afryka'],
['Dominikana','Santo Domingo','Ameryka Północna'],['Gwatemala','Gwatemala','Ameryka Północna'],['Honduras','Tegucigalpa','Ameryka Północna'],['Jamajka','Kingston','Ameryka Północna'],['Kostaryka','San José','Ameryka Północna'],['Kuba','Hawana','Ameryka Północna'],['Nikaragua','Managua','Ameryka Północna'],['Panama','Panama','Ameryka Północna'],['Salwador','San Salwador','Ameryka Północna'],
['Ekwador','Quito','Ameryka Południowa'],['Gujana','Georgetown','Ameryka Południowa'],['Paragwaj','Asunción','Ameryka Południowa'],['Surinam','Paramaribo','Ameryka Południowa'],['Urugwaj','Montevideo','Ameryka Południowa'],
['Papua-Nowa Gwinea','Port Moresby','Oceania'],['Samoa','Apia','Oceania'],['Tonga','Nukualofa','Oceania'],['Vanuatu','Port Vila','Oceania'],['Wyspy Salomona','Honiara','Oceania']
];
const LANDMARKS=[['Wieża Eiffla','Paryż'],['Koloseum','Rzym'],['Big Ben','Londyn'],['Akropol','Ateny'],['Taj Mahal','Agra'],['Wielki Mur Chiński','Chiny'],['Statua Wolności','Nowy Jork'],['Opera w Sydney','Sydney'],['Brama Brandenburska','Berlin'],['Sagrada Família','Barcelona'],['Piramidy w Gizie','Egipt'],['Zamek Neuschwanstein','Niemcy'],['Brama Główna w Krakowie','Kraków'],['Zamek Królewski na Wawelu','Kraków'],['Pałac Kultury i Nauki','Warszawa'],['Most św. Anny?','Warszawa'],['Bazylika św. Piotra','Watykan'],['Sagrada Familia','Barcelona']].filter((v,i,a)=>a.findIndex(x=>x[0]===v[0])===i).map(x=>x[0]==='Brama Główna w Krakowie'?['Wawel w Krakowie','Kraków']:x).filter(x=>!x[0].includes('Most św.'));
const LANDMARK_COUNTRY=[['Wieża Eiffla','Francja'],['Koloseum','Włochy'],['Big Ben','Wielka Brytania'],['Akropol','Grecja'],['Taj Mahal','Indie'],['Wielki Mur Chiński','Chiny'],['Statua Wolności','Stany Zjednoczone'],['Opera w Sydney','Australia'],['Brama Brandenburska','Niemcy'],['Sagrada Família','Hiszpania'],['Piramidy w Gizie','Egipt'],['Zamek Neuschwanstein','Niemcy'],['Wawel','Polska'],['Bazylika św. Piotra','Watykan']];
function countryPool(list){
  return [
    ...pairsPool(list.map(c=>[c[0],c[1]]),p=>`Jaka jest stolica kraju: ${p[0]}?`,p=>`${p[1]} jest stolicą którego państwa?`),
    ...attrPool(list,c=>c[2],CONTINENTS,c=>`Na którym kontynencie leży ${c[0]}?`),
    ...attrPool(list,c=>c[2],CONTINENTS,c=>`Stolica ${c[1]} znajduje się na którym kontynencie?`)
  ];
}
function oceansPool(){
  const pairs=[['Ocean Spokojny','największy ocean na Ziemi'],['Ocean Arktyczny','najmniejszy i najzimniejszy ocean'],['Ocean Atlantycki','ocean między Ameryką a Europą i Afryką'],['Ocean Indyjski','ocean między Afryką, Azją a Australią'],['Morze Śródziemne','morze między Europą a Afryką'],['Morze Bałtyckie','morze, nad którym leży Polska'],['Morze Czarne','morze na południe od Ukrainy'],['Morze Czerwone','morze między Afryką a Półwyspem Arabskim'],['Morze Północne','morze między Wielką Brytanią a Danią i Norwegią'],['Morze Południowochińskie','morze przy południowych Chinach i Wietnamie']];
  return [
    ...pairsPool(pairs,p=>`Który opis pasuje do nazwy: ${p[0]}?`,p=>`O którym akwenie mowa: ${p[1]}?`),
    ...qaPool([['Który ocean jest największy na świecie?','Spokojny'],['Który ocean jest najmniejszy?','Arktyczny'],['Nad którym morzem leży Polska?','Bałtyckim'],['Które morze łączy Europę z Afryką?','Śródziemne'],['Ocean Atlantycki oddziela Amerykę od czego?','Europy i Afryki']],['Spokojny','Arktyczny','Bałtyckie','Śródziemne','Atlantycki'])
  ];
}
function wondersPool(){
  const pairs=[['Wielki Kanion','Stany Zjednoczone'],['Wodospad Niagara','granica USA i Kanady'],['Sahara','pustynia w Afryce Północnej'],['Mount Everest','najwyższy szczyt Ziemi'],['Wielka Rafa Koralowa','Australia'],['Jezioro Bajkał','najgłębsze jezioro słodkowodne w Rosji'],['Wodospad Salto Ángel','najwyższy wodospad świata w Wenezueli'],['Gejzer','gorące źródło wyrzucające wodę i parę'],['Wulkany Kamczatki','Rosja'],['Pustynia Atakama','Chile']];
  return pairsPool(pairs,p=>`Gdzie znajduje się: ${p[0]}?`,p=>`Co pasuje do opisu: ${p[1]}?`);
}
function flagsPool(){
  const pairs=[['Polska','biały i czerwony pas poziomy'],['Niemcy','czarny, czerwony i złoty pas poziomy'],['Francja','pionowe pasy: niebieski, biały, czerwony'],['Włochy','pionowe pasy: zielony, biały, czerwony'],['Japonia','białe tło z czerwonym kołem'],['Kanada','biało-czerwona z liściem klonu'],['Grecja','niebiesko-białe pasy i krzyż'],['Szwecja','żółty krzyż na niebieskim tle'],['Holandia','poziome pasy: czerwony, biały, niebieski'],['Hiszpania','czerwono-żółta z herbem'],['Brazylia','zielona z żółtym rombem i niebieską kulą'],['Stany Zjednoczone','gwiazdy i poziome pasy']];
  return pairsPool(pairs,p=>`Jak wygląda flaga państwa: ${p[0]}?`,p=>`Które państwo ma flagę: ${p[1]}?`);
}
function travelPool(){
  return [
    ...pairsPool(LANDMARK_COUNTRY,p=>`W którym kraju znajduje się: ${p[0]}?`,p=>`Który zabytek kojarzy się z krajem: ${p[1]}?`),
    ...countryPool(COUNTRIES)
  ];
}

/* --- Nauka --- */
const ELEMENTS=[['Wodór','H',1],['Hel','He',2],['Węgiel','C',6],['Azot','N',7],['Tlen','O',8],['Fluor','F',9],['Neon','Ne',10],['Sód','Na',11],['Magnez','Mg',12],['Aluminium','Al',13],['Krzem','Si',14],['Fosfor','P',15],['Siarka','S',16],['Chlor','Cl',17],['Potas','K',19],['Wapń','Ca',20],['Żelazo','Fe',26],['Nikiel','Ni',28],['Miedź','Cu',29],['Cynk','Zn',30],['Srebro','Ag',47],['Złoto','Au',79],['Rtęć','Hg',80],['Ołów','Pb',82],['Lit','Li',3],['Beryl','Be',4],['Bor','B',5],['Skand','Sc',21],['Tytan','Ti',22],['Chrom','Cr',24],['Mangan','Mn',25],['Kobalt','Co',27],['Gal','Ga',31],['German','Ge',32],['Arsen','As',33],['Selen','Se',34],['Brom','Br',35],['Krypton','Kr',36],['Rubid','Rb',37],['Stront','Sr',38],['Molibden','Mo',42],['Pallad','Pd',46],['Kadm','Cd',48],['Cyna','Sn',50],['Jod','I',53],['Cez','Cs',55],['Wolfram','W',74],['Platyna','Pt',78]];
const PLANETS=[['Merkury','1','najbliższa Słońcu'],['Wenus','2','najgorętsza planeta'],['Ziemia','3','jedyna znana z życiem'],['Mars','4','Czerwona Planeta'],['Jowisz','5','największa planeta'],['Saturn','6','słynna z pierścieni'],['Uran','7','wiruje jakby „na boku”'],['Neptun','8','najdalsza od Słońca']];
function elementsPool(){
  return [
    ...pairsPool(ELEMENTS.map(e=>[e[0],e[1]]),p=>`Jaki symbol chemiczny ma pierwiastek: ${p[0]}?`,p=>`Który pierwiastek ma symbol: ${p[1]}?`),
    ...ELEMENTS.map(e=>numQ(`Która liczba atomowa odpowiada pierwiastkowi ${e[0]} (${e[1]})?`,e[2],[1,2,5,10]))
  ];
}
function planetsPool(){
  return [
    ...pairsPool(PLANETS.map(p=>[p[0],p[2]]),p=>`Która planeta jest określana jako: ${p[1]}?`,p=>`${p[0]} to:`),
    ...PLANETS.map(p=>numQ(`Która planeta od Słońca to ${p[0]}? Podaj jej numer kolejności.`,Number(p[1]),[1,2,3])),
    ...qaPool([['Jak nazywa się galaktyka, w której jest Układ Słoneczny?','Droga Mleczna'],['Jakim typem gwiazdy jest Słońce?','żółtym karłem'],['Co krąży wokół Ziemi?','Księżyc'],['Ile trwa rok na Ziemi?','około 365 dni'],['Która planeta ma wyraźne pierścienie?','Saturn']],['Droga Mleczna','żółtym karłem','Księżyc','około 365 dni','Saturn','Mars','Wenus'])
  ];
}
function unitsPool(){
  const pairs=[['natężenia prądu','amper'],['napięcia elektrycznego','wolt'],['mocy','wat'],['oporu elektrycznego','om'],['częstotliwości','herc'],['ciśnienia','paskal'],['energii','dżul'],['siły','niuton'],['ładunku elektrycznego','kulomb'],['temperatury w układzie SI','kelwin']];
  return pairsPool(pairs,p=>`Jaką jednostką mierzy się: ${p[0]}?`,p=>`Która wielkość ma jednostkę: ${p[1]}?`);
}
function bodyPool(){
  const pairs=[['Serce','pompuje krew po organizmie'],['Płuca','wymieniają tlen i dwutlenek węgla'],['Wątroba','oczyszcza krew z toksyn'],['Mózg','steruje myśleniem i ruchem'],['Skóra','największy narząd człowieka'],['Żołądek','trawi pokarm kwasami'],['Nerki','filtrują krew i wytwarzają mocz'],['Kość udowa','największa kość człowieka'],['Strzemiączko','najmniejsza kość człowieka'],['Śledziona','pomaga układowi odpornościowemu']];
  return [
    ...pairsPool(pairs,p=>`Co robi w organizmie: ${p[0]}?`,p=>`Który narząd: ${p[1]}?`),
    ...qaPool([['Ile kości ma dorosły człowiek?','206'],['Ile mięśni ma w przybliżeniu ciało człowieka?','około 600'],['Który narząd pompuje krew?','serce'],['Gdzie zachodzi wymiana gazowa?','w płucach']],['206','około 600','serce','w płucach','106','306','mózg'])
  ];
}
function mathPool(easy){
  const out=[];const R=(a,b)=>randInt(a,b);
  const genOne=()=>{
    const t=R(0,9);
    if(t===0){const a=easy?R(2,30):R(12,180),b=easy?R(2,25):R(11,140);return numQ(`Ile to ${a} + ${b}?`,a+b,[1,2,10,20])}
    if(t===1){const a=easy?R(10,50):R(40,300),b=R(2,a-1);return numQ(`Ile to ${a} − ${b}?`,a-b,[1,2,10,20])}
    if(t===2){const a=easy?R(2,9):R(3,19),b=easy?R(2,9):R(3,19);return numQ(`Ile to ${a} × ${b}?`,a*b,[2,5,10,20])}
    if(t===3){const b=R(2,easy?9:15),q=R(2,easy?9:15);return numQ(`Ile to ${b*q} ÷ ${b}?`,q,[1,2,5])}
    if(t===4){const a=easy?R(2,12):R(4,25);return numQ(`Ile wynosi ${a}²?`,a*a,[5,10,20,50])}
    if(t===5){const a=R(3,easy?12:20);return numQ(`Pierwiastek kwadratowy z ${a*a} to:`,a,[1,2,3])}
    if(t===6){const base=randOf([50,100,200,400,1000]),p=randOf([10,20,25,50,75]);return numQ(`Ile to ${p}% z liczby ${base}?`,base*p/100,[5,10,25,50])}
    if(t===7){const a=R(3,30),b=R(3,30);return numQ(`Obwód prostokąta o bokach ${a} i ${b} wynosi:`,2*(a+b),[2,5,10,20])}
    if(t===8){const a=R(3,25),b=R(3,25);return numQ(`Pole prostokąta o bokach ${a} i ${b} wynosi:`,a*b,[5,10,20,50])}
    const start=R(2,50),step=R(2,12);return numQ(`Jaka jest następna liczba ciągu: ${start}, ${start+step}, ${start+2*step}, ${start+3*step}, …?`,start+4*step,[step,2,5,10]);
  };
  for(let i=0;i<(easy?200:340);i++)out.push(genOne());
  return out;
}
function simpleSciencePool(){
  return [...mathPool(true),...planetsPool(),...qaPool([['Która planeta jest najbliżej Słońca?','Merkury'],['Ile księżyców ma Ziemia?','1'],['Który narząd pompuje krew?','Serce'],['Jakiego koloru jest Słońce widziane z Ziemi?','żółto-białego']],['Merkury','1','Serce','Mars','Wenus'])];
}
function ecologyPool(){
  const pairs=[['Recykling','ponowne wykorzystanie materiałów'],['Energia odnawialna','energia ze słońca, wiatru lub wody'],['Dwutlenek węgla','gaz cieplarniany z paliw kopalnych'],['Bioróżnorodność','różnorodność życia na Ziemi'],['Ochrona środowiska','działania chroniące przyrodę'],['Segregacja odpadów','dzielenie śmieci według materiału'],['Efekt cieplarniany','ocieplanie planety przez gazy'],['Gatunek inwazyjny','gatunek obcy szkodzący przyrodzie']];
  return pairsPool(pairs,p=>`Co oznacza pojęcie: ${p[0]}?`,p=>`Które pojęcie oznacza: ${p[1]}?`);
}
const INVENTIONS=[['żarówka elektryczna','Thomas Edison'],['telefon','Alexander Graham Bell'],['samolot','bracia Wright'],['druk mobilny','Johannes Gutenberg'],['World Wide Web','Tim Berners-Lee'],['radio','Guglielmo Marconi'],['silnik parowy','James Watt'],['kompas','pochodzi ze starożytnych Chin'],['papier','wynaleziono w starożytnych Chinach'],['koło','pochodzi z Mezopotamii']];
function inventionsPool(){
  return pairsPool(INVENTIONS,p=>`Kto jest kojarzony z wynalazkiem: ${p[0]}?`,p=>`Który wynalazek kojarzy się z postacią: ${p[1]}?`);
}
function techDevicesPool(){
  const pairs=[['Komputer','przetwarza dane i wykonuje programy'],['Drukarka','przenosi treść z pliku na papier'],['Monitor','wyświetla obraz'],['Klawiatura','wprowadza tekst i polecenia'],['Mysz komputerowa','steruje wskaźnikiem na ekranie'],['Skaner','zamienia papier na obraz cyfrowy'],['Router','rozprowadza internet w sieci domowej'],['Smartfon','telefon z systemem operacyjnym i aplikacjami']];
  return [
    ...pairsPool(pairs,p=>`Do czego służy: ${p[0]}?`,p=>`Które urządzenie: ${p[1]}?`),
    ...inventionsPool()
  ];
}

/* --- Historia --- */
const EVENTS=[
['chrzest Polski','966','Historia Polski'],['koronacja Bolesława Chrobrego','1025','Historia Polski'],['bitwa pod Grunwaldem','1410','Historia Polski'],['unia lubelska','1569','Historia Polski'],['Konstytucja 3 maja','1791','Historia Polski'],['odzyskanie niepodległości przez Polskę','1918','XX wiek'],['wybuch II wojny światowej','1939','XX wiek'],['powstanie warszawskie','1944','XX wiek'],['obrady Okrągłego Stołu w Polsce','1989','Historia Polski'],['wejście Polski do Unii Europejskiej','2004','Historia Polski'],
['upadek Cesarstwa Rzymskiego Zachodniego','476','Starożytność'],['podbój Anglii przez Normanów','1066','Średniowiecze'],['Kolumb dociera do Ameryki','1492','Wielkie odkrycia'],['Rewolucja francuska','1789','Historia Europy'],['początek I wojny światowej','1914','XX wiek'],['koniec II wojny światowej w Europie','1945','XX wiek'],['lądowanie człowieka na Księżycu','1969','XX wiek'],['upadek muru berlińskiego','1989','XX wiek'],['budowa piramid w Gizie','około 2560 p.n.e.','Starożytność'],['powstanie państwa rzymskiego (tradycyjna data)','753 p.n.e.','Starożytność'],
['bitwa pod Wiedniem','1683','Historia Polski'],['powstanie kościuszkowskie','1794','Historia Polski'],['bitwa pod Waterloo','1815','Historia Europy'],['zjednoczenie Niemiec','1871','Historia Europy'],['traktat wersalski','1919','XX wiek'],['cud nad Wisłą','1920','Historia Polski'],['atak na Pearl Harbor','1941','XX wiek'],['lądowanie w Normandii','1944','XX wiek'],['pierwszy lot człowieka w kosmos','1961','XX wiek'],['stan wojenny w Polsce','1981','Historia Polski'],['przystąpienie Polski do NATO','1999','Historia Polski']
];
function eventsPool(list){
  const nums=list.filter(e=>/^\d+$/.test(e[1]));
  const out=nums.map(e=>numQ(`W którym roku miało miejsce wydarzenie: ${e[0]}?`,Number(e[1]),[5,10,25,50,100]));
  nums.forEach(e=>out.push(makeQ(`Co wydarzyło się w roku ${e[1]}?`,e[0],nums.filter(x=>x!==e&&x[1]!==e[1]).map(x=>x[0]))));
  const ancient=list.filter(e=>!/^\d+$/.test(e[1]));
  ancient.forEach(e=>out.push(makeQ(`Kiedy miało miejsce: ${e[0]}?`,e[1],ancient.filter(x=>x!==e&&x[1]!==e[1]).map(x=>x[1]))));
  return out;
}
function kingsPool(){
  const pairs=[['Bolesław Chrobry','pierwszy koronowany król Polski'],['Mieszko I','książę, który przyjął chrzest w 966 r.'],['Kazimierz Wielki','król, po którym mówiono, że zastał Polskę drewnianą'],['Zygmunt Stary','król Polski w czasach renesansu'],['Mikołaj Kopernik – nie król','astronom, nie władca Polski'],['Jadwiga Andegaweńska','królowa Polski koronowana w 1384 r.'],['Władysław Jagiełło','król Polski, zwycięzca spod Grunwaldu'],['Stanisław August Poniatowski','ostatni król Polski']].filter(p=>!p[0].includes('nie król')&&!p[0].includes('astronom'));
  return pairsPool(pairs,p=>`Kim była postać: ${p[0]}?`,p=>`O kogo chodzi: ${p[1]}?`);
}
function mythsPool(){
  const pairs=[['Zeus','władca nieba i piorunów'],['Hera','żona Zeusa, opiekunka małżeństwa'],['Posejdon','bóg mórz'],['Hades','bóg podziemia'],['Atena','bogini mądrości i wojny obronnej'],['Apollo','bóg słońca i proroctw'],['Artemida','bogini łowów'],['Ares','bóg wojny'],['Afrodyta','bogini miłości'],['Hermes','posłaniec bogów']];
  return pairsPool(pairs,p=>`Czym zajmuje się ${p[0]} w mitologii greckiej?`,p=>`Który bóg: ${p[1]}?`);
}
function archaeologyPool(){
  const pairs=[['Piramidy w Gizie','Egipt'],['Machu Picchu','Peru'],['Pompeje','Włochy'],['Stonehenge','Anglia'],['Koloseum','Rzym'],['Troja','starożytne miasto w Turcji'],['Kopalnia soli w Wieliczce','Polska']];
  return [
    ...pairsPool(pairs,p=>`Gdzie znajduje się zabytek: ${p[0]}?`,p=>`Który zabytek kojarzy się z miejscem: ${p[1]}?`),
    ...qaPool([['Czym zajmuje się archeologia?','odkopywaniem i badaniem dawnych pozostałości'],['Który kraj słynie z wykopalisk w Pompejach?','Włochy'],['Najsłynniejsze piramidy znajdują się w:','Egipt'],['Mt?','']].filter(x=>x[1]),['Egipt','Włochy','Peru','Anglia','archeologia'])
  ];
}
function discoveriesPool(){
  const pairs=[['Krzysztof Kolumb','dociera do Ameryki w 1492 r.'],['Vasco da Gama','opływa Przylądek Dobrej Nadziei do Indii'],['Ferdynand Magellan','jego wyprawa opływa kulę ziemską'],['James Cook','bada Pacyfik i dociera do Australii'],['Neil Armstrong','pierwszy człowiek na Księżycu']];
  return pairsPool(pairs,p=>`Czego dokonał: ${p[0]}?`,p=>`Kto dokonał: ${p[1]}?`);
}
function logicPool(){
  const out=[];const R=randInt;
  for(let i=0;i<240;i++){
    const t=i%4;
    if(t===0){const a=R(2,80),d=R(2,15);out.push(numQ(`Jaka jest następna liczba ciągu: ${a}, ${a+d}, ${a+2*d}, ${a+3*d}?`,a+4*d,[d,2*d,3,7]))}
    else if(t===1){const parzysta=Math.random()<.5;const nums=new Set();while(nums.size<4){nums.add(R(2,99))}const arr=[...nums];const correct=arr.find(n=>(n%2===0)===parzysta)??(parzysta?arr[0]+1:arr[0]+2);arr[0]=correct;while(arr.some(n=>(n%2===0)!==parzysta&&n!==correct)){/* keep simple */break}const opts=[correct];while(opts.length<4){const v=R(2,99);if((v%2===0)!==parzysta&&!opts.includes(v))opts.push(v)}out.push(makeQ(parzysta?'Która liczba jest parzysta?':'Która liczba jest nieparzysta?',String(correct),opts.map(String)))}
    else if(t===2){const classes=Object.values(ANIMAL_CLASSES);const good=randOf(classes);const badPool=classes.filter(c=>c!==good).flat();const items=[...sampleN(animalListOf(good),3),randOf(badPool)];out.push(makeQ('Który element nie pasuje do pozostałych?',items[3],items.slice(0,3)))}
    else{const d=R(3,15);const start=R(2,20);const seq=[start,start+d,start+2*d,start+3*d];out.push(numQ(`Liczby rosną o tę samą wartość. Ile wynosi kolejny wyraz po: ${seq.join(', ')}?`,start+4*d,[d,2,5,10]))}
  }
  return out;
}
function sampleN(arr,n){return shuffleArr(arr).slice(0,n)}
function animalListOf(cls){return ANIMAL_CLASSES[cls]||[]}

/* --- Zwierzęta (używane też w przyrodzie i biologii) --- */
const ANIMAL_CLASSES={
'ssak':['pies','kot','słoń','wieloryb','nietoperz','koń','krowa','jeż','delfin','małpa','zebra','żyrafa','niedźwiedź','lis','wilk','królik','mysz','kangur','zając','sarna','dzik','wydra','ryś','bóbr','koala','panda wielka','wiewiórka','jeleń'],
'ptak':['orzeł','sowa','bocian','pingwin','struś','koliber','kaczka','gołąb','papuga','pelikan','flaming','puszczyk','paw','kukułka','czapla','łabędź','sroka','wrona','skowronek','gil'],
'owad':['mrówka','pszczoła','motyl','biedronka','komar','konik polny','mucha','chrząszcz','świerszcz','osa','modliszka','termit','cykada','pluskwa'],
'gad':['wąż','jaszczurka','krokodyl','żółw','gekon','kameleon','waran','boa','anakonda','legwan'],
'płaz':['żaba','ropucha','traszka','salamandra','rzekotka'],
'ryba':['rekin','szczupak','karp','łosoś','pstrąg','tuńczyk','węgorz','leszcz','okoń','sandacz','dorsz','sola','mintaj'],
'pajęczak':['pająk','skorpion','kleszcz','kosarz','topik']
};
function allAnimals(){return Object.entries(ANIMAL_CLASSES).flatMap(([cls,list])=>list.map(a=>[a,cls]))}
function animalClassPool(classes){
  const wanted=classes&&classes.length?classes:Object.keys(ANIMAL_CLASSES);
  const items=allAnimals().filter(x=>wanted.includes(x[1]));
  const classPool=wanted.length>1?wanted:[...new Set(items.map(x=>x[1]))].concat(Object.keys(ANIMAL_CLASSES).filter(c=>!wanted.includes(c)));
  const out=attrPool(items,x=>x[1],classPool,x=>`Do jakiej klasy zwierząt należy: ${x[0]}?`);
  const others=allAnimals().filter(x=>!items.includes(x));
  items.forEach(x=>{
    const distractors=sampleN(others.length?others:items.filter(y=>y!==x),3).map(y=>y[0]);
    out.push(makeQ(`Które z poniższych zwierząt należy do klasy: ${x[1]}?`,x[0],distractors));
  });
  return out;
}
function animalsFeaturePool(){
  return qaPool([
    ['Który ssak potrafi latać?','nietoperz'],['Który ptak nie lata i żyje na Antarktydzie?','pingwin'],['Które zwierzę jest największym ssakiem?','płetwal błękitny'],['Który owad produkuje miód?','pszczoła'],['Który gad jest najbardziej znanym drapieżnym gadem wodnym?','krokodyl'],['Który płaz zaczyna życie jako kijanka?','żaba'],['Która ryba jest drapieżnikiem w polskich jeziorach?','szczupak'],['Dlaczego pająk nie jest owadem?','ma osiem nóg']
  ],['nietoperz','pingwin','płetwal błękitny','pszczoła','krokodyl','żaba','szczupak','ma osiem nóg','ma sześć nóg']);
}

/* --- Kultura --- */
const BOOKS=[['Pan Tadeusz','Adam Mickiewicz'],['Lalka','Bolesław Prus'],['Dziady','Adam Mickiewicz'],['Potop','Henryk Sienkiewicz'],['Ferdydurke','Witold Gombrowicz'],['Harry Potter','J.K. Rowling'],['Władca Pierścieni','J.R.R. Tolkien'],['Hobbit','J.R.R. Tolkien'],['Romeo i Julia','William Shakespeare'],['Mały Książę','Antoine de Saint-Exupéry'],['Zbrodnia i kara','Fiodor Dostojewski'],['Wojna i pokój','Lew Tołstoj'],['Mistrz i Małgorzata','Michaił Bułhakow'],['Rok 1984','George Orwell'],['W pustyni i w puszczy','Henryk Sienkiewicz'],['Krzyżacy','Henryk Sienkiewicz'],['Ogniem i mieczem','Henryk Sienkiewicz'],['Granica','Zofia Nałkowska'],['Sklepy cynamonowe','Bruno Schulz'],['Proces','Franz Kafka'],['Sto lat samotności','Gabriel García Márquez'],['Małe kobietki','Louisa May Alcott'],['Przygody Tomka Sawyera','Mark Twain'],['Odyseja','Homer'],['Iliada','Homer'],['Boska komedia','Dante Alighieri'],['Ostatnie życzenie','Andrzej Sapkowski']];
const FILMS=[['Titanic','James Cameron'],['Avatar','James Cameron'],['Toy Story','Pixar'],['Shrek','DreamWorks'],['Interstellar','Christopher Nolan'],['Incepcja','Christopher Nolan'],['Forrest Gump','Robert Zemeckis'],['Król Lew','disneyowska animacja'],['Ratatuj','Pixar'],['Diuna','Denis Villeneuve'],['Pulp Fiction','Quentin Tarantino'],['Skazani na Shawshank','Frank Darabont'],['Ojciec chrzestny','Francis Ford Coppola'],['Gladiator','Ridley Scott'],['Matrix','Wachowscy'],['Gwiezdne wojny','George Lucas'],['Park Jurajski','Steven Spielberg'],['Lista Schindlera','Steven Spielberg']];
const FILM_ACTORS=[['Titanic','Leonardo DiCaprio'],['Piraci z Karaibów','Johnny Depp'],['Iron Man','Robert Downey Jr.'],['Harry Potter','Daniel Radcliffe'],['Władca Pierścieni','Elijah Wood']];
const COMPOSERS=[['Symfonia nr 9','Ludwig van Beethoven'],['Mała nocna muzyka','Wolfgang Amadeus Mozart'],['Dla Elizy','Ludwig van Beethoven'],['Cztery pory roku','Antonio Vivaldi'],['Nokturny','Fryderyk Chopin'],['Polonezy','Fryderyk Chopin'],['Wariacje Goldbergowskie','Jan Sebastian Bach'],['Requiem','Wolfgang Amadeus Mozart'],['Koncert fortepianowy nr 21','Wolfgang Amadeus Mozart'],['Jezioro łabędzie','Piotr Czajkowski'],['Dziadek do orzechów','Piotr Czajkowski'],['Bolero','Maurice Ravel']];
const ARTWORKS=[['Mona Lisa','Leonardo da Vinci'],['Dama z łasiczką','Leonardo da Vinci'],['Gwiaździsta noc','Vincent van Gogh'],['Słoneczniki','Vincent van Gogh'],['Bitwa pod Grunwaldem','Jan Matejko'],['Stańczyk','Jan Matejko'],['Krzyk','Edvard Munch'],['Guernica','Pablo Picasso'],['Narodziny Wenus','Sandro Botticelli'],['Sąd Ostateczny','Michał Anioł'],['Pieta','Michał Anioł'],['Dziewczyna z perłą','Johannes Vermeer'],['Lekcja anatomii','Rembrandt']];
function booksPool(){return pairsPool(BOOKS,p=>`Kto napisał utwór: „${p[0]}\"?`,p=>`Który utwór napisał ${p[1]}?`)}
function filmsPool(){
  return [
    ...pairsPool(FILMS,p=>`Kto odpowiada za film: „${p[0]}\"?`,p=>`Który tytuł kojarzy się z: ${p[1]}?`),
    ...pairsPool(FILM_ACTORS,p=>`Kto grał główną rolę w filmie: „${p[0]}\"?`,p=>`W którym filmie zagrał: ${p[1]}?`),
    ...handPool(questionSets.Kino)
  ];
}
function musicPool(){
  const instr=[['skrzypce','strunowy smyczkowy'],['fortepian','klawiszowy'],['trąbka','dęty blaszany'],['flet','dęty drewniany'],['perkusja','instrument perkusyjny'],['gitara','strunowy szarpany']];
  return [
    ...pairsPool(COMPOSERS,p=>`Kto skomponował: ${p[0]}?`,p=>`Który utwór skomponował ${p[1]}?`),
    ...pairsPool(instr,p=>`Jakiego typu instrumentem jest ${p[0]}?`,p=>`Który instrument jest: ${p[1]}?`)
  ];
}
function artPool(){return pairsPool(ARTWORKS,p=>`Kto namalował: „${p[0]}\"?`,p=>`Który obraz namalował ${p[1]}?`)}
function theatrePool(){
  const pairs=[['Scenografia','oprawa wizualna przedstawienia'],['Kurtyna','zasłona oddzielająca scenę od widowni'],['Sufler','podpowiada aktorom tekst'],['Reżyser','prowadzi prace nad przedstawieniem'],['Dramaturg','zajmuje się tekstem sztuki'],['Widownia','miejsce dla publiczności'],['Premiera','pierwszy publiczny spektakl'],['Musical','spektakl łączący muzykę, taniec i dialogi']];
  return pairsPool(pairs,p=>`Co to jest: ${p[0]}?`,p=>`Które pojęcie oznacza: ${p[1]}?`);
}
function animationPool(){
  const pairs=[['Shrek','zielony ogr'],['Król Lew','Simba'],['Toy Story','zabawki ożywają'],['Kraina lodu','Elsa i Anna'],['Minionki','służą Gru'],['Smerfy','niebieskie skrzaty'],['Muminki','mieszkają w dolinie'],['Bolek i Lolek','polscy bohaterowie animacji']];
  return [
    ...pairsPool(pairs,p=>`Który bohater kojarzy się z opisem: ${p[1]}?`,p=>`Jak opisać: ${p[0]}?`),
    ...filmsPool()
  ];
}
function comicsPool(){
  const pairs=[['Superman','DC'],['Batman','DC'],['Spider-Man','Marvel'],['Iron Man','Marvel'],['Asterix','francuska seria komiksowa'],['Kaczor Donald','Walt Disney'],['Lucky Luke','kowboj z komiksów'],['Thorgal','bohater komiksu fantasy']];
  return pairsPool(pairs,p=>`Z jakim uniwersum/wydawcą kojarzy się: ${p[0]}?`,p=>`Który bohater należy do: ${p[1]}?`);
}
function polishCulturePool(){
  return [
    ...pairsPool(BOOKS.filter(b=>['Pan Tadeusz','Lalka','Dziady','Potop','Ferdydurke','W pustyni i w puszczy'].includes(b[0])),p=>`Kto napisał polski utwór: „${p[0]}\"?`,p=>`Który polski utwór napisał ${p[1]}?`),
    ...pairsPool(COMPOSERS.filter(c=>c[1]==='Fryderyk Chopin'),p=>`Kto skomponował polski utwór: ${p[0]}?`,p=>`Który polski kompozytor napisał utwór: ${p[0]}?`),
    ...qaPool([['W którym mieście znajduje się Wawel?','w Krakowie'],['Która rzeka płynie przez Kraków?','Wisła'],['Który polski kompozytor napisał polonezy?','Fryderyk Chopin'],['Która pisarka?','']].filter(x=>x[1]),['w Krakowie','Wisła','Fryderyk Chopin','Warszawa','Odra'])
  ];
}
function seriesPool(){
  return [
    ...qaPool([
      ['Który serial opowiada o szkole magii?','Harry Potter'],['Który serial animowany ma Pip?','Świnka Peppa'],['Która produkcja ma bohaterów z domu Gryfindorów?','Harry Potter'],['Serial „Przyjaciele\" rozgrywa się głównie w:','Nowym Jorku'],['Który serial ma tytuł od imienia bohaterki i jej psa?','Masha i Niedźwiedź']
    ].filter(x=>x[0].includes('Harry')||x[0].includes('Przyjaciele')||x[0].includes('Peppa')),['Harry Potter','Nowym Jorku','Świnka Peppa','Londynie']),
    ...filmsPool()
  ];
}
function celebritiesPool(){
  return [
    ...pairsPool(FILM_ACTORS,p=>`Kto zagrał w filmie: „${p[0]}\"?`,p=>`W którym filmie wystąpił: ${p[1]}?`),
    ...qaPool([['Kto napisał „Romeo i Julię\"?','William Shakespeare'],['Kto namalował „Mona Lisę\"?','Leonardo da Vinci'],['Kto skomponował „Dla Elizy\"?','Ludwig van Beethoven'],['Która pisarka stworzyła Harry’ego Pottera?','J.K. Rowling']],['William Shakespeare','Leonardo da Vinci','Ludwig van Beethoven','J.K. Rowling','Adam Mickiewicz'])
  ];
}

/* --- Sport --- */
const SPORT_QA={
'Piłka nożna':[['Ilu zawodników jednej drużyny gra na boisku w meczu piłki nożnej?','11'],['Ile trwa połowa meczu piłkarskiego?','45 minut'],['Co ile lat odbywają się mistrzostwa świata w piłce nożnej?','co 4 lata'],['Jak nazywa się pole przed bramką?','pole karne'],['Co oznacza czerwona kartka dla zawodnika?','wykluczenie z meczu'],['Ile punktów dostaje drużyna za zwycięstwo w lidze?','3 punkty'],['Kto łapie piłkę rękami w polu karnym?','bramkarz'],['Skąd pochodzi klub FC Barcelona?','z Hiszpanii'],['Która drużyna zdobyła mundial w 2022 r.?','Argentyna'],['Jak nazywa się turniej klubowy UEFA?','Liga Mistrzów']],
'Koszykówka':[['Ilu zawodników jednej drużyny gra na boisku w koszykówce?','5'],['Na jakiej wysokości jest obręcz kosza?','około 3,05 m'],['Ile punktów wart jest rzut zza linii 3 punktów?','3 punkty'],['Ile kwart trwa mecz NBA?','4 kwarty'],['Jak nazywa się największa liga koszykarska w USA?','NBA'],['Co to jest blok w koszykówce?','zablokowanie rzutu przeciwnika'],['Jak nazywany jest szybki atak po przechwycie?','kontratak'],['Z czego wykonana jest nawierzchnia boiska NBA?','z drewna (parkiet)'],['Który turniej reprezentacyjny grają Europejczycy?','EuroBasket'],['Ile sekund ma drużyna na oddanie rzutu w NBA?','24 sekundy']],
'Tenis':[['Na jakiej nawierzchni gra się na Wimbledonie?','trawiastej'],['Jak nazywa się wynik 40:40 w tenisie?','równowaga (deuce)'],['Ile punktów to „gem\"?','wygrana przy przewadze dwóch punktów po 40'],['Czym odbijają piłkę tenisiści?','rakietą'],['Ile setów trwa męski mecz wielkoszlemowy?','do 5 setów'],['Który turniej jest rozgrywany na mączce?','Roland Garros'],['Jak nazywa się mocne pierwsze podanie?','serwis'],['Co oznacza „break point\"?','szansa na przełamanie serwisu'],['Ile linii serwisowych... nie ma',''],['Ile zawodników gra w deblu po jednej stronie?','2']],
'Igrzyska olimpijskie':[['Co ile lat odbywają się letnie igrzyska?','co 4 lata'],['Ile kółek ma symbol olimpijski?','5'],['Skąd tradycyjnie wyrusza znicz olimpijski?','z Olimpii w Grecji'],['Który kolor nie występuje w kołach olimpijskich?','czerwony jest – scen?'],['Która dyscyplina jest najkrótszym sprintem olimpijskim?','bieg na 100 m'],['Kto może uczestniczyć w igrzyskach?','sportowcy z całego świata'],['Jak nazywa się wioska, w której mieszkają sportowcy?','wioska olimpijska'],['Który gest oznacza złoty medal?','pierwsze miejsce']],
'Formuła 1':[['Ile kół ma bolid F1?','4'],['Kto prowadzi bolid podczas wyścigu?','kierowca'],['Jak nazywa się miejsce startu wyścigu?','pole startowe'],['Który trofeum...',''],['Ile punktów zdobywa zwycięzca Grand Prix?','25 punktów'],['Co oznacza czerwona flaga?','przerwanie wyścigu'],['Jak nazywa się zjazd do boksów w celu zmiany opon?','pit stop'],['Który kraj słynie z toru Monza?','Włochy']],
'Siatkówka':[['Ilu zawodników jednej drużyny gra w siatkówkę?','6'],['Ile setów trzeba wygrać, aby wygrać mecz?','3 sety'],['Do ilu punktów gra się set w siatkówce halowej?','do 25 punktów'],['Jak nazywa się odbicie piłki nad siatką kończące akcję?','atak'],['Który zawodnik broni w polu?','libero'],['Co oznacza as serwisowy?','punkt z zagrywki bez dotknięcia piłki przez przeciwnika'],['Ile razy drużyna może odbić piłkę przed atakiem?','3 razy'],['Przez co nie wolno przełożyć piłki w siatkówce?','przez siatkę bez ataku']],
'Sporty zimowe':[['W jakiej dyscyplinie łączy się bieg narciarski ze strzelaniem?','biathlon'],['Czym zjeżdża się na torze lodowym w skeletonie?','sankami'],['Który sport to rzucanie kamieni po lodzie do celu?','curling'],['Na czym skacze skoczek narciarski?','na nartach'],['Która konkurencja to jazda figurowa na lodzie?','łyżwiarstwo figurowe'],['Ile trasa maratońska...',''],['W którym sporcie używa się kijów i krążka?','hokej na lodzie'],['Który sprzęt chroni głowę snowboardzisty?','kask']],
'Sporty walki':[['Z którego kraju pochodzi judo?','z Japonii'],['Skąd pochodzi taekwondo?','z Korei'],['W jakiej walce używa się rękawic bokserskich?','w boksie'],['Jak nazywa się walka zapaśnicza?','zapasy'],['Który sport walki wywodzi się z Brazylii i ma parter?','brazylijskie jiu-jitsu'],['Co oznacza „knockout\"?','nokaut'],['W której walce kopie się głównie nogami?','w taekwondo'],['Jaką nazwę ma strój do karate?','kimono (gi)']],
'Lekkoatletyka':[['Ile metrów ma bieg sprinterski na stadionie?','100 m'],['Jaką długość ma w przybliżeniu maraton?','42 km'],['Ile konkurencji ma dziesięciobój?','10'],['W której konkurencji skacze się wzwyż przez poprzeczkę?','w skoku wzwyż'],['Czym rzuca się w rzucie młotem?','młotem'],['Który bieg jest najdłuższy na stadionie olimpijskim?','bieg na 10 000 m'],['Co oznacza „falstart\"?','zbyt wczesny start'],['Jak nazywa się bieg z przeszkodami wodnymi?','bieg z przeszkodami (steeplechase)']],
'Sport w Polsce':[['W jakim sporcie gra Iga Świątek?','w tenisie'],['W jakim sporcie gra Robert Lewandowski?','w piłce nożnej'],['Z jakiej dyscypliny słynie Kamil Stoch?','ze skoków narciarskich'],['W jakim sporcie startował Robert Kubica?','w Formule 1'],['W jakiej dyscyplinie olimpijskiej wygrywała Justyna Kowalczyk?','w biegach narciarskich'],['W jakim sporcie grają Polacy w turnieju siatkarskim?','w siatkówce'],['Która dyscyplina ma w Polsce ligę Ekstraklasy?','piłka nożna'],['W jakim sporcie gra Hubert Hurkacz?','w tenisie']]
};
function sportPool(name){
  const qa=(SPORT_QA[name]||[]).filter(x=>x[1]&&!x[0].includes('...')&&!x[1].includes('scen'));
  const answers=qa.map(x=>x[1]);
  return qaPool(qa,answers.concat(['brak danych','złoty medal','5','6','25 punktów','Włochy','Niemcy','Francja'].filter(x=>!answers.includes(x))));
}
function olympicsPool(){return sportPool('Igrzyska olimpijskie')}
function polishSportPool(){
  const pairs=[['Iga Świątek','tenis'],['Robert Lewandowski','piłka nożna'],['Kamil Stoch','skoki narciarskie'],['Robert Kubica','Formuła 1'],['Justyna Kowalczyk','biegi narciarskie'],['Hubert Hurkacz','tenis']];
  return [...pairsPool(pairs,p=>`W jakim sporcie występuje ${p[0]}?`,p=>`Który polski sportowiec uprawia: ${p[1]}?`),...sportPool('Sport w Polsce')];
}

/* --- Lifestyle --- */
const DISHES=[['pizza','Włochy'],['sushi','Japonia'],['tacos','Meksyk'],['pierogi','Polska'],['curry','Indie'],['paella','Hiszpania'],['fondue','Szwajcaria'],['gulasz','Węgry'],['kimchi','Korea'],['hummus','Bliski Wschód'],['borszcz','Ukraina'],['souvlaki','Grecja']];
function foodPool(){
  const terms=[['Smażenie','przygotowanie potrawy na gorącym tłuszczu'],['Gotowanie','przygotowanie w gorącej wodzie'],['Pieczenie','przygotowanie w piekarniku'],['Blanszowanie','krótkie gotowanie warzyw'],['Marynowanie','moczenie w przyprawach i płynie'],['Duszenie','gotowanie w małej ilości płynu']];
  return [
    ...pairsPool(DISHES,p=>`Z którego kraju pochodzi potrawa: ${p[0]}?`,p=>`Która potrawa kojarzy się z krajem: ${p[1]}?`),
    ...pairsPool(terms,p=>`Co oznacza: ${p[0]}?`,p=>`Która technika oznacza: ${p[1]}?`)
  ];
}
function healthPool(){
  const pairs=[['Witamina C','wspiera odporność i występuje w cytrusach'],['Witamina D','powstaje w skórze pod wpływem słońca'],['Żelazo','pomaga transportować tlen we krwi'],['Wapń','buduje kości i zęby'],['Białko','buduje mięśnie'],['Błonnik','wspiera trawienie'],['Omega-3','korzystne tłuszcze z ryb'],['Cynk','wspiera odporność']];
  return [
    ...pairsPool(pairs,p=>`Za co odpowiada: ${p[0]}?`,p=>`Który składnik: ${p[1]}?`),
    ...bodyPool()
  ];
}
function fashionPool(){
  const pairs=[['Dżins','mocna tkanina bawełniana na spodnie'],['Jedwab','naturalna, gładka tkanina'],['Wełna','ciepły materiał z sierści zwierząt'],['Kaszmir','miękki materiał z kóz kaszmirskich'],['Len','naturalna tkanina z włókien lnu'],['Styl klasyczny','elegancki i ponadczasowy ubiór'],['Jeansy','spodnie z dżinsu'],['Sukienka','element garderoby damskiej']];
  return pairsPool(pairs,p=>`Czym jest: ${p[0]}?`,p=>`Które pojęcie oznacza: ${p[1]}?`);
}
function plantsPool(){
  const pairs=[['Korzeń','pobiera wodę i sole mineralne'],['Łodyga','podtrzymuje roślinę i transportuje wodę'],['Liść','przeprowadza fotosyntezę'],['Kwiat','służy rozmnażaniu'],['Owoc','chroni nasiona'],['Nasiona','służą rozmnażaniu roślin'],['Sosna','drzewo iglaste o szpilkach'],['Dąb','drzewo liściaste z żołędziami'],['Brzoza','drzewo o białej korze']];
  const clean=pairs;
  const trees=[['Sosna','drzewo iglaste'],['Świerk','drzewo iglaste o stożkowej koronie'],['Dąb','drzewo liściaste'],['Brzoza','drzewo o białej korze'],['Lipa','drzewo pachnące latem']];
  return [
    ...pairsPool(clean,p=>`Jaką funkcję pełni: ${p[0]}?`,p=>`Który element rośliny: ${p[1]}?`),
    ...pairsPool(trees,p=>`Czym jest: ${p[0]}?`,p=>`Które drzewo: ${p[1]}?`)
  ];
}
function homeGardenPool(){
  const pairs=[['Młotek','wbija gwoździe'],['Śrubokręt','wkręca śruby'],['Wiertarka','wykonuje otwory'],['Piła','tnie drewno'],['Poziomnica','sprawdza równość powierzchni'],['Miarka','mierzy długość'],['Sekator','przycina gałęzie'],['Łopatka','przesypuje ziemię'],['Grabie','zbierają liście'],['Podlewaczka','podlewa rośliny']];
  return pairsPool(pairs,p=>`Do czego służy: ${p[0]}?`,p=>`Które narzędzie: ${p[1]}?`);
}
function languagesPool(){
  const pairs=[['Polska','polski'],['Niemcy','niemiecki'],['Francja','francuski'],['Hiszpania','hiszpański'],['Włochy','włoski'],['Japonia','japoński'],['Brazylia','portugalski'],['Rosja','rosyjski'],['Chiny','chiński (mandaryński)'],['Korea Południowa','koreański'],['Holandia','holenderski'],['Szwecja','szwedzki']];
  return pairsPool(pairs,p=>`Jakiego języka używa się urzędowo w kraju: ${p[0]}?`,p=>`W którym kraju urzędowym językiem jest: ${p[1]}?`);
}
function carsPool(){
  const brands=[['Toyota','Japonia'],['BMW','Niemcy'],['Ford','Stany Zjednoczone'],['Fiat','Włochy'],['Škoda','Czechy'],['Volvo','Szwecja'],['Hyundai','Korea Południowa'],['Peugeot','Francja']];
  const parts=[['Silnik','napędza pojazd'],['Hamulce','spowalniają lub zatrzymują auto'],['Opony','zapewniają przyczepność'],['Akumulator','dostarcza energię elektryczną'],['Kierownica','służy do skręcania']];
  return [
    ...pairsPool(brands,p=>`Z którego kraju pochodzi marka: ${p[0]}?`,p=>`Która marka samochodów pochodzi z: ${p[1]}?`),
    ...pairsPool(parts,p=>`Do czego służy w samochodzie: ${p[0]}?`,p=>`Który element: ${p[1]}?`)
  ];
}
function jobsPool(){
  const places=[['lekarz','szpital'],['nauczyciel','szkoła'],['strażak','remiza strażacka'],['kucharz','kuchnia restauracyjna'],['rolnik','pole i gospodarstwo'],['bibliotekarz','biblioteka'],['sprzedawca','sklep'],['pilot','kokpit samolotu']];
  const tools=[['lekarz','stetoskop'],['nauczyciel','dziennik lekcyjny'],['strażak','wąż gaśniczy'],['kucharz','patelnia'],['rolnik','traktor'],['malarz','pędzel'],['stolarz','piła'],['szewc','igła do szycia']];
  return [
    ...pairsPool(places,p=>`Gdzie zazwyczaj pracuje: ${p[0]}?`,p=>`Który zawód pracuje w miejscu: ${p[1]}?`),
    ...pairsPool(tools,p=>`Jakiego narzędzia używa: ${p[0]}?`,p=>`Który zawód używa narzędzia: ${p[1]}?`)
  ];
}

/* --- Rozrywka --- */
function videoGamesPool(){
  const pairs=[['Minecraft','budowanie świata z klocków'],['Fortnite','strzelanka battle royale'],['Super Mario','platformówka Nintendo'],['Tetris','układanie spadających klocków'],['Pac-Man','zjadanie kropek i ucieczka przed duszkami'],['The Sims','symulator życia'],['Roblox','platforma gier i kreacji'],['League of Legends','gra MOBA']];
  return pairsPool(pairs,p=>`Czym jest gra: ${p[0]}?`,p=>`Która gra: ${p[1]}?`);
}
function boardGamesPool(){
  const pairs=[['Szachy','gra w figury na szachownicy'],['Monopoly','kupowanie nieruchomości'],['Scrabble','układanie słów z liter'],['Dixit','karty skojarzeń i opowieści'],['Catan','osadnicy i handel surowcami'],['Dobble','szybkie znajdowanie wspólnego symbolu'],['Władca Pierścieni – gra planszowa','przygodowa gra rodzinna']].filter(p=>p[1]);
  return pairsPool(pairs,p=>`Na czym polega gra: ${p[0]}?`,p=>`Która gra planszowa: ${p[1]}?`);
}
function fairyTalesPool(){
  const pairs=[['Kopciuszek','gubi pantofelek'],['Czerwony Kapturek','spotyka wilka'],['Śnieżka','ma siedmiu krasnoludków'],['Jaś i Małgosia','trafiają do piernikowego domku'],['Trzy Świnki','budują domki i uciekają przed wilkiem'],['Kot w butach','pomaga swojemu panu'],['Roszpunka','ma długie włosy i wieżę'],['Pinokio','jego nos rośnie przy kłamstwach']];
  return pairsPool(pairs,p=>`Który bohater baśni: ${p[1]}?`,p=>`Co się dzieje w baśni: ${p[0]}?`);
}
function pokemonPool(){
  const pairs=[['Pikachu','typ elektryczny'],['Charmander','typ ognisty'],['Squirtle','typ wodny'],['Bulbasaur','typ trawiasty i trujący'],['Pidgey','typ normalny i latający'],['Geodude','typ kamienny'],['Abra','typ psychiczny'],['Machop','typ walczący']];
  return [
    ...pairsPool(pairs,p=>`Jakiego typu jest Pokemon: ${p[0]}?`,p=>`Który Pokemon jest: ${p[1]}?`),
    ...qaPool([['Który typ jest silny przeciw trawiastemu?','ognisty'],['Który typ jest silny przeciw wodnemu?','elektryczny'],['Który typ jest słaby przeciw elektrycznemu?','latający'],['Woda gasi jaki typ?','ognisty']],['ognisty','elektryczny','latający','wodny','trawiasty'])
  ];
}
function hpPool(){
  const houses=[['Gryffindor','Godryk Gryffindor, symbol lew'],['Slytherin','Salazar Slytherin, symbol wąż'],['Ravenclaw','Rowena Ravenclaw, symbol orzeł'],['Hufflepuff','Helga Hufflepuff, symbol borsuk']];
  return [
    ...pairsPool(houses,p=>`Który dom Hogwartu odpowiada opisowi: ${p[1]}?`,p=>`Który dom założył: ${p[1]}?`),
    ...qaPool([['Jak nazywa się szkoła Harry’ego Pottera?','Hogwart'],['Ile domów ma Hogwart?','4'],['Który przedmiot lata?','miota'],['Jak nazywa się gra na miotłach?','quidditch']],['Hogwart','4','miota','quidditch','Durmstrang'])
  ];
}
function lotrPool(){
  const pairs=[['Frodo','hobbit'],['Gandalf','czarodziej'],['Aragorn','człowiek, król'],['Legolas','elf'],['Gimli','krasnolud'],['Saruman','czarodziej'],['Gollum','stworzenie obsesyjnie związane z Pierścieniem'],['Sam','hobbit ogrodnik']];
  return pairsPool(pairs,p=>`Kim jest postać: ${p[0]}?`,p=>`Która postać to: ${p[1]}?`);
}
function animePool(){
  const pairs=[['Naruto','ninja z Liścia'],['Pokemon','wybieranie kieszonkowych potworów'],['Dragon Ball','Goku szuka smoczych kul'],['One Piece','Luffy szuka skarbu'],['Studio Ghibli','japońskie studio animacji'],['Attack on Titan','ludzie przeciw tytanom']];
  return pairsPool(pairs,p=>`Z czym kojarzy się: ${p[0]}?`,p=>`Który tytuł: ${p[1]}?`);
}
function internetTermsPool(){
  const pairs=[['WWW','sieć stron internetowych'],['E-mail','poczta elektroniczna'],['URL','adres strony internetowej'],['Przeglądarka','program do oglądania stron'],['Wi-Fi','bezprzewodowa sieć lokalna'],['Link','odnośnik do innej strony'],['Chmura','dane przechowywane zdalnie'],['Streaming','oglądanie/wysłuchiwanie na żywo z internetu']];
  return pairsPool(pairs,p=>`Co oznacza pojęcie: ${p[0]}?`,p=>`Które pojęcie oznacza: ${p[1]}?`);
}
function popCulturePool(){
  return [
    ...filmsPool().slice(0,20),
    ...booksPool().slice(0,20),
    ...videoGamesPool().slice(0,20),
    ...animePool().slice(0,20)
  ];
}

/* --- Przyroda --- */
function dinosaursPool(){
  const pairs=[['Tyrannosaurus rex','duży mięsożerny dinozaur drapieżny'],['Triceratops','roślinożerca z rogami i kołnierzem'],['Brachiosaurus','ogromny roślinożerca z długą szyją'],['Stegozaurus','roślinożerca z płytami na grzbiecie'],['Pterodaktyl','latający gad, nie dinozaur'],['Welociraptor','mały szybki mięsożerca']];
  return pairsPool(pairs,p=>`Jak opisać dinozaura: ${p[0]}?`,p=>`Który dinozaur/gad: ${p[1]}?`);
}
function cosmosPool(){return [...planetsPool(),...qaPool([['Ile trwa orbita jednej planety wokół Słońca?','rok na tej planecie'],['Która planeta nazywana jest Czerwoną Planetą?','Mars'],['Co jest źródłem światła i ciepła w Układzie Słonecznym?','Słońce'],['Która planeta ma pierścienie?','Saturn']],['Mars','Saturn','Słońce','rok na tej planecie','Wenus'])]}
function weatherPool(){
  const pairs=[['Opad','woda spadająca z chmur'],['Ciśnienie atmosferyczne','siła powietrza na powierzchnię'],['Front atmosferyczny','granica między masami powietrza'],['Burza','wyładowania elektryczne i silny wiatr'],['Tęcza','kolorowy łuk po deszczu'],['Śnieg','opad kryształków lodu'],['Rosa','krople wody na roślinach rano'],['Mgła','chmura przy ziemi ograniczająca widoczność']];
  return pairsPool(pairs,p=>`Czym jest zjawisko: ${p[0]}?`,p=>`Które zjawisko oznacza: ${p[1]}?`);
}
function forestsPool(){
  const pairs=[['Las liściasty','zdominowany przez drzewa zrzucające liście'],['Las iglasty','zdominowany przez drzewa iglaste'],['Podszyt','warstwa krzewów i młodych drzewek'],['Runo leśne','warstwa roślin przy ziemi'],['Dąb','drzewo liściaste o żołędziach'],['Sosna','drzewo iglaste o długich szpilkach'],['Brzoza','drzewo o białej korze'],['Świerk','drzewo iglaste o stożkowej koronie']];
  return pairsPool(pairs,p=>`Czym jest: ${p[0]}?`,p=>`Które pojęcie: ${p[1]}?`);
}
function riversPool(){
  const pairs=[['Wisła','najdłuższa rzeka Polski'],['Odra','rzeka płynąca przez Wrocław'],['Nil','rzeka w Afryce, jedna z najdłuższych na świecie'],['Amazonka','rzeka w Ameryce Południowej'],['Dunaj','rzeka przepływająca przez wiele krajów Europy'],['Missisipi','rzeka w Stanach Zjednoczonych'],['Śniardwy','największe jezioro Polski'],['Bajkał','najgłębsze jezioro słodkowodne']];
  return pairsPool(pairs,p=>`Który akwen: ${p[1]}?`,p=>`Co pasuje do nazwy: ${p[0]}?`);
}

/* --- Cyfrowy świat --- */
function defsPool(pairs){return pairsPool(pairs,p=>`Co oznacza termin: ${p[0]}?`,p=>`Które pojęcie oznacza: ${p[1]}?`)}
function computersPool(){
  return [
    ...techDevicesPool(),
    ...defsPool([['CPU','procesor wykonujący obliczenia'],['RAM','pamięć operacyjna'],['Dysk SSD','szybki nośnik danych'],['System operacyjny','oprogramowanie zarządzające komputerem'],['Monitor','wyświetla obraz'],['Karta graficzna','przetwarza grafikę'],['Płyta główna','łączy podzespoły komputera'],['BIOS/UEFI','oprogramowanie startowe komputera']])
  ];
}
function programmingPool(){
  const pairs=[['Python','czytelny język ogólnego zastosowania'],['JavaScript','język interaktywnych stron internetowych'],['HTML','język struktury stron internetowych'],['CSS','język stylów stron internetowych'],['SQL','język zapytań do baz danych'],['Java','język działający między innymi na maszynie wirtualnej JVM'],['C++','wydajny język używany w grach i systemach'],['Algorytm','przepis krok po kroku na rozwiązanie zadania'],['Zmienna','nazwane miejsce przechowujące wartość']];
  return defsPool(pairs);
}
function socialPool(){
  return qaPool([
    ['Która platforma służy do udostępniania krótkich filmów?','TikTok'],['Która platforma ma „polubienia\" i relacje?','Instagram'],['Która platforma należy do Meta i służy do rozmów?','Messenger'],['Co oznacza skrót DM?','wiadomość prywatną'],['Jak nazywa się niepożądana reklama w internecie?','spam'],['Który serwis służy do filmów wideo?','YouTube'],['Co to jest profil społecznościowy?','konto użytkownika z danymi i postami']
  ],['TikTok','Instagram','Messenger','wiadomość prywatną','spam','YouTube','konto użytkownika z danymi i postami']);
}
function securityPool(){
  const pairs=[['Phishing','wyłudzanie danych fałszywą wiadomością'],['Malware','złośliwe oprogramowanie'],['Wirus komputerowy','złośliwy program samokopiujący się'],['Trojan','program podszywający się pod użyteczny'],['Firewall','zapora sieciowa'],['Silne hasło','długie hasło z różnymi znakami'],['Aktualizacja','łatka poprawiająca bezpieczeństwo'],['Szyfrowanie','ukrywanie treści przed niepowołanymi'],['Ransomware','oprogramowanie żądające okupu za dane']];
  return defsPool(pairs);
}
function aiPool(){
  const pairs=[['Sztuczna inteligencja','systemy wykonujące zadania wymagające „myślenia\"'],['Uczenie maszynowe','uczenie się wzorców z danych'],['Sieć neuronowa','model inspirowany mózgiem'],['Algorytm','przepis postępowania krok po kroku'],['Dane treningowe','przykłady, na których uczy się model'],['Chatbot','program rozmawiający z użytkownikiem'],['Rozpoznawanie obrazów','rozpoznawanie obiektów na zdjęciach'],['Przetwarzanie języka naturalnego','rozumienie tekstu przez komputer']];
  return defsPool(pairs);
}
function phonesPool(){
  const pairs=[['Ekran dotykowy','wyświetlacz reagujący na dotyk palca'],['Bateria','magazyn energii telefonu'],['Aparat','robi zdjęcia i filmy'],['SIM','karta identyfikacyjna abonenta'],['System Android','system operacyjny telefonów'],['GPS','określa położenie'],['Bluetooth','bezprzewodowe łączenie urządzeń'],['Ładowarka','ładuje baterię']];
  return defsPool(pairs);
}
function networkPool(){
  return [
    ...internetTermsPool(),
    ...defsPool([['Router','urządzenie rozprowadzające sieć'],['IP','adres urządzenia w sieci'],['Serwer','komputer udostępniający usługi innym'],['DNS','zamienia nazwę strony na adres IP'],['Przepustowość','prędkość przesyłania danych'],['LAN','sieć lokalna'],['WAN','sieć rozległa'],['HTTP','protokół stron internetowych']])
  ];
}
function electronicsPool(){
  const pairs=[['Rezystor','ogranicza przepływ prądu'],['Kondensator','magazynuje ładunek elektryczny'],['Dioda','przepuszcza prąd w jedną stronę'],['Tranzystor','wzmacnia lub przełącza sygnały'],['Bateria','źródło energii elektrycznej'],['Przewód','prowadzi prąd'],['Silnik elektryczny','zamienia energię elektryczną w ruch'],['LED','dioda świecąca']];
  return defsPool(pairs);
}
function roboticsPool(){
  const pairs=[['Robot','maszyna wykonująca zadania automatycznie'],['Czujnik','odbiera bodźce z otoczenia'],['Serwomotor','precyzyjnie steruje ruchem'],['Programowanie robota','zapisanie instrukcji działania'],['Manipulator','ramię robota'],['Autonomiczny robot','działa bez stałego sterowania człowieka'],['Dron','latający robot bez załogi']];
  return defsPool(pairs);
}
function startupsPool(){
  const pairs=[['Apple','Steve Jobs i Steve Wozniak'],['Microsoft','Bill Gates i Paul Allen'],['Google','Larry Page i Sergey Brin'],['Amazon','Jeff Bezos'],['Facebook','Mark Zuckerberg'],['Netflix','Reed Hastings i Marc Randolph']];
  return [
    ...pairsPool(pairs,p=>`Kto założył firmę: ${p[0]}?`,p=>`Którą firmę założył: ${p[1]}?`),
    ...qaPool([['Czym jest startup?','nową firmą rozwijającą innowacyjny pomysł'],['Co oznacza skrót IPO?','pierwszą publiczną ofertę akcji'],['Kim jest inwestor?','osobą lokującą kapitał w firmę'],['Co to jest biznesplan?','plan działania firmy']],['nową firmą rozwijającą innowacyjny pomysł','pierwszą publiczną ofertę akcji','osobą lokującą kapitał w firmę','plan działania firmy'])
  ];
}

/* --- Wiedza ogólna --- */
function polandPool(){
  return [
    ...qaPool([
      ['Jaka jest stolica Polski?','Warszawa'],['Jaka jest najdłuższa rzeka w Polsce?','Wisła'],['Który szczyt jest najwyższy w Polsce?','Rysy'],['Największe jezioro w Polsce to:','Śniardwy'],['Nad którym morzem leży Polska?','Bałtyckim'],['Jakie są kolory flagi Polski?','biały i czerwony'],['Która waluta obowiązuje w Polsce?','złoty'],['Który orzeł widnieje w godle Polski?','orzeł biały'],['Przez które miasto płynie Odra na zachodzie Polski?','Wrocław'],['Który język jest urzędowy w Polsce?','polski']
    ],['Warszawa','Wisła','Rysy','Śniardwy','Bałtyckim','biały i czerwony','złoty','orzeł biały','Wrocław','polski','Kraków','Gdańsk']),
    ...pairsPool([['Warszawa','Wisła'],['Kraków','Wisła'],['Gdańsk','Motława'],['Wrocław','Odra'],['Poznań','Warta'],['Szczecin','Odra']],p=>`Przez które miasto płynie rzeka: ${p[1]}?`.replace('Przez które miasto płynie rzeka: Wisła?','Nad którą rzeką leży miasto: '+p[0]+'?'),p=>`Nad którą rzeką leży: ${p[0]}?`)
  ];
}
function recordsPool(){
  const pairs=[['Najwyższy szczyt Ziemi','Mount Everest'],['Największa planeta Układu Słonecznego','Jowisz'],['Największe zwierzę lądowe','słoń afrykański'],['Najszybsze zwierzę lądowe','gepard'],['Największy ssak świata','płetwal błękitny'],['Najgłębsze miejsce oceanu','Rów Mariański'],['Najdłuższa rzeka świata (zwykle podawana)','Nil'],['Największa pustynia gorąca','Sahara'],['Najwyższy wodospad świata','Salto Ángel'],['Największe jezioro słodkowodne świata','Jezioro Wiktorii']];
  return pairsPool(pairs,p=>`Który obiekt pasuje do rekordu: ${p[0]}?`,p=>`Jaki rekord ma: ${p[1]}?`);
}
function symbolsPool(){
  const cur=[['Polska','złoty'],['Stany Zjednoczone','dolar'],['Wielka Brytania','funt szterling'],['Japonia','jen'],['Szwajcaria','frank szwajcarski'],['Chiny','juan'],['Indie','rupia'],['Brazylia','real']];
  return [
    ...pairsPool(cur,p=>`Jakiej waluty używa się w kraju: ${p[0]}?`,p=>`W którym kraju płaci się walutą: ${p[1]}?`),
    ...pairsPool(ELEMENTS.map(e=>[e[0],e[1]]),p=>`Jaki symbol ma pierwiastek: ${p[0]}?`,p=>`Który pierwiastek ma symbol: ${p[1]}?`)
  ];
}
function famousPool(){
  const pairs=[['Maria Skłodowska-Curie','odkryła pierwiastki polon i rad'],['Mikołaj Kopernik','postawił heliocentryczny model Układu Słonecznego'],['Albert Einstein','sformułował teorię względności'],['Isaac Newton','sformułował prawo powszechnego ciążenia'],['Thomas Edison','spopularyzował praktyczną żarówkę'],['Leonardo da Vinci','malarz „Mona Lizy\"'],['Fryderyk Chopin','polski kompozytor i pianista'],['Adam Mickiewicz','autor „Pana Tadeusza\"']];
  return pairsPool(pairs,p=>`Z czego zasłynęła osoba: ${p[0]}?`,p=>`O kogo chodzi: ${p[1]}?`);
}
function polishLangPool(){
  const pairs=[['Rzeczownik','nazwa osoby, rzeczy lub pojęcia'],['Czasownik','określa czynność lub stan'],['Przymiotnik','określa cechę'],['Liczebnik','określa liczbę lub kolejność'],['Zaimek','zastępuje inne wyrazy'],['Przyimek','łączy wyrazy w zdaniu'],['Przysłówek','określa okoliczność czynności'],['Spójnik','łączy zdania lub wyrazy']];
  return defsPool(pairs);
}
function natureRecordsPool(){
  return [...recordsPool(),...qaPool([['Który ptak jest symbolem Australii i nie lata?','emu'],['Który ssak jest najszybszy na lądzie?','gepard'],['Które drzewo jest symbolem Polski?','dąb'],['Najdłuższa rzeka Europy to:','Wołga']],['emu','gepard','dąb','Wołga','pingwin','lew'])];
}
function everydayPool(){
  return qaPool([
    ['Do czego służy termometr?','do mierzenia temperatury'],['Do czego służy kompas?','do wskazywania kierunków świata'],['Do czego służy latarka?','do oświetlania ciemnych miejsc'],['Do czego służy parasol?','do ochrony przed deszczem'],['Do czego służy zegar?','do odmierzania czasu'],['Do czego służy waga kuchenna?','do ważenia składników'],['Do czego służy pralka?','do prania ubrań'],['Do czego służy odkurzacz?','do sprzątania podłogi']
  ],['do mierzenia temperatury','do wskazywania kierunków świata','do oświetlania ciemnych miejsc','do ochrony przed deszczem','do odmierzania czasu','do ważenia składników','do prania ubrań','do sprzątania podłogi']);
}
function worldPool(){return [...countryPool(COUNTRIES),...pairsPool(LANDMARK_COUNTRY,p=>`W którym kraju znajduje się: ${p[0]}?`,p=>`Który zabytek kojarzy się z krajem: ${p[1]}?`)]}
function quizMixPool(){
  return [
    ...sampleN(countryPool(COUNTRIES),25),
    ...sampleN(mathPool(false),20),
    ...sampleN(planetsPool(),15),
    ...sampleN(animalClassPool(Object.keys(ANIMAL_CLASSES)),20),
    ...sampleN(elementsPool(),15),
    ...sampleN(eventsPool(EVENTS.filter(e=>/^\d+$/.test(e[1]))),15)
  ];
}

/* --- Miejsca --- */
function polishCitiesPool(){
  const pairs=[['Warszawa','Wisła'],['Kraków','Wisła'],['Gdańsk','Morze Bałtyckie'],['Wrocław','Odra'],['Poznań','Warta'],['Łódź','brak dużej rzeki w centrum'],['Szczecin','Odra'],['Lublin','Bystrzyca'],['Białystok','Biała (dopływ Narwi)'],['Katowice','Śląsk i rzeka Rawa']];
  const clean=pairs.filter(p=>p.length===2);
  return pairsPool(clean,p=>`Nad czym leży miasto: ${p[0]}?`,p=>`Które miasto leży nad: ${p[1]}?`);
}
function castlesPool(){
  const pairs=[['Zamek Królewski na Wawelu','Kraków'],['Zamek w Malborku','największy zamek krzyżacki w Polsce'],['Zamek Neuschwanstein','Bawaria, Niemcy'],['Zamek Windsor','Anglia'],['Hradczany w Pradze','Czechy'],['Zamek Królewski w Warszawie','Warszawa'],['Zamek w Książu','Dolny Śląsk']];
  return pairsPool(pairs,p=>`Gdzie znajduje się: ${p[0]}?`,p=>`Który zamek: ${p[1]}?`);
}
function landmarksPool(){return pairsPool(LANDMARK_COUNTRY,p=>`W którym kraju jest: ${p[0]}?`,p=>`Który zabytek z kraju: ${p[1]}?`)}
function nationalParksPool(){
  const pairs=[['Yellowstone','pierwszy park narodowy świata w USA'],['Serengeti','park w Tanzanii znany z migracji zwierząt'],['Biebrzański Park Narodowy','największy park narodowy w Polsce'],['Tatrzański Park Narodowy','park górski w Tatrach'],['Park Narodowy Krugera','park w RPA']];
  return pairsPool(pairs,p=>`Czym jest/znany jest: ${p[0]}?`,p=>`Który park: ${p[1]}?`);
}
function islandsPool(){
  const pairs=[['Sycylia','Włochy'],['Kreta','Grecja'],['Madagaskar','Afryka – wyspa na Oceanie Indyjskim'],['Borneo','Azja'],['Tasmania','Australia'],['Islandia','wyspa na Atlantyku, państwo europejskie'],['Wyspy Kanaryjskie','Hiszpania'],['Sardynia','Włochy'],['Majorca','Hiszpania']];
  return pairsPool(pairs,p=>`Gdzie leży wyspa: ${p[0]}?`,p=>`Która wyspa: ${p[1]}?`);
}
function mountainsPool(){
  const rows=[['Mount Everest','Himalaje',8848,'Nepal'],['K2','Karokorum',8611,'Pakistan/Chiny'],['Kilimandżaro','Afryka Wschodnia',5895,'Tanzania'],['Mont Blanc','Alpy',4808,'Francja/Włochy'],['Rysy','Tatry',2499,'Polska'],['Śnieżka','Karkonosze',1603,'Polska'],['Babia Góra','Beskid Żywiecki',1725,'Polska'],['Olympus','Grecja',2917,'Grecja']];
  const out=rows.map(r=>numQ(`Ile metrów wysokości ma szczyt ${r[0]}?`,r[2],[100,500,1000,2000]));
  out.push(...pairsPool(rows.map(r=>[r[0],r[1]]),p=>`W którym paśmie górskim leży: ${p[0]}?`,p=>`Który szczyt leży w paśmie: ${p[1]}?`));
  out.push(...pairsPool(rows.map(r=>[r[0],r[3]]),p=>`W jakim kraju/państwie leży szczyt: ${p[0]}?`,p=>`Który szczyt kojarzy się z: ${p[1]}?`));
  return out;
}
function volcanoesPool(){
  const pairs=[['Etna','Włochy'],['Wezuwiusz','Włochy'],['Fuji','Japonia'],['Kilauea','Hawaje, USA'],['Kilimandżaro','Tanzania (wygaśnięty wulkan)'],['Stromboli','Włochy'],['Hekla','Islandia']];
  return pairsPool(pairs,p=>`W jakim kraju znajduje się wulkan: ${p[0]}?`,p=>`Który wulkan kojarzy się z krajem: ${p[1]}?`);
}
function bridgesPool(){
  const pairs=[['Most Złoty Rogu?',''],['Most Brookliński','Nowy Jork, USA'],['Tower Bridge','Londyn'],['Most Rialto','Wenecja'],['Most Poniatowskiego','Warszawa'],['Tunel pod kanałem La Manche','łączy Wielką Brytanię z Francją'],['Tunel Bazowy Świętego Gotarda','najdłuższy tunel kolejowy przez Alpy w Szwajcarii']].filter(p=>p[1]);
  return pairsPool(pairs,p=>`Gdzie znajduje się: ${p[0]}?`,p=>`Która przeprawa: ${p[1]}?`);
}
function museumsPool(){
  const pairs=[['Luwr','Paryż'],['British Museum','Londyn'],['Muzeum Narodowe w Krakowie','Kraków'],['Muzeum Powstania Warszawskiego','Warszawa'],['Ermitaż','Petersburg'],['Muzeum Watykańskie','Watykan'],['Guggenheim Museum','Nowy Jork']];
  return pairsPool(pairs,p=>`W którym mieście znajduje się muzeum: ${p[0]}?`,p=>`Które muzeum jest w mieście: ${p[1]}?`);
}
function architecturePool(){
  return [
    ...landmarksPool(),
    ...pairsPool([['Wieża Eiffla','Paryż'],['Big Ben','Londyn'],['Sagrada Família','Barcelona'],['Katedra w Chartres','Francja'],['Pałac Kultury i Nauki','Warszawa'],['Bazylika św. Piotra','Watykan']],p=>`W jakim mieście stoi budowla: ${p[0]}?`,p=>`Która budowla jest w mieście: ${p[1]}?`)
  ];
}

/* --- Hobby --- */
function photoPool(){
  const pairs=[['Przysłona','otwór w obiektywie regulujący światło'],['ISO','czułość matrycy na światło'],['Czas naświetlania','czas otwarcia migawki'],['Ogniskowa','parametr obiektywu mierzony w milimetrach'],['Rozdzielczość','liczba pikseli zdjęcia'],['Balans bieli','oddaje poprawnie kolory'],['Teleobiektyw','obiektyw o długiej ogniskowej'],['Statyw','stabilizuje aparat']];
  return defsPool(pairs);
}
function drawingPool(){
  const pairs=[['Szkic','wstępny rysunek'],['Akwarela','farby wodne'],['Pastele','kredki dające miękkie smugi'],['Perspektywa','oddawanie głębi na płaskiej kartce'],['Kontur','zarys kształtu'],['Węgiel rysunkowy','materiał do ciemnych szkiców'],['Tusz','trwały materiał rysunkowy']];
  return defsPool(pairs);
}
function craftsPool(){
  const pairs=[['Haft','wyszywanie wzorów nicią'],['Origami','składanie figur z papieru'],['Szydełkowanie','wykonywanie robótek szydełkiem'],['Makrama','plecenie sznurków bez użycia igieł'],['Decoupage','ozdabianie przedmiotów serwetkami'],['Ceramika','wyroby z gliny wypalane w piecu'],['Witraż','kolorowe szkło łączone w okno']];
  return defsPool(pairs);
}
function railPool(){
  const pairs=[['Parowóz','lokomotywa na parę'],['Lokomotywa elektryczna','zasilana energią elektryczną'],['Metro','kolej miejska'],['Tramwaj','pojazd szynowy miejski'],['Wagon','część pociągu dla pasażerów lub towaru'],['Torowisko','podstawa torów kolejowych'],['Dworzec','budynek obsługi pasażerów']];
  return defsPool(pairs);
}
function campingPool(){
  const pairs=[['Śpiwór','ciepły worek do spania na zewnątrz'],['Karimata','mata izolująca od zimnego podłoża'],['Namiot','schronienie z materiału'],['Latarka czołowa','światło mocowane na głowie'],['Kuchenka turystyczna','gotowanie na gaz turystyczny'],['Plecak trekkingowy','duży plecak na wędrówki']];
  return defsPool(pairs);
}
function fishingPool(){
  const pairs=[['Spławik','sygnalizuje branie ryby'],['Podbierak','siatka do wyciągania ryb'],['Przynęta','przynęta przyciągająca rybę'],['Kołowrotek','nawija żyłkę'],['Zanęta','mieszanka przyciągająca ryby'],['Szczupak','drapieżna ryba słodkowodna'],['Leszcz','ryba karpiowata'],['Karp','popularna ryba hodowlana']];
  return defsPool(pairs);
}
function dancePool(){
  const pairs=[['Tango','Argentyna'],['Flamenco','południowa Hiszpania'],['Polka','Czechy'],['Krakowiak','Polska'],['Walc','taniec wirowy z Wiednia'],['Breakdance','taniec uliczny z USA'],['Samba','Brazylia'],['Haka','tradycyjny taniec Maorysów']];
  return pairsPool(pairs,p=>`Z jakiego kraju/regionu pochodzi taniec: ${p[0]}?`,p=>`Który taniec: ${p[1]}?`);
}
function instrumentsPool(){
  const pairs=[['Skrzypce','instrument strunowy smyczkowy'],['Fortepian','instrument klawiszowy'],['Trąbka','instrument dęty blaszany'],['Flet','instrument dęty drewniany'],['Gitara','instrument strunowy szarpany'],['Perkusja','instrumenty perkusyjne'],['Harfa','duży instrument strunowy'],['Klarnet','instrument dęty drewniany ze stroikiem']];
  return defsPool(pairs);
}
function collectingPool(){
  const pairs=[['Filatelistyka','kolekcjonowanie znaczków pocztowych'],['Numizmatyka','kolekcjonowanie monet'],['Bibliofilstwo','miłość i kolekcjonowanie książek'],['Weksylologia','badanie flag'],['Heraldryka','badanie herbów'],['Kolekcjonowanie figurek','zbieranie miniatur postaci'],['Winyle','kolekcjonowanie płyt gramofonowych']];
  return defsPool(pairs);
}

/* --- Sport: pytania bazowe o dyscyplinach --- */
const SPORT_BASICS=[['Piłka nożna','11 zawodników drużyny','boisko piłkarskie','bramka','mistrzostwa świata'],['Koszykówka','5 zawodników drużyny','parkiet do koszykówki','kosz z siatką','NBA'],['Tenis','1 przeciwnik w singlu','kort tenisowy','rakieta','Wimbledon'],['Igrzyska olimpijskie','sportowcy z całego świata','stadion olimpijski','znicz olimpijski','igrzyska co 4 lata'],['Formuła 1','1 kierowca w bolidzie','tor wyścigowy','bolid','Grand Prix'],['Siatkówka','6 zawodników drużyny','hala siatkarska','siatka','Liga Narodów'],['Sporty zimowe','zawodnicy indywidualni i drużynowi','stoki i lodowiska','narty lub łyżwy','igrzyska zimowe'],['Sporty walki','2 zawodników','mata','rękawice lub kimono','mistrzostwa świata'],['Lekkoatletyka','sportowcy indywidualni','stadion lekkoatletyczny','sprzęt rzutowy','biegi, skoki i rzuty'],['Sport w Polsce','polscy zawodnicy','stadiony i hale w Polsce','sprzęt sportowy','mistrzostwa Polski']];
function sportBasicsPool(name){
  const row=SPORT_BASICS.find(r=>r[0]===name);
  if(!row)return[];
  const labels=['liczba uczestników/drużyny','miejsce gry','sprzęt','najważniejsze zawody'];
  const out=[];
  for(let i=1;i<=4;i++){
    out.push(makeQ(`Dyscyplina: ${name} – jaki jest właściwy opis (${labels[i-1]})?`,row[i],SPORT_BASICS.filter(r=>r!==row).map(r=>r[i])));
    out.push(makeQ(`${labels[i-1]}: „${row[i]}\" – której dyscypliny dotyczy?`,name,SPORT_BASICS.filter(r=>r!==row).map(r=>r[0])));
  }
  return out;
}

/* --- Mapa kategorii -> silnik pytań --- */
const CATEGORY_POOL_BUILDERS={
'Państwa i stolice':()=>countryPool(COUNTRIES),'Cuda natury':()=>[...wondersPool(),...oceansPool().slice(0,5)],'Europa':()=>countryPool(COUNTRIES.filter(c=>c[2]==='Europa')),'Azja':()=>countryPool(COUNTRIES.filter(c=>c[2]==='Azja')),'Ameryka':()=>countryPool(COUNTRIES.filter(c=>c[2].startsWith('Ameryka'))),'Afryka':()=>countryPool(COUNTRIES.filter(c=>c[2]==='Afryka')),'Oceany i morza':()=>oceansPool(),'Stolice świata':()=>[...pairsPool(COUNTRIES.map(c=>[c[0],c[1]]),p=>`${p[1]} to stolica którego państwa?`,null),...attrPool(COUNTRIES,c=>c[2],CONTINENTS,c=>`Stolica ${c[1]} leży na którym kontynencie?`)],'Flagi świata':()=>flagsPool(),'Podróże':()=>travelPool(),
'Astronomia':()=>planetsPool(),'Fizyka':()=>[...unitsPool(),...qaPool([['Jak nazywa się prędkość światła w próżni?','około 300 000 km/s'],['Która siła przyciąga ciała do Ziemi?','siła grawitacji'],['Ile to 100 km w 2 godziny? Jaka średnia prędkość?','50 km/h'],['Co mierzy termometr?','temperaturę']],['około 300 000 km/s','siła grawitacji','50 km/h','temperaturę','20 km/h','100 km/h'])],'Chemia':()=>[...elementsPool(),...pairsPool([['Topnienie','przejście ciała stałego w ciecz'],['Parowanie','przejście cieczy w gaz'],['Kondensacja','przejście gazu w ciecz'],['Sublimacja','przejście ciała stałego w gaz']],p=>`Jak nazywa się proces: ${p[1]}?`,p=>`Który proces: ${p[1]}?`)],'Biologia':()=>[...pairsPool([['Jądro komórkowe','steruje komórką'],['Mitochondria','produkują energię'],['Błona komórkowa','chroni wnętrze komórki'],['Chloroplast','przeprowadza fotosyntezę'],['Rybosomy','produkują białka']],p=>`Jaką funkcję pełni: ${p[0]}?`,p=>`Który element komórki: ${p[1]}?`),...animalClassPool()], 'Anatomia człowieka':()=>bodyPool(),'Matematyka':()=>mathPool(false),'Ekologia':()=>[...ecologyPool(),...qaPool([['Które źródło energii jest odnawialne?','wiatr'],['Który gaz powstaje przy spalaniu paliw?','dwutlenek węgla'],['Co pomaga ograniczyć śmieci?','recykling']],['wiatr','dwutlenek węgla','recykling','węgiel'])],'Technologia':()=>techDevicesPool(),'Wynalazki':()=>[...inventionsPool(),...techDevicesPool().slice(0,10)],'Nauka dla dzieci':()=>simpleSciencePool(),
'Starożytność':()=>[...eventsPool(EVENTS.filter(e=>e[2]==='Starożytność')),...mythsPool(),...archaeologyPool()],'Średniowiecze':()=>[...eventsPool(EVENTS.filter(e=>e[2]==='Średniowiecze')),...kingsPool(),...qaPool([['Który zakon budował zamki w Polsce?','zakon krzyżacki'],['Który król koronował się w 1025 r.?','Bolesław Chrobry'],['Które miasto było stolicą Polski w średniowieczu?','Kraków']],['zakon krzyżacki','Bolesław Chrobry','Kraków','Węgry'])],'Historia Polski':()=>[...eventsPool(EVENTS.filter(e=>e[2]==='Historia Polski')),...kingsPool(),...polandPool()],'XX wiek':()=>[...eventsPool(EVENTS.filter(e=>e[2]==='XX wiek')),...eventsPool(EVENTS.filter(e=>e[2]==='Historia Polski'))],'Władcy i królowie':()=>[...kingsPool(),...eventsPool(EVENTS.filter(e=>e[2]==='Historia Polski'))],'Wojny i bitwy':()=>[...eventsPool(EVENTS.filter(e=>/^\d+$/.test(e[1]))),...qaPool([['Która bitwa zakończyła się zwycięstwem Polski w 1410 r.?','bitwa pod Grunwaldem'],['Która wojna wybuchła w 1939 r.?','II wojna światowa'],['Które powstanie wybuchło w 1944 r.?','powstanie warszawskie']],['bitwa pod Grunwaldem','II wojna światowa','powstanie warszawskie','bitwa pod Wiedniem'])],'Mitologie świata':()=>mythsPool(),'Archeologia':()=>archaeologyPool(),'Historia Europy':()=>eventsPool(EVENTS.filter(e=>/^\d+$/.test(e[1]))),'Wielkie odkrycia':()=>[...discoveriesPool(),...eventsPool(EVENTS.filter(e=>e[2]==='Wielkie odkrycia'))],
'Kino':()=>filmsPool(),'Seriale':()=>seriesPool(),'Muzyka':()=>musicPool(),'Literatura':()=>booksPool(),'Sztuka':()=>[...artPool(),...qaPool([['Który malarz namalował „Mona Lisę\"?','Leonardo da Vinci'],['Który artysta namalował „Gwiaździstą noc\"?','Vincent van Gogh'],['Która technika maluje wodą?','akwarela']],['Leonardo da Vinci','Vincent van Gogh','akwarela'])],'Teatr':()=>[...theatrePool(),...musicPool().slice(0,8),...qaPool([['Który taniec opowiada historię ruchem?','balet'],['Który spektakl łączy śpiew i orkiestrę?','opera']],['balet','opera','musical'])],'Gwiazdy i celebryci':()=>[...celebritiesPool(),...filmsPool().slice(0,16)],'Animacja':()=>animationPool(),'Komiksy':()=>[...comicsPool(),...qaPool([['Który bohater jest Człowiekiem-Pająkiem?','Spider-Man'],['Które studio robi filmy Marvel?','Marvel Studios'],['Który bohater nosi znak nietoperza?','Batman']],['Spider-Man','Marvel Studios','Batman','Superman'])],'Kultura polska':()=>[...polishCulturePool(),...qaPool([['Który polski taniec jest tańcem narodowym?','polonez'],['Które miasto jest dawną stolicą Polski?','Kraków'],['Która rzeka przepływa przez Warszawę?','Wisła']],['polonez','Kraków','Wisła'])],
'Piłka nożna':()=>[...sportPool('Piłka nożna'),...sportBasicsPool('Piłka nożna')],'Koszykówka':()=>[...sportPool('Koszykówka'),...sportBasicsPool('Koszykówka')],'Tenis':()=>[...sportPool('Tenis'),...sportBasicsPool('Tenis')],'Igrzyska olimpijskie':()=>[...olympicsPool(),...sportBasicsPool('Igrzyska olimpijskie')],'Formuła 1':()=>[...sportPool('Formuła 1'),...sportBasicsPool('Formuła 1')],'Siatkówka':()=>[...sportPool('Siatkówka'),...sportBasicsPool('Siatkówka')],'Sporty zimowe':()=>[...sportPool('Sporty zimowe'),...sportBasicsPool('Sporty zimowe')],'Sporty walki':()=>[...sportPool('Sporty walki'),...sportBasicsPool('Sporty walki')],'Lekkoatletyka':()=>[...sportPool('Lekkoatletyka'),...sportBasicsPool('Lekkoatletyka')],'Sport w Polsce':()=>polishSportPool(),
'Kuchnia świata':()=>foodPool(),'Jedzenie':()=>[...foodPool(),...healthPool().slice(0,12)],'Zdrowie':()=>healthPool(),'Moda':()=>[...fashionPool(),...qaPool([['Z czego szyje się dżinsy?','z dżinsu'],['Która tkanina pochodzi z jedwabnika?','jedwab'],['Który dodatek nosi się na szyi?','naszyjnik'],['Który materiał jest pozyskiwany z owcy?','wełna']],['z dżinsu','jedwab','naszyjnik','wełna'])],'Zwierzęta':()=>[...animalClassPool(),...animalsFeaturePool()],'Rośliny':()=>plantsPool(),'Dom i ogród':()=>homeGardenPool(),'Języki obce':()=>languagesPool(),'Motoryzacja':()=>carsPool(),'Zawody':()=>jobsPool(),
'Gry wideo':()=>[...videoGamesPool(),...internetTermsPool().slice(0,10)],'Gry planszowe':()=>[...boardGamesPool(),...logicPool().slice(0,18)],'Zagadki logiczne':()=>logicPool(),'Bajki i baśnie':()=>[...fairyTalesPool(),...animationPool().slice(0,16)],'Pokemon':()=>pokemonPool(),'Harry Potter':()=>[...hpPool(),...qaPool([['Które zaklęcie rozbraja przeciwnika?','expelliarmus'],['Który nauczyciel uczy eliksirów?','Severus Snape'],['Który zwierzak ma list?','sowa Hedwiga'],['Która gra w Hogwarcie na miotłach?','quidditch'],['Który dom ma symbol borsuka?','Hufflepuff'],['Która postać ma bliznę pioruna?','Harry Potter']],['expelliarmus','Severus Snape','sowa Hedwiga','quidditch','Hufflepuff','Harry Potter','Ron Weasley'])],'Władca Pierścieni':()=>[...lotrPool(),...qaPool([['Kto napisał „Władcę Pierścieni\"?','J.R.R. Tolkien'],['Który przedmiot jest Pierścieniem?','Jedyny Pierścień'],['Która rasa mieszka w Shire?','hobbici'],['Które miasto to stolica Gondoru?','Minas Tirith']],['J.R.R. Tolkien','Jedyny Pierścień','hobbici','Minas Tirith'])],'Anime i manga':()=>[...animePool(),...animationPool().slice(0,12)],'Internet':()=>networkPool(),'Memoriał popkultury':()=>popCulturePool(),
'Ssaki':()=>[...animalClassPool(['ssak']),...animalsFeaturePool()],'Ptaki':()=>[...animalClassPool(['ptak']),...animalsFeaturePool()],'Owady':()=>[...animalClassPool(['owad']),...animalsFeaturePool(),...qaPool([['Który owad przechodzi przeobrażenie z gąsienicy w motyla?','motyl'],['Który owad żyje w ulu i produkuje miód?','pszczoła miodna'],['Który owad buduje kopiec i żyje w kolonii?','mrówka'],['Ile nóg ma typowy owad?','6'],['Który owad świeci w ciemności?','świetlik'],['Który owad pomaga roślinom, zjadając mszyce?','biedronka']],['motyl','pszczoła miodna','mrówka','6','świetlik','biedronka','8','pająk'])],'Gady i płazy':()=>[...animalClassPool(['gad','płaz']),...animalsFeaturePool()],'Dinozaury':()=>[...dinosaursPool(),...animalClassPool(['gad']).slice(0,14)],'Kosmos':()=>cosmosPool(),'Pogoda i klimat':()=>[...weatherPool(),...ecologyPool()],'Lasy':()=>[...forestsPool(),...plantsPool()],'Rzeki i jeziora':()=>[...riversPool(),...qaPool([['Która rzeka płynie przez Warszawę?','Wisła'],['Które jezioro jest największe w Polsce?','Śniardwy'],['Która rzeka płynie przez Kraków?','Wisła']],['Wisła','Śniardwy','Odra'])],'Morza i oceany':()=>oceansPool(),
'Komputery':()=>computersPool(),'Programowanie':()=>programmingPool(),'Media społecznościowe':()=>socialPool(),'Cyberbezpieczeństwo':()=>securityPool(),'Sztuczna inteligencja':()=>aiPool(),'Telefony':()=>phonesPool(),'Internet i sieć':()=>networkPool(),'Elektronika':()=>electronicsPool(),'Robotyka':()=>roboticsPool(),'Startupy':()=>startupsPool(),
'Polska':()=>polandPool(),'Świat':()=>worldPool(),'Rekordy świata':()=>recordsPool(),'Ważne daty':()=>eventsPool(EVENTS.filter(e=>/^\d+$/.test(e[1]))),'Symbole':()=>symbolsPool(),'Słynne osoby':()=>famousPool(),'Język polski':()=>polishLangPool(),'Rekordy natury':()=>natureRecordsPool(),'Codzienna wiedza':()=>everydayPool(),'Quiz mix':()=>quizMixPool(),
'Polskie miasta':()=>polishCitiesPool(),'Zamki':()=>castlesPool(),'Zabytki świata':()=>landmarksPool(),'Parki narodowe':()=>[...nationalParksPool(),...qaPool([['Który park jest najstarszym parkiem narodowym świata?','Yellowstone'],['Który park w Polsce chroni Tatry?','Tatrzański Park Narodowy']],['Yellowstone','Tatrzański Park Narodowy'])],'Wyspy':()=>islandsPool(),'Góry świata':()=>mountainsPool(),'Wulkany':()=>volcanoesPool(),'Mosty i tunele':()=>bridgesPool(),'Muzea':()=>museumsPool(),'Cuda architektury':()=>architecturePool(),
'Fotografia':()=>photoPool(),'Rysunek':()=>drawingPool(),'Rękodzieło':()=>craftsPool(),'Książki':()=>booksPool(),'Podróże koleją':()=>railPool(),'Kemping':()=>campingPool(),'Wędkarstwo':()=>fishingPool(),'Taniec':()=>dancePool(),'Instrumenty':()=>instrumentsPool(),'Kolekcjonerstwo':()=>collectingPool(),
'Zagadki liczbowe':()=>mathPool(false),'Spostrzegawczość':()=>logicPool(),'Pamięć i skojarzenia':()=>quizMixPool(),'Szyfry i kody':()=>networkPool(),'Rebusy i gry słowne':()=>polishLangPool(),'Test IQ':()=>logicPool(),'Szybkie liczenie':()=>mathPool(true),'Ciekawostki mózgu':()=>bodyPool(),
'Wydarzenia roku':()=>eventsPool(EVENTS.filter(e=>/^\d+$/.test(e[1]))),'Internet i memy':()=>[...internetTermsPool(),...socialPool()],'Znane marki':()=>startupsPool(),'Wynalazki XXI wieku':()=>techDevicesPool(),'Klimat i Ziemia':()=>[...ecologyPool(),...weatherPool()],'Kosmos i podróże':()=>[...cosmosPool(),...sampleN(travelPool(),60)],'Sportowe gwiazdy':()=>[...celebritiesPool(),...polishSportPool()],'Polska współczesna':()=>polandPool()
};
const GROUP_POOL_BUILDERS={};
['Geografia','Nauka','Historia','Kultura','Sport','Lifestyle','Rozrywka','Przyroda','Cyfrowy świat','Wiedza ogólna','Miejsca','Hobby','Łamigłówki i umysł','Świat i współczesność'].forEach(g=>{GROUP_POOL_BUILDERS[g]=()=>categories.filter(c=>c.group===g).flatMap(c=>{const b=CATEGORY_POOL_BUILDERS[c.name];return b?b():[]})});
function getQuestionPool(category){
  let pool=[];
  const builder=CATEGORY_POOL_BUILDERS[category.name]||GROUP_POOL_BUILDERS[category.group];
  if(builder)pool=builder();
  if(questionSets[category.name])pool=[...pool,...handPool(questionSets[category.name])];
  if(!pool.length&&fallbackSets[category.group])pool=handPool(fallbackSets[category.group]);
  if(!pool.length)pool=handPool(questionSets['Wiedza ogólna']);
  if(pool.length<104){const gb=GROUP_POOL_BUILDERS[category.group];if(gb){try{if(!groupPoolCache[category.group])groupPoolCache[category.group]=dedupePool(gb());pool=[...pool,...sampleN(groupPoolCache[category.group],170)]}catch{}}}
  const cq=state.customQuestions?.[category.name];if(Array.isArray(cq)&&cq.length)pool=[...pool,...handPool(cq)];
  return dedupePool(pool);
}
const poolCountCache={};
const groupPoolCache={};
function getPoolCount(category){
  const key=category.id??category.name;
  if(!(key in poolCountCache)){try{poolCountCache[key]=getQuestionPool(category).length}catch{poolCountCache[key]=10}}
  return poolCountCache[key];
}
function drawQuestions(category,count,bucket){
  const pool=getQuestionPool(category);
  if(!state.seenQuestions||typeof state.seenQuestions!=='object')state.seenQuestions={};
  const key=category.name+'|'+(bucket||'solo');
  let seenArr=Array.isArray(state.seenQuestions[key])?state.seenQuestions[key]:[];
  const seenSet=new Set(seenArr);
  const shuffled=shuffleArr(pool);
  const selected=[];const usedTexts=new Set();
  const tryAdd=q=>{if(selected.length<count&&!usedTexts.has(q.text)&&!selected.includes(q)){selected.push(q);usedTexts.add(q.text)}};
  shuffled.filter(q=>!seenSet.has(q.text)).forEach(tryAdd);
  if(selected.length<count)shuffled.filter(q=>seenSet.has(q.text)).forEach(tryAdd);
  if(selected.length<count){for(const q of shuffled){if(selected.length>=count)break;if(!selected.includes(q))selected.push(q)}}
  const nextSeen=[...seenSet];
  selected.forEach(q=>{if(!nextSeen.includes(q.text))nextSeen.push(q.text)});
  const distinctTexts=new Set(pool.map(q=>q.text)).size;
  state.seenQuestions[key]=nextSeen.length>=distinctTexts?selected.map(q=>q.text):nextSeen.slice(-600);
  save();
  return selected;
}
function randomCategory(excludeId){
  const pool=activeCategories().length?activeCategories():categories;
  let c=randOf(pool),g=0;
  while(excludeId!==undefined&&c.id===excludeId&&g++<10)c=randOf(pool);
  return c;
}
function dailyCategory(){
  const day=new Date().toISOString().slice(0,10);
  let h=0;for(const ch of day)h=(h*31+ch.charCodeAt(0))>>>0;
  const ac=activeCategories();return ac[h%ac.length]||categories[0];
}

const defaultState={name:'Kuba',username:'kuba',points:0,played:0,correct:0,level:1,streak:0,allowRatings:true,allowComments:true,comments:[],ratings:[],history:[],quizIndex:0,correctNow:0,seenQuestions:{},duelWins:0,duelPlayed:0,googleConnected:false,hasPassword:false,config:{seconds:20,rounds:10}};
function readStorage(key,fallback){try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback}catch{return fallback}}
/* Konta lokalne (demo): administrator Kuba + konta graczy. Patrz loadAccounts(). */
let state={...defaultState,...readStorage('quizora-state',{})},sessionUser=readStorage('quizora-session',null),currentCategory=categories[0],currentQuestions=[],selected=null,timerId=null,seconds=20,quizKind='Trening',ratingGiven=0,duelMatch=null,duelPendingOpponent='SuperQuiz AI',duelAcceptTimer=null,quizFinished=false,totalQuestions=10,comboNow=0,maxCombo=0,lifelines={fifty:false,time:false,skip:false,revive:false},annDismissed=false,speedBonus=0,quizStartedAt=0,paused=false,favOnly=false,rankPeriod='all',lastResult=null;
if(state.name==='Aleksandra'||state.username==='aleksandra'){state.name='Kuba';state.username='kuba';}
const removedUsernames=['michal_krk','lena.quiz','spam_bot','aleksandra'];
state.comments=Array.isArray(state.comments)?state.comments.filter(c=>c&&!removedUsernames.includes(c.name)).map(c=>c.name==='Ty'?{...c,name:state.name}:c):[];
if(!state.seenQuestions||typeof state.seenQuestions!=='object')state.seenQuestions={};
if(!state.config||typeof state.config!=='object')state.config={seconds:20,rounds:10};
if(!Array.isArray(state.pendingQuestions))state.pendingQuestions=[];
if(!state.customQuestions||typeof state.customQuestions!=='object')state.customQuestions={};
if(state.perfectQuizzes===undefined)state.perfectQuizzes=0;
if(!state.lastRewardDate)state.lastRewardDate='';
if(!Array.isArray(state.claimableRewards))state.claimableRewards=[];
if(!Array.isArray(state.rewardHistory))state.rewardHistory=[];
if(!Array.isArray(state.friends))state.friends=[];if(!Array.isArray(state.blockedUsers))state.blockedUsers=[];if(!Array.isArray(state.redeemedPromo))state.redeemedPromo=[];if(!Array.isArray(state.favoriteCats))state.favoriteCats=[];if(!Array.isArray(state.recentCats))state.recentCats=[];
if(state.progressVersion!==3){state.points=0;state.played=0;state.correct=0;state.streak=0;state.history=[];state.perfectQuizzes=0;state.duelWins=0;state.duelPlayed=0;state.seenQuestions={};state.claimableRewards=[];state.rewardHistory=[];state.lastRewardDate='';state.friends=[];state.blockedUsers=[];state.redeemedPromo=[];state.progressVersion=3}
state.level=computeLevel(state.points);
if(state.duelWins===undefined)state.duelWins=8;if(state.duelPlayed===undefined)state.duelPlayed=12;
const isAdmin=()=>sessionUser?.role==='admin';
const canComment=()=>state.allowComments&&state.config?.profileComments!==false;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],save=()=>{localStorage.setItem('quizora-state',JSON.stringify(state));try{persistAccountProgress()}catch{}};
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2500)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderCategories(target,items){$(target).innerHTML=items.map(c=>`<button class="category-card" style="--tint:${c.tint}25" data-category="${c.id}"><span class="cat-icon">${c.icon}</span><div class="cat-name">${c.name}</div><div class="cat-meta">${getPoolCount(c)} pytań · ${c.plays.toLocaleString('pl-PL')} gier</div><span class="cat-arrow">↗</span><span data-action="fav-toggle" data-id="${c.id}" title="Ulubione" style="position:absolute;top:12px;right:38px;font-size:17px;color:${(state.favoriteCats||[]).includes(c.id)?'var(--gold)':'#5b6378'}">${(state.favoriteCats||[]).includes(c.id)?'★':'☆'}</span></button>`).join('')}
function renderComments(){
  $('#comments').innerHTML=state.comments.map((c,i)=>`<div class="comment"><b>${escapeHtml(c.name)}</b><p>${escapeHtml(c.text)}</p><button class="text-link" data-action="comment-like" data-index="${i}">❤️ ${c.likes||0}</button> <button class="text-link" data-action="comment-delete" data-index="${i}">🗑 Usuń</button></div>`).join('')||'<p class="sub">Brak komentarzy. Zostaw pierwszy!</p>';
  $('#newComment').style.display=canComment()?'block':'none';
  $$('[data-action="post-comment"]').forEach(b=>b.style.display=canComment()?'inline-flex':'none');
  const ratingField=$('#ratingField')||$('#ratingStars').closest('.field');
  if(ratingField)ratingField.style.display=state.allowRatings?'':'none';
  const commentField=$('#commentField');
  if(commentField)commentField.style.display=canComment()?'':'none';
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
function refreshHome(){state.level=computeLevel(state.points);renderCategories('#featuredCategories',[...activeCategories().filter(c=>(state.favoriteCats||[]).includes(c.id)),...activeCategories().filter(c=>!(state.favoriteCats||[]).includes(c.id))].slice(0,8));$('#homePlayed').textContent=state.played;$('#homePoints').textContent=state.points.toLocaleString('pl-PL');$('#homeLevel').textContent=state.level;$('#homeAccuracy').textContent=Math.round(state.correct/Math.max(1,state.played*10)*100)+'%';$('#sideName').textContent=state.name;$('#sideAvatar').textContent=state.name[0].toUpperCase();$('#sideLevel').textContent=state.level;$('#streak').textContent=state.streak;$('#bigAvatar').textContent=currentAccount()?.avatar||state.name[0].toUpperCase();$('#profileName').textContent=state.name;$('#profileTag').textContent='@'+state.username+(currentAccount()?.email?' · '+currentAccount().email:'')+' · Konto od maja 2025';$('#profileLevel').textContent=state.level;const prk=$('#profileRank');if(prk)prk.textContent=rankForLevel(state.level).name;const prg=xpProgress(state.points);const pb=$('#levelProgressBar');if(pb)pb.style.width=(prg.next?Math.round(prg.into/prg.next*100):100)+'%';const pt=$('#levelProgressText');if(pt)pt.textContent=prg.next?('Poziom '+prg.level+' · '+prg.into+'/'+prg.next+' pkt do poziomu '+(prg.level+1)):'Poziom maksymalny '+prg.level+' 🏆';const al=$('#adminUserLevel');if(al)al.textContent=state.level;const mr=$('#myRank');if(mr)mr.textContent='#1';$('#profilePoints').textContent=state.points.toLocaleString('pl-PL');$('#profileQuizzes').textContent=state.played;$('#statsPlayed').textContent=state.played;$('#statsCorrect').textContent=state.correct;$('#allowRatings').checked=state.allowRatings;$('#allowComments').checked=state.allowComments;const rl=$('#ratingLabel');if(rl)rl.textContent='Oceń '+state.name;renderComments();renderStats();const dw=$('#duelWins');if(dw){dw.textContent=state.duelWins??8;const dr=$('#duelWinrate');if(dr)dr.textContent=Math.round((state.duelWins??8)/Math.max(1,state.duelPlayed??12)*100)+'%'}const pdw=$('#profileDuelWins');if(pdw)pdw.textContent=state.duelWins||0;const gbd=$('#googleBadge');if(gbd)gbd.hidden=!state.googleConnected;applySessionToProfile();renderAchievements();updateBanners();renderRewards();renderPMs();renderFriends();renderMissions();renderRecentCats();applyTheme();refreshDuelUI();}
function renderStats(){let hs=[40,58,47,83,66,100,75];$('#chart').innerHTML=hs.map((n,i)=>`<div style="flex:1;height:${n}%;border-radius:8px 8px 3px 3px;background:${i===5?'linear-gradient(#c8f36a,#75b95b)':'linear-gradient(#a98bff,#6451a4)'};opacity:${i===5?1:.73};position:relative"><span style="position:absolute;top:-19px;left:50%;transform:translateX(-50%);font-size:9px;color:#b9bfd0">${[68,74,60,82,72,96,81][i]}%</span></div>`).join('');$('#bestCategories').innerHTML=['Wiedza ogólna','Geografia','Nauka','Historia'].map((n,i)=>`<div style="margin:14px 0"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:7px"><b>${n}</b><span style="color:var(--lime)">${[94,88,82,76][i]}%</span></div><div style="height:6px;border-radius:20px;background:#303549"><div style="height:100%;width:${[94,88,82,76][i]}%;background:var(--purple);border-radius:20px"></div></div></div>`).join('');$('#historyRows').innerHTML=state.history.map(r=>`<tr>${r.map(x=>`<td>${escapeHtml(x)}</td>`).join('')}</tr>`).join('');const lb=accounts.filter(a=>!a.hidden||(sessionUser&&a.nick===sessionUser.nick)).map(a=>{const isMe=!!(sessionUser&&a.nick===sessionUser.nick);return{nick:a.nick,pts:isMe?state.points:((a.progress?a.progress.points:a.points)||0),me:isMe,av:a.avatar||''}}).sort((x,y)=>y.pts-x.pts);$('#leaderboard').innerHTML=lb.map((u,i)=>`<div class="leader-row" data-action="view-user" data-user="${escapeHtml(u.nick)}" style="cursor:pointer"><span class="rank">${['🥇','🥈','🥉'][i]||i+1}</span><div class="avatar" style="width:34px;height:34px;font-size:12px">${escapeHtml(u.av||u.nick[0].toUpperCase())}</div><div class="leader-name">${escapeHtml(u.nick)}${u.me?' <span class="badge-soft">Ty</span>':''}</div><div class="leader-score">${Math.round(u.pts*(rankPeriod==='week'?0.25:rankPeriod==='month'?0.6:1)).toLocaleString('pl-PL')} pkt</div></div>`).join('');const mrk=$('#myRank');if(mrk){const ix=lb.findIndex(x=>x.me);mrk.textContent=ix>=0?'#'+(ix+1):'—';const prp=$('#profileRankPos');if(prp)prp.textContent=ix>=0?'#'+(ix+1):'—'}$('#adminCategories').innerHTML=categories.map(c=>{const act=isCatActive(c);return `<tr><td>${c.icon} ${escapeHtml(c.name)}${c.custom?' <span class="badge-soft">nowa</span>':''}</td><td>${getPoolCount(c)}</td><td>PL</td><td>${act?'<span class="online-pill">● Aktywna</span>':'<span style="color:var(--pink)">Wyłączona</span>'}</td><td><button class="text-link" data-action="category-edit" data-id="${c.id}">Edytuj</button> <button class="text-link" data-action="category-toggle" data-id="${c.id}">${act?'Wyłącz':'Włącz'}</button>${c.custom?` <button class="text-link" data-action="category-delete" data-id="${c.id}">Usuń</button>`:''}</td></tr>`}).join('');$('#adminCategory').innerHTML=activeCategories().map(c=>`<option>${escapeHtml(c.name)}</option>`).join('')}
function setFor(category){return questionSets[category.name]||fallbackSets[category.group]||questionSets['Wiedza ogólna'];}
fallbackSets['Geografia']=questionSets.Geografia;fallbackSets['Nauka']=questionSets.Nauka;fallbackSets['Historia']=questionSets.Historia;fallbackSets['Sport']=questionSets['Piłka nożna'];fallbackSets['Kultura']=questionSets.Kino;fallbackSets['Wiedza ogólna']=questionSets['Wiedza ogólna'];
function navigate(view){if(view==='admin'&&!isAdmin()){toast('Brak dostępu do tej sekcji.');view='profile'}$$('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+view));$$('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===view));const label={home:'Start',categories:'Kategorie',duel:'Pojedynek',stats:'Statystyki',ranking:'Ranking',profile:'Profil',admin:'Panel admina',quiz:'Quiz'};$('#crumbTitle').textContent=label[view]||view;if(view==='categories')renderAllCategories();if(view==='admin')renderAdmin();window.scrollTo({top:0,behavior:'smooth'})}
function renderAllCategories(){let q=$('#categorySearch').value.toLowerCase(),sort=$('#categorySort').value;let list=activeCategories().filter(c=>c.name.toLowerCase().includes(q)||c.group.toLowerCase().includes(q));if(favOnly)list=list.filter(c=>(state.favoriteCats||[]).includes(c.id));const gf=$('#categoryGroupFilter')?.value;if(gf&&gf!=='all')list=list.filter(c=>c.group===gf);if(sort==='az')list.sort((a,b)=>a.name.localeCompare(b.name,'pl'));else if(sort==='new')list=[...list].reverse();else list.sort((a,b)=>b.plays-a.plays);$('#categoryCount').textContent=`${list.length} kategorii`;renderCategories('#allCategories',list)}
function startQuiz(category,kind='Trening',opts={}){if(state.config?.maintenance==='Włączony'&&!isAdmin()){toast('Tryb konserwacji: gra jest chwilowo niedostępna.');return}if(state.config?.allowGuests===false&&!sessionUser){toast('Zaloguj się, aby grać.');navigate('profile');return}if(!category)category=randomCategory();currentCategory=category;quizKind=kind;state.recentCats=[category.id,...(state.recentCats||[]).filter(id=>id!==category.id)].slice(0,8);const count=opts.duel?10:(state.config?.rounds||10);currentQuestions=drawQuestions(category,count,opts.duel?'duel':'solo');totalQuestions=currentQuestions.length||count;quizFinished=false;comboNow=0;maxCombo=0;lifelines={fifty:false,time:false,skip:false,revive:false};speedBonus=0;quizStartedAt=Date.now();paused=false;state.quizIndex=0;state.correctNow=0;selected=null;$('#quizMode').textContent=opts.duel&&duelMatch?`POJEDYNEK 1V1 · SERIA ${duelMatch.series}`:kind.toUpperCase();navigate('quiz');showQuestion()}
function startQuestionTimer(){clearInterval(timerId);timerId=setInterval(()=>{seconds--;$('#timer').textContent=seconds;if(seconds<=0){clearInterval(timerId);if(selected===null&&!paused){selected=-1;markAnswer()}}},1000)}
function showQuestion(){clearInterval(timerId);selected=null;seconds=state.config?.seconds||20;let q=currentQuestions[state.quizIndex];if(!q){finishQuiz();return}$('#quizCategory').textContent=`${currentCategory.icon} ${currentCategory.name}`;$('#questionCount').textContent=`${state.quizIndex+1} / ${totalQuestions}`;$('#questionText').textContent=q.text;$('#progressBar').style.width=`${state.quizIndex/Math.max(1,totalQuestions)*100}%`;$('#timer').textContent=seconds;$('#answerFeedback').textContent='Wybierz jedną odpowiedź';const cb=$('#comboBadge');if(cb)cb.hidden=true;const rb=$('#reviveBtn');if(rb)rb.hidden=true;const pb2=$('#pauseBtn');if(pb2){pb2.style.display=quizKind.startsWith('Pojedynek')?'none':'';pb2.textContent='⏸ Pauza'}const lf=$('#lifelines');if(lf){lf.style.display=quizKind.startsWith('Pojedynek')?'none':'flex';$$('#lifelines [data-action]').forEach(b=>{b.disabled=!!lifelines[b.dataset.action.replace('life-','')]})}$('#nextQuestion').disabled=true;$('#nextQuestion').textContent=state.quizIndex===totalQuestions-1?'Zobacz wynik':'Następne →';$('#answers').innerHTML=q.choices.map((a,i)=>`<button class="answer" data-answer="${i}"><span class="badge-soft" style="margin-right:9px">${String.fromCharCode(65+i)}</span>${escapeHtml(a)}</button>`).join('');startQuestionTimer()}
function markAnswer(){let q=currentQuestions[state.quizIndex];$$('.answer').forEach((el,i)=>{el.disabled=true;if(i===q.answer)el.classList.add('correct');if(i===selected&&i!==q.answer)el.classList.add('wrong')});if(selected===q.answer){state.correctNow++;comboNow++;if(comboNow>maxCombo)maxCombo=comboNow;playTone(880,.15);if(state.vibrationOn!==false&&navigator.vibrate)navigator.vibrate(30);const cb2=$('#comboBadge');if(cb2&&comboNow>=2){cb2.hidden=false;cb2.textContent='🔥 Seria x'+comboNow}const speedy=state.config?.speedBonusEnabled!==false&&(state.config?.seconds||20)-seconds<=5;if(speedy)speedBonus+=10;$('#answerFeedback').textContent=`Poprawna odpowiedź! +${state.config?.pointsPerCorrect||100} pkt${comboNow>=2?' · Seria x'+comboNow+' 🔥':''}${speedy?' · +10 za szybkość ⚡':''}`;$('#answerFeedback').style.color='var(--lime)'}else{comboNow=0;playTone(220,.18,'square');const cb3=$('#comboBadge');if(cb3)cb3.hidden=true;if(!lifelines.revive&&!quizKind.startsWith('Pojedynek')&&selected!==-1){const rb2=$('#reviveBtn');if(rb2)rb2.hidden=false}$('#answerFeedback').textContent=selected===-1?'Czas minął!':'Nie tym razem — dobra odpowiedź jest zaznaczona.';$('#answerFeedback').style.color='var(--pink)'}$('#nextQuestion').disabled=false}
function finishQuiz(){
  if(quizFinished)return;
  quizFinished=true;
  clearInterval(timerId);
  const score=state.correctNow;
  const ppc=state.config?.pointsPerCorrect||100;const earned=score*ppc+(totalQuestions>0&&score===totalQuestions?200:0)+(maxCombo>=3&&state.config?.comboEnabled!==false?50*(maxCombo-2):0)+(state.config?.speedBonusEnabled!==false?speedBonus:0);if(totalQuestions>0&&score===totalQuestions)state.perfectQuizzes=(state.perfectQuizzes||0)+1;
  const lvlBefore=state.level||1;state.points+=earned;state.played++;state.correct+=score;
  state.level=computeLevel(state.points);
  if(score===totalQuestions&&totalQuestions>0)addClaimable('Perfekcyjna runda',state.config?.perfectReward||300);
  if(state.level>lvlBefore)addClaimable('Poziom '+state.level,(state.config?.levelReward||150)*(state.level-lvlBefore));bumpMission('play',1);bumpMission('correct',score);if(score===totalQuestions&&totalQuestions>0)bumpMission('perfect',1);bumpMission('points',earned);
  const trophy=totalQuestions&&score/totalQuestions>=0.7;const quizSecs=Math.max(0,Math.round((Date.now()-quizStartedAt)/1000));lastResult={score,total:totalQuestions,earned,cat:currentCategory.name};
  if(duelMatch&&quizKind.startsWith('Pojedynek')){
    const opponentScore=currentQuestions.reduce(acc=>acc+(Math.random()<0.62?1:0),0);
    const wonSeries=score>opponentScore;if(wonSeries)bumpMission('duelwin',1);
    duelMatch.playerTotal+=score;duelMatch.opponentTotal+=opponentScore;
    state.duelPlayed=(state.duelPlayed||0)+1;if(wonSeries)state.duelWins=(state.duelWins||0)+1;
    const finishedSeries=duelMatch.series;
    const pickerLabel=duelMatch.currentPicker==='inviter'?'Ty (zapraszający)':duelMatch.opponent+' (zaproszony)';
    const opp=duelMatch.opponent,pTotal=duelMatch.playerTotal,oTotal=duelMatch.opponentTotal;
    duelMatch.series++;
    duelMatch.nextPicker=duelMatch.currentPicker==='inviter'?'invited':'inviter';
    const nextLabel=duelMatch.nextPicker==='inviter'?`Ty wybierasz kategorię serii ${duelMatch.series}`:`${opp} wybiera kategorię serii ${duelMatch.series}`;
    state.history.unshift([currentCategory.name,`Pojedynek seria ${finishedSeries}`,`${score} : ${opponentScore}`,'Teraz']);
    state.history=state.history.slice(0,12);save();syncProgressToApi();refreshHome();
    showModal(`<div class="close-row"><div><div style="font-size:45px">${wonSeries?'🏆':'⚔️'}</div><h2>Seria ${finishedSeries} zakończona</h2><p class="sub">Kategoria: ${escapeHtml(currentCategory.name)} · Wybrał: ${escapeHtml(pickerLabel)}</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div style="background:#111521;border-radius:17px;padding:20px;text-align:center;margin:15px 0"><div style="font:700 30px 'Space Grotesk'">Ty <span style="color:var(--lime)">${score}</span> : <span style="color:var(--pink)">${opponentScore}</span> ${escapeHtml(opp)}</div><div class="sub" style="margin-top:8px">Wynik meczu: ${pTotal} : ${oTotal} · +${earned} punktów wiedzy</div><div class="sub" style="margin-top:4px">Następna seria: ${escapeHtml(nextLabel)}</div></div><button class="btn btn-primary" style="width:100%" data-action="duel-next-series">Dalej →</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="duel-end-match">Zakończ mecz</button>`);
    refreshDuelUI();
    return;
  }
  let result=`${score} / ${totalQuestions}`;
  state.history.unshift([currentCategory.name,quizKind,result,'Teraz']);
  state.history=state.history.slice(0,12);save();syncProgressToApi();refreshHome();
  showModal(`<div class="close-row"><div><div style="font-size:45px">${trophy?'🏆':'✨'}</div><h2>${trophy?'Świetny wynik!':'Dobra robota!'}</h2><p class="sub">Ukończono: ${escapeHtml(currentCategory.name)}</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div style="background:#111521;border-radius:17px;padding:20px;text-align:center;margin:15px 0"><div style="font:700 40px 'Space Grotesk';color:var(--lime)">${score}<span class="sub"> / ${totalQuestions}</span></div><div class="sub">+${earned} punktów wiedzy · ⏱ ${Math.floor(quizSecs/60)}:${String(quizSecs%60).padStart(2,'0')} min</div></div><button class="btn btn-primary" style="width:100%" data-action="again">Zagraj ponownie →</button><button class="btn btn-purple" style="width:100%;margin-top:8px" data-action="next-random">🎲 Następna losowa kategoria</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="share-result">⧉ Udostępnij wynik</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="close-modal">Wróć do startu</button>`);
}
function showModal(html){$('#modalContent').innerHTML=html;$('#modal').classList.add('show')}
function closeModal(){$('#modal').classList.remove('show');$('#modalContent').innerHTML=''}
function editProfile(){showModal(`<div class="close-row"><div><h2>Edytuj profil</h2><p class="sub">Zmień swoje dane i ustaw hasło.</p></div><button class="icon-btn" data-action="close-modal">×</button></div><div class="field"><label>Nick</label><input id="editName" value="${escapeHtml(state.name)}" maxlength="20"></div><div class="field"><label for="editEmail">E-mail</label><input id="editEmail" type="email" value="${escapeHtml(currentAccount()?.email||'')}" placeholder="twoj@email.pl"></div><div class="field"><label for="editAvatar">Awatar</label><select id="editAvatar">${['','🦊','🐺','🦉','🐲','👾','🤖','🐼','🦁','⚽','🎮'].map(a=>`<option value="${a}"${(currentAccount()?.avatar||'')===a?' selected':''}>${a||'Litera nicku'}</option>`).join('')}</select></div><div class="field"><label>Ustaw hasło (opcjonalnie)</label><input id="editPassword" type="password" placeholder="Minimum 8 znaków"></div><p class="sub" style="font-size:10px">W tej wersji demonstracyjnej hasło nie jest zapisywane — formularz je tylko sprawdza. W prawdziwej aplikacji wymagany jest bezpieczny serwer.</p><button class="btn btn-primary" style="width:100%" data-action="save-profile">Zapisz zmiany</button>`)}
function resetMatchButton(){let btn=$('#matchButton');if(btn){btn.disabled=false;btn.textContent='⚔ Znajdź przeciwnika'}}
function refreshDuelUI(){const b=$('#duelContinueBtn');if(b){b.hidden=!duelMatch;if(duelMatch)b.textContent=`▶ Kontynuuj mecz · seria ${duelMatch.series}`}}
function startDuelSeries(category){
  if(!duelMatch)return;
  duelMatch.currentPicker=duelMatch.nextPicker;
  closeModal();
  startQuiz(category,'Pojedynek 1v1',{duel:true});
}
function openDuelCategoryPicker(){
  if(!duelMatch)return;
  resetMatchButton();
  if(duelMatch.nextPicker==='invited'){
    const cat=randomCategory(currentCategory?.id);
    duelMatch.pendingCategoryId=cat.id;
    showModal(`<div class="close-row"><div><div style="font-size:38px">🎲</div><h2>${escapeHtml(duelMatch.opponent)} wybiera kategorię</h2><p class="sub">Zaproszony gracz wybrał kategorię serii ${duelMatch.series}:</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="card" style="text-align:center;font:700 22px 'Space Grotesk';margin:16px 0;color:var(--lime)">${cat.icon} ${escapeHtml(cat.name)}</div><button class="btn btn-primary" style="width:100%" data-action="duel-start-pending">Rozpocznij serię ${duelMatch.series} →</button>`);
  }else{
    const pre=randomCategory();
    showModal(`<div class="close-row"><div><div style="font-size:38px">🎲</div><h2>Wybierz kategorię serii ${duelMatch.series}</h2><p class="sub">Jako zapraszający wybierasz kategorię. Przeciwnik zaakceptował zaproszenie.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="field"><label for="duelCategorySelect">Kategoria serii ${duelMatch.series}</label><select id="duelCategorySelect">${activeCategories().map(c=>`<option value="${c.id}"${c.id===pre.id?' selected':''}>${c.icon} ${escapeHtml(c.name)} (${getPoolCount(c)} pytań)</option>`).join('')}</select></div><button class="btn btn-ghost" style="width:100%;margin-bottom:8px" data-action="duel-random-category">🎲 Losuj kategorię</button><button class="btn btn-primary" style="width:100%" data-action="duel-confirm-category">Rozpocznij serię ${duelMatch.series} →</button>`);
  }
}
function inviteDuelPlayer(opponent='SuperQuiz AI'){
  if(state.config?.onlineDuels===false){toast('Pojedynki online są wyłączone w panelu administratora.');return}
  duelPendingOpponent=opponent;
  duelMatch={opponent,inviter:state.name,invited:opponent,series:1,currentPicker:'inviter',nextPicker:'inviter',pendingCategoryId:null,playerTotal:0,opponentTotal:0};
  refreshDuelUI();
  showModal(`<div class="close-row"><div><div style="font-size:38px">✉️</div><h2>Zaproszenie wysłane</h2><p class="sub">Oczekiwanie na akceptację gracza: ${escapeHtml(opponent)}…</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><button class="btn btn-primary" style="width:100%" disabled>⏳ Oczekiwanie na akceptację…</button><p class="sub" style="font-size:11px;margin-top:10px">To demonstracja lokalna: przeciwnik (AI) odpowiada automatycznie.</p>`);
  clearTimeout(duelAcceptTimer);
  duelAcceptTimer=setTimeout(()=>{if(!duelMatch)return;toast(`${opponent} zaakceptował zaproszenie!`);openDuelCategoryPicker()},1300);
}
function beginMatch(opponent='SuperQuiz AI'){
  if(state.config?.onlineDuels===false){toast('Pojedynki online są wyłączone w panelu administratora.');return}
  duelPendingOpponent=opponent;
  let btn=$('#matchButton');if(btn){btn.disabled=true;btn.textContent='⏳ Szukamy przeciwnika...'}
  setTimeout(()=>{resetMatchButton();showModal(`<div class="close-row"><div><div style="font-size:38px">⚔️</div><h2>Rywal znaleziony!</h2><p class="sub">${escapeHtml(opponent)} · Poziom 5</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div style="display:flex;justify-content:center;align-items:center;gap:25px;padding:22px;background:#111521;border-radius:17px;margin:17px 0"><div style="text-align:center"><div class="avatar" style="margin:auto">${escapeHtml(state.name[0]||'?')}</div><p class="sub">Ty (zapraszający)</p></div><b style="color:var(--pink)">VS</b><div style="text-align:center"><div class="avatar" style="margin:auto;background:linear-gradient(130deg,#7ce6dd,#a98bff)">${escapeHtml(opponent[0].toUpperCase())}</div><p class="sub">${escapeHtml(opponent)} (zapraszany)</p></div></div><p class="sub" style="text-align:center;font-size:11px">Po akceptacji zaproszenia to Ty jako zapraszający wybierzesz pierwszą kategorię.</p><button class="btn btn-primary" style="width:100%" data-action="duel-invite-player">✉ Wyślij zaproszenie</button>`)},1200);
}
function endDuelMatch(){
  if(!duelMatch)return;
  const opp=duelMatch.opponent,pTotal=duelMatch.playerTotal,oTotal=duelMatch.opponentTotal;
  if(pTotal>oTotal)addClaimable('Wygrany pojedynek',state.config?.duelWinReward||250);
  duelMatch=null;refreshDuelUI();
  const verdict=pTotal>oTotal?'🏆 Wygrywasz mecz!':pTotal<oTotal?'🤝 Przegrywasz mecz':'🤝 Remis w meczu';
  showModal(`<div class="close-row"><div><div style="font-size:45px">${pTotal>oTotal?'🏆':'⚔️'}</div><h2>${verdict}</h2><p class="sub">Koniec meczu z graczem: ${escapeHtml(opp)}</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div style="background:#111521;border-radius:17px;padding:20px;text-align:center;margin:15px 0"><div style="font:700 34px 'Space Grotesk'">Ty ${pTotal} : ${oTotal} ${escapeHtml(opp)}</div></div><button class="btn btn-primary" style="width:100%" data-action="matchmaking">⚔ Znajdź kolejnego przeciwnika</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="close-modal">Zamknij</button>`);
}
function switchAdminTab(tab){
  if(!isAdmin()){toast('Brak uprawnień administratora.');return;}
  $$('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  $$('.admin-pane').forEach(p=>{p.style.display=p.id==='admin-'+tab?'block':'none'});
}
function renderAuthUI(){
  const admin=isAdmin();
  const navBtn=$('#adminNavBtn');if(navBtn)navBtn.hidden=!admin;
  const logoutBtn=$('#profileLogoutBtn');if(logoutBtn)logoutBtn.hidden=false;const ieb=$('#impersonateExitBtn');if(ieb)ieb.hidden=!localStorage.getItem('quizora-impersonate');
  const badge=$('#adminRoleBadge');if(badge)badge.hidden=!admin;
  const sessionName=$('#adminSessionName');if(sessionName)sessionName.textContent=admin?sessionUser.nick:'—';
}
function renderAdmin(){
  if(!isAdmin())return;
  renderAuthUI();
  renderStats();renderAdminUsers();
  const ct=$('#cfgTime'),cr=$('#cfgRounds');if(ct)ct.value=state.config?.seconds||20;if(cr)cr.value=state.config?.rounds||10;const cd=$('#cfgDuels'),cg=$('#cfgRegistration'),cc=$('#cfgComments'),ca=$('#cfgAppName'),cm=$('#cfgMaintenance');if(cd)cd.checked=state.config?.onlineDuels!==false;if(cg)cg.checked=state.config?.registration!==false;if(cc)cc.checked=state.config?.profileComments!==false;if(ca)ca.value=state.config?.appName||'Quizora';if(cm)cm.value=state.config?.maintenance||'Wyłączony';const cgu=$('#cfgGuests'),cp=$('#cfgPoints'),cdr=$('#cfgDaily'),can=$('#cfgAnnouncement');if(cgu)cgu.checked=state.config?.allowGuests!==false;const cps=$('#cfgPlayerSearch');if(cps)cps.checked=state.config?.playerSearchEnabled!==false;const cpf=$('#cfgProfanity'),cfc=$('#cfgCombo'),cfs=$('#cfgSpeed'),cfm=$('#cfgMissions'),cmc=$('#cfgMaxChat');if(cpf)cpf.checked=state.config?.profanityFilter===true;if(cfc)cfc.checked=state.config?.comboEnabled!==false;if(cfs)cfs.checked=state.config?.speedBonusEnabled!==false;if(cfm)cfm.checked=state.config?.missionsEnabled!==false;if(cmc)cmc.value=state.config?.maxChatLength||500;if(cp)cp.value=state.config?.pointsPerCorrect||100;if(cdr)cdr.value=state.config?.dailyReward||200;if(can)can.value=state.config?.announcement||'';switchAdminTab($$('[data-tab].active')[0]?.dataset.tab||'config');
}
function hashPassword(pw){let h1=0xdeadbeef^pw.length,h2=0x41c6ce57^pw.length;for(let i=0;i<pw.length;i++){const ch=pw.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0')}
function loadAccounts(){let a=readStorage('quizora-accounts',null);if(!Array.isArray(a))a=[];if(!a.some(x=>x&&typeof x.nick==='string'&&x.nick.toLowerCase()==='kuba'))a.unshift({nick:'Kuba',passHash:hashPassword('123456'),role:'admin',created:'2025-05'});return a}
function saveAccounts(a){localStorage.setItem('quizora-accounts',JSON.stringify(a))}
let accounts=loadAccounts();saveAccounts(accounts);
function findAccount(nick){const n=String(nick||'').trim().toLowerCase();return accounts.find(a=>a&&typeof a.nick==='string'&&a.nick.toLowerCase()===n)||null}
function detectIp(){try{const ctl=('AbortController' in window)?new AbortController():null;const t=ctl?setTimeout(()=>ctl.abort(),2500):null;return fetch('https://api.ipify.org?format=json',{signal:ctl?ctl.signal:undefined}).then(r=>r.json()).then(j=>{if(t)clearTimeout(t);return j.ip||null}).catch(()=>null)}catch{return Promise.resolve(null)}}
function rememberIp(nick){detectIp().then(ip=>{const a=findAccount(nick);if(a&&(ip||a.ip)){a.ip=ip||a.ip;a.lastLogin=new Date().toISOString().slice(0,16).replace('T',' ');saveAccounts(accounts);if(isAdmin())renderAdminUsers()}})}
if(sessionUser){const acc0=findAccount(sessionUser.nick);if(acc0)sessionUser.role=acc0.role;else sessionUser=null}
function setAuthError(msg){const e=$('#authError');if(e)e.textContent=msg||''}
function applySessionToProfile(){
  const logged=!!sessionUser;
  const out=$('#profileLoggedOut'),inn=$('#profileLoggedIn');
  if(out)out.hidden=logged;
  if(inn)inn.hidden=!logged;
  const sn=$('#sideName'),sa=$('#sideAvatar');
  if(sn)sn.textContent=logged?sessionUser.nick:'Gość';
  if(sa)sa.textContent=logged?(currentAccount()?.avatar||(sessionUser.nick[0]||'?').toUpperCase()):'?';
}
function renderAdminUsers(){
  const tb=$('#adminUsersRows');if(!tb)return;const admQ=($('#adminUserSearch')?.value||'').trim().toLowerCase();
  tb.innerHTML=accounts.filter(a=>!admQ||a.nick.toLowerCase().includes(admQ)||(a.email||'').toLowerCase().includes(admQ)||(a.ip||'').includes(admQ)).map(a=>`<tr><td>${escapeHtml(a.nick)}${sessionUser&&a.nick===sessionUser.nick?' <span class="badge-soft">Ty</span>':''}</td><td>${escapeHtml(a.email||'—')}</td><td>${escapeHtml(a.ip||'—')}</td><td>${a.role==='admin'?'<span class="badge-soft">Administrator</span>':'<span class="badge-soft">Gracz</span>'}</td><td>${sessionUser&&a.nick===sessionUser.nick?state.level:'—'}</td><td>${a.status==='banned'?'<span style="color:var(--pink)">Zablokowane</span>':'<span class="online-pill">● Aktywne</span>'}</td><td><button class="text-link" data-action="user-action" data-user="${escapeHtml(a.nick)}">Zarządzaj</button></td></tr>`).join('');
  const pq=$('#pendingQCount');if(pq)pq.textContent='W kolejce pytań: '+(state.pendingQuestions?.length||0);const uc=$('#adminUsersCount');if(uc)uc.textContent=accounts.length;const oc=$('#adminOnlineCount');if(oc)oc.textContent=sessionUser?1:0;const cc2=$('#adminCatsCount');if(cc2)cc2.textContent=activeCategories().length;const qc3=$('#adminQuestionsCount');if(qc3)qc3.textContent=activeCategories().reduce((sm,c)=>sm+getPoolCount(c),0).toLocaleString('pl-PL');renderModeration();renderAudit();renderSentPMs();renderAdminNotifs();renderRewardsAdmin();renderPromosAdmin();renderCustomQuestions();
}
function renderModeration(){
  const el=$('#moderationList');if(!el)return;
  const items=state.pendingQuestions||[];
  el.innerHTML=items.length?items.map((q,i)=>`<div class="leader-row"><span style="font-size:21px">❔</span><div style="flex:1"><div class="leader-name">${escapeHtml(q.text)}</div><div class="sub">Kategoria: ${escapeHtml(q.category||'—')}</div></div><button class="btn btn-ghost" data-action="mod-approve" data-index="${i}">Zatwierdź</button><button class="btn btn-danger" data-action="mod-delete" data-index="${i}">Odrzuć</button></div>`).join(''):'<p class="sub" style="margin:0">Brak zgłoszeń do moderacji.</p>';
}
function currentAccount(){return sessionUser?findAccount(sessionUser.nick):null}
const PROGRESS_KEYS=['points','played','correct','level','streak','history','perfectQuizzes','duelWins','duelPlayed','seenQuestions','claimableRewards','rewardHistory','lastRewardDate','friends','blockedUsers','redeemedPromo','showEmail','soundOn','vibrationOn','dailyMissions','allowComments','allowRatings','favoriteCats','recentCats','lightTheme','largeText','reduceMotion','rewardStreak'];
function applyAccountProgress(acc){
  const src=(acc&&acc.progress)||{};
  let any=false;
  PROGRESS_KEYS.forEach(k=>{if(src[k]!==undefined){state[k]=src[k];any=true}});
  if(!any){state.points=0;state.played=0;state.correct=0;state.streak=0;state.history=[];state.perfectQuizzes=0;state.duelWins=0;state.duelPlayed=0;state.seenQuestions={};state.claimableRewards=[];state.rewardHistory=[];state.lastRewardDate='';state.friends=[];state.blockedUsers=[];state.redeemedPromo=[];state.favoriteCats=[];state.recentCats=[];state.rewardStreak=0}
  state.level=computeLevel(state.points);
}
function persistAccountProgress(){
  const acc=currentAccount();if(!acc)return;
  acc.progress={};PROGRESS_KEYS.forEach(k=>{acc.progress[k]=state[k]});
  saveAccounts(accounts);
}
function audit(action,detail){try{let log=readStorage('quizora-audit',[]);if(!Array.isArray(log))log=[];log.unshift({t:new Date().toISOString().slice(0,16).replace('T',' '),action:String(action),detail:String(detail||'')});log=log.slice(0,100);localStorage.setItem('quizora-audit',JSON.stringify(log))}catch{}}
function renderAudit(){const el=$('#auditList');if(!el)return;const log=readStorage('quizora-audit',[]);el.innerHTML=Array.isArray(log)&&log.length?log.map(x=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${escapeHtml(x.action)}</div><div class="sub">${escapeHtml(x.detail||'')} · ${escapeHtml(x.t||'')}</div></div></div>`).join(''):'<p class="sub" style="margin:0">Brak wpisów w dzienniku.</p>';const er=$('#errorLogList');if(er){const elog=readStorage('quizora-error-log',[]);er.innerHTML=Array.isArray(elog)&&elog.length?elog.map(x=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${escapeHtml(x.msg)}</div><div class="sub">${escapeHtml(x.t||'')}</div></div></div>`).join(''):'<p class="sub">Brak zarejestrowanych błędów.</p>'}}
function updateBanners(){
  const mb=$('#maintenanceBanner');if(mb)mb.hidden=!(state.config?.maintenance==='Włączony'&&!isAdmin());
  const ab=$('#announcementBanner');const txt=(state.config?.announcement||'').trim();
  if(ab){ab.hidden=!txt||annDismissed;const at=$('#announcementText');if(at)at.textContent=txt}
  const drb=$('#dailyRewardBtn');if(drb){const claimed=state.lastRewardDate===new Date().toISOString().slice(0,10);drb.disabled=claimed;drb.textContent=claimed?'Odebrano dziś ✓':'Odbierz nagrodę →';const drt=$('#dailyRewardText');if(drt)drt.textContent=(claimed?'Dzisiejsza nagroda już odebrana':'Odbierz '+(state.config?.dailyReward||200)+' punktów za dzisiejszą wizytę')+((state.rewardStreak||0)>1?' · seria '+state.rewardStreak+' dni 🔥':'')}
}
function renderAchievements(){
  const row=$('#achievementsRow');if(!row)return;
  const defs=[['🌱',state.played>=1,'Pierwszy quiz'],['🎯',state.correct>=10,'10 poprawnych odpowiedzi'],['🔥',state.streak>=3,'Seria 3 dni'],['💎',state.points>=1000,'1000 punktów'],['🏆',state.played>=10,'10 quizów'],['✨',(state.perfectQuizzes||0)>=1,'Perfekcyjna runda'],['⚔️',(state.duelWins||0)>=1,'Wygrany pojedynek'],['💬',(state.comments?.length||0)>=1,'Pierwszy komentarz'],['📜',(state.history?.length||0)>=5,'5 rund w historii'],['🧠',state.played>=25,'25 quizów'],['💯',state.correct>=100,'100 poprawnych odpowiedzi'],['👑',state.points>=3000,'3000 punktów']];
  row.innerHTML=defs.map(d=>`<span title="${d[2]}" style="${d[1]?'':'filter:grayscale(1);opacity:.35'}">${d[0]}</span>`).join('');
  const c=$('#achCount');if(c)c.textContent=defs.filter(d=>d[1]).length+' z '+defs.length+' odznak zdobytych';
}
const DEFAULT_RANKS=[{level:1,name:'Nowicjusz'},{level:5,name:'Uczeń'},{level:10,name:'Adept'},{level:20,name:'Weteran'},{level:35,name:'Ekspert'},{level:50,name:'Mistrz'},{level:70,name:'Wielki Mistrz'},{level:90,name:'Legenda'},{level:100,name:'Ikona'}];
function levelConfig(){const ls=state.config?.levelSystem||{};return{base:ls.base||80,growth:ls.growth||4,max:Math.min(100,Math.max(10,ls.max||100))}}
function xpForNext(level){const cfg=levelConfig();if(level>=cfg.max)return Infinity;return Math.max(10,Math.round(cfg.base*Math.pow(1+cfg.growth/100,level-1)))}
function computeLevel(xp){const cfg=levelConfig();let lvl=1,rem=Math.max(0,xp||0);while(lvl<cfg.max){const need=xpForNext(lvl);if(rem<need)break;rem-=need;lvl++}return lvl}
function xpProgress(xp){const cfg=levelConfig();let lvl=1,rem=Math.max(0,xp||0);while(lvl<cfg.max){const need=xpForNext(lvl);if(rem<need)break;rem-=need;lvl++}return{level:lvl,into:rem,next:lvl>=cfg.max?0:xpForNext(lvl)}}
function rankForLevel(level){const ranks=(state.config?.ranks&&state.config.ranks.length)?state.config.ranks:DEFAULT_RANKS;let r=ranks[0]||{level:1,name:'Nowicjusz'};for(const x of ranks){if(level>=x.level)r=x}return r}
function addClaimable(type,amount){if(!Array.isArray(state.claimableRewards))state.claimableRewards=[];state.claimableRewards.unshift({id:'r'+Date.now()+Math.floor(Math.random()*99999),type:String(type),amount:Math.round(amount)||0,ts:new Date().toISOString().slice(0,16).replace('T',' ')});save()}
function syncLevel(){const old=state.level||1;const nl=computeLevel(state.points);state.level=nl;if(nl>old){const amt=(state.config?.levelReward||150)*(nl-old);addClaimable('Poziom '+nl,amt);toast('Awans na poziom '+nl+'! Nagroda +'+amt+' pkt czeka w profilu.')}return nl}
function loadNotifs(){const n=readStorage('quizora-notifications',[]);return Array.isArray(n)?n:[]}
function saveNotifs(n){localStorage.setItem('quizora-notifications',JSON.stringify(n.slice(0,100)))}
function loadPMs(){const n=readStorage('quizora-messages',[]);return Array.isArray(n)?n:[]}
function savePMs(n){localStorage.setItem('quizora-messages',JSON.stringify(n.slice(0,200)))}
function unreadCount(){const reads=readStorage('quizora-notif-read',{});const nn=loadNotifs().filter(x=>!reads[x.id]).length;const pm=sessionUser?loadPMs().filter(m=>m.to===sessionUser.nick&&!m.read).length:0;return nn+pm}
function updateNotifDot(){const d=document.querySelector('.notif-dot');if(d)d.style.display=unreadCount()>0?'block':'none'}
function openNotifications(){
  const reads=readStorage('quizora-notif-read',{});
  const notifs=loadNotifs();
  const pms=sessionUser?loadPMs().filter(m=>m.to===sessionUser.nick):[];
  const items=[
    ...pms.map(m=>`<div class="leader-row"><span style="font-size:20px">✉️</span><div style="flex:1"><div class="leader-name">Wiadomość od ${escapeHtml(m.from||'Administrator')} ${m.read?'':'<span class="badge-soft">nowa</span>'}</div><div class="sub">${escapeHtml(m.text)} · ${escapeHtml(m.ts||'')}</div></div>${findAccount(m.from)?`<button class="btn btn-ghost" data-action="chat-open" data-user="${escapeHtml(m.from)}">💬 Czat</button>`:''}${m.read?'':`<button class="btn btn-ghost" data-action="pm-read" data-id="${m.id}">Przeczytane</button>`}</div>`),
    ...notifs.map(n=>`<div class="leader-row"><span style="font-size:20px">🔔</span><div style="flex:1"><div class="leader-name">Ogłoszenie ${reads[n.id]?'':'<span class="badge-soft">nowe</span>'}</div><div class="sub">${escapeHtml(n.text)} · ${escapeHtml(n.ts||'')}</div></div></div>`)
  ];
  showModal(`<div class="close-row"><div><h2>Powiadomienia</h2><p class="sub">Wiadomości prywatne i ogłoszenia administratora.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div>${items.length?items.join(''):'<p class="sub">Brak powiadomień.</p>'}${notifs.some(n=>!reads[n.id])?`<button class="btn btn-primary" style="width:100%;margin-top:10px" data-action="notif-read-all">Oznacz wszystkie jako przeczytane</button>`:''}`);
}
function renderPMs(){
  const el=$('#pmList');if(!el)return;
  if(!sessionUser){el.innerHTML='<p class="sub">Zaloguj się, aby zobaczyć wiadomości.</p>';updateNotifDot();return}
  const msgs=loadPMs().filter(m=>m.to===sessionUser.nick);
  el.innerHTML=msgs.length?msgs.map(m=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${m.read?'Wiadomość od '+escapeHtml(m.from||'Administrator'):'Wiadomość od '+escapeHtml(m.from||'Administrator')+' <span class="badge-soft">nowa</span>'}</div><div class="sub">${escapeHtml(m.text)} · ${escapeHtml(m.ts||'')}</div></div>${findAccount(m.from)?`<button class="btn btn-ghost" data-action="chat-open" data-user="${escapeHtml(m.from)}">💬 Czat</button>`:''}${m.read?'':`<button class="btn btn-ghost" data-action="pm-read" data-id="${m.id}">Przeczytane</button>`}</div>`).join(''):'<p class="sub">Brak wiadomości od administratora.</p>';
  updateNotifDot();
}
function renderRewards(){
  const el=$('#rewardsList');if(!el)return;
  const list=Array.isArray(state.claimableRewards)?state.claimableRewards:[];
  el.innerHTML=list.length?list.map(r=>`<div class="leader-row"><span style="font-size:20px">🎁</span><div style="flex:1"><div class="leader-name">${escapeHtml(r.type)} · +${r.amount} pkt</div><div class="sub">${escapeHtml(r.ts||'')}</div></div><button class="btn btn-primary" data-action="claim-reward" data-id="${r.id}">Odbierz</button></div>`).join(''):'<p class="sub">Brak nagród do odebrania. Graj, zdobywaj perfekcyjne rundy i awansuj na kolejne poziomy, aby je otrzymywać.</p>';
}
function renderSentPMs(){
  const el=$('#pmSentList');if(!el)return;
  const f=$('#adminPmFilter')?.value||'all';
  const msgs=loadPMs().filter(m=>f==='all'||m.from===f||m.to===f);
  el.innerHTML=msgs.length?msgs.map(m=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${escapeHtml(m.from||'Administrator')} → ${escapeHtml(m.to)} ${m.read?'<span class="badge-soft">przeczytana</span>':'<span class="badge-soft">nieprzeczytana</span>'}</div><div class="sub">${escapeHtml(m.text)} · ${escapeHtml(m.ts||'')}</div></div><button class="btn btn-danger" data-action="pm-delete" data-id="${m.id}">Usuń</button></div>`).join(''):'<p class="sub">Brak wiadomości.</p>';
}
function renderAdminNotifs(){
  const el=$('#notifAdminList');if(!el)return;
  const ns=loadNotifs();
  el.innerHTML=ns.length?ns.map(n=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">🔔 Ogłoszenie</div><div class="sub">${escapeHtml(n.text)} · ${escapeHtml(n.ts||'')}</div></div><button class="btn btn-danger" data-action="notif-delete" data-id="${n.id}">Usuń</button></div>`).join(''):'<p class="sub">Brak wysłanych powiadomień.</p>';
}
function renderRewardsAdmin(){
  const fillSel=id=>{const el=$(id);if(!el)return;const cur=el.value;el.innerHTML=accounts.map(a=>`<option value="${escapeHtml(a.nick)}">${escapeHtml(a.nick)} (${a.role==='admin'?'Administrator':'Gracz'})</option>`).join('');if(cur)el.value=cur};
  fillSel('#pmTo');fillSel('#grantRewardAccount');const apf=$('#adminPmFilter');if(apf){const cur2=apf.value;apf.innerHTML='<option value="all">Wszyscy gracze</option>'+accounts.map(a=>`<option value="${escapeHtml(a.nick)}">${escapeHtml(a.nick)}</option>`).join('');apf.value=cur2||'all'}
  const cfg=levelConfig();
  const xb=$('#cfgXpBase'),xg=$('#cfgXpGrowth'),xm=$('#cfgMaxLevel'),rk=$('#cfgRanks');
  if(xb)xb.value=cfg.base;if(xg)xg.value=cfg.growth;if(xm)xm.value=cfg.max;
  if(rk&&document.activeElement!==rk)rk.value=(state.config?.ranks?.length?state.config.ranks:DEFAULT_RANKS).map(r=>r.level+':'+r.name).join('\n');
  const pf=$('#cfgPerfectReward'),dw=$('#cfgDuelWinReward'),lr=$('#cfgLevelReward');
  if(pf)pf.value=state.config?.perfectReward||300;if(dw)dw.value=state.config?.duelWinReward||250;if(lr)lr.value=state.config?.levelReward||150;
  const ti=$('#xpTotalInfo');if(ti){let tot=0;for(let l=1;l<cfg.max;l++)tot+=xpForNext(l);ti.textContent=tot.toLocaleString('pl-PL')+' pkt'}
  const hl=$('#rewardHistoryList');if(hl){const hist=state.rewardHistory||[];hl.innerHTML=hist.length?hist.map(h=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${escapeHtml(h.type)} · +${h.amount} pkt</div><div class="sub">${escapeHtml(h.nick||'')} · ${escapeHtml(h.ts||'')}</div></div></div>`).join(''):'<p class="sub">Brak odebranych nagród.</p>'}
}
function accountPoints(a){return a.nick===sessionUser?.nick?state.points:((a.progress?a.progress.points:a.points)||0)}
function playTone(freq,dur,type='sine'){if(state.soundOn===false)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=playTone._ctx||(playTone._ctx=new AC());if(ctx.state==='suspended')ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+dur);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+dur)}catch{}}
const MISSION_TEMPLATES=[{id:'play',icon:'🎮',text:'Zagraj 3 quizy',target:3,reward:150},{id:'correct',icon:'✅',text:'Odpowiedz poprawnie 20 razy',target:20,reward:200},{id:'perfect',icon:'✨',text:'Zdobądź perfekcyjną rundę',target:1,reward:300},{id:'duelwin',icon:'⚔️',text:'Wygraj serię pojedynku',target:1,reward:250},{id:'points',icon:'💎',text:'Zdobądź 1000 punktów',target:1000,reward:250}];
function todayStr(){return new Date().toISOString().slice(0,10)}
function ensureDailyMissions(){
  const today=todayStr();
  if(state.dailyMissions&&state.dailyMissions.date===today&&Array.isArray(state.dailyMissions.items))return;
  let h=0;for(const ch of today)h=(h*31+ch.charCodeAt(0))>>>0;
  const picked=[];let x=h||1,g=0;
  while(picked.length<3&&g++<100){x=(x*1103515245+12345)>>>0;const t=MISSION_TEMPLATES[x%MISSION_TEMPLATES.length];if(!picked.some(pp=>pp.id===t.id))picked.push({id:t.id,icon:t.icon,text:t.text,target:t.target,reward:t.reward,progress:0,claimed:false})}
  state.dailyMissions={date:today,items:picked};save();
}
function bumpMission(id,amt){if(state.config?.missionsEnabled===false)return;ensureDailyMissions();const m=state.dailyMissions.items.find(i=>i.id===id);if(m&&!m.claimed){m.progress=Math.min(m.target,m.progress+amt);save()}}
function renderMissions(){
  const el=$('#missionsList');if(!el)return;const mcard=el.closest('.card');if(mcard)mcard.style.display=state.config?.missionsEnabled===false?'none':'';ensureDailyMissions();
  el.innerHTML=state.dailyMissions.items.map(m=>{const done=m.progress>=m.target;return `<div class="leader-row"><span style="font-size:20px">${m.icon}</span><div style="flex:1"><div class="leader-name">${escapeHtml(m.text)} <span class="badge-soft">+${m.reward} pkt</span></div><div style="height:6px;border-radius:20px;background:#303549;margin-top:6px"><div style="height:100%;width:${Math.round(m.progress/m.target*100)}%;background:var(--lime);border-radius:20px"></div></div><div class="sub">${m.progress}/${m.target}</div></div>${m.claimed?'<span class="badge-soft">Odebrano</span>':done?`<button class="btn btn-primary" data-action="mission-claim" data-id="${m.id}">Odbierz</button>`:'<span class="badge-soft">W trakcie</span>'}</div>`}).join('');
}
function renderFriends(){
  const fl=$('#friendsList'),bl=$('#blockedList');
  const fr=Array.isArray(state.friends)?state.friends:[];
  if(fl)fl.innerHTML=fr.length?fr.map(n=>{const a=findAccount(n);return `<div class="leader-row"><div class="avatar" style="width:34px;height:34px;font-size:12px">${escapeHtml(a?.avatar||n[0].toUpperCase())}</div><div style="flex:1"><div class="leader-name">${escapeHtml(n)}</div><div class="sub">Poziom ${a?computeLevel(accountPoints(a)):1}</div></div><button class="btn btn-ghost" data-action="chat-open" data-user="${escapeHtml(n)}">💬</button><button class="btn btn-ghost" data-action="friend-challenge" data-user="${escapeHtml(n)}">⚔ Wyzywaj</button><button class="btn btn-danger" data-action="friend-remove" data-user="${escapeHtml(n)}">Usuń</button></div>`}).join(''):'<p class="sub">Brak znajomych. Wyszukaj graczy w zakładce Ranking.</p>';
  const bl2=Array.isArray(state.blockedUsers)?state.blockedUsers:[];
  if(bl)bl.innerHTML=bl2.length?bl2.map(n=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${escapeHtml(n)}</div></div><button class="btn btn-ghost" data-action="user-unblock" data-user="${escapeHtml(n)}">Odblokuj</button></div>`).join(''):'<p class="sub">Brak zablokowanych graczy.</p>';
  const st=$('#showEmailToggle');if(st)st.checked=!!state.showEmail;
  const so=$('#soundToggle');if(so)so.checked=state.soundOn!==false;
  const vb=$('#vibrationToggle');if(vb)vb.checked=state.vibrationOn!==false;const tt=$('#themeToggle');if(tt)tt.checked=!!state.lightTheme;const lt=$('#largeTextToggle');if(lt)lt.checked=!!state.largeText;const rm=$('#reduceMotionToggle');if(rm)rm.checked=!!state.reduceMotion;
}
function renderUserSearch(){
  const inp=$('#userSearchInput'),el=$('#userSearchResults');if(!el)return;
  if(state.config?.playerSearchEnabled===false&&!isAdmin()){el.innerHTML='<p class="sub">Wyszukiwarka graczy jest wyłączona przez administratora.</p>';return}
  const q=(inp?.value||'').trim().toLowerCase();
  if(!q){el.innerHTML='<p class="sub">Wpisz nick, aby wyszukać graczy.</p>';return}
  const blocked=new Set(state.blockedUsers||[]);
  const res=accounts.filter(a=>a.nick.toLowerCase().includes(q)&&!(sessionUser&&a.nick.toLowerCase()===sessionUser.nick.toLowerCase())&&!a.hidden&&!blocked.has(a.nick)&&a.status!=='banned').sort((x,y)=>accountPoints(y)-accountPoints(x)).slice(0,10);
  el.innerHTML=res.length?res.map(a=>{const lv=computeLevel(accountPoints(a));return `<div class="leader-row"><div class="avatar" style="width:38px;height:38px;font-size:15px">${escapeHtml(a.avatar||a.nick[0].toUpperCase())}</div><div style="flex:1"><div class="leader-name">${escapeHtml(a.nick)}</div><div class="sub">Poziom ${lv} · ${escapeHtml(rankForLevel(lv).name)} · ${accountPoints(a).toLocaleString('pl-PL')} pkt</div></div><button class="btn btn-ghost" data-action="view-user" data-user="${escapeHtml(a.nick)}">Profil</button></div>`}).join(''):'<p class="sub">Nie znaleziono graczy o takim nicku.</p>';
}
function openPublicProfile(nick){
  const a=findAccount(nick);if(!a)return;
  const pts=accountPoints(a),lv=computeLevel(pts),isMe=!!(sessionUser&&a.nick===sessionUser.nick);
  const pr=isMe?state:(a.progress||{});
  const played=pr.played||0,correct=pr.correct||0,accPct=played?Math.min(100,Math.round(correct/Math.max(1,played*10)*100)):0;
  const ach=[['🌱',played>=1],['🎯',correct>=10],['🔥',(pr.streak||0)>=3],['💎',pts>=1000],['🏆',played>=10],['✨',(pr.perfectQuizzes||0)>=1],['⚔️',(pr.duelWins||0)>=1],['👑',pts>=3000]];
  const isFriend=(state.friends||[]).includes(a.nick),isBlocked=(state.blockedUsers||[]).includes(a.nick);
  const online=!!(a.lastLogin&&a.lastLogin.slice(0,10)===todayStr());
  const comments=Array.isArray(a.publicComments)?a.publicComments:[];
  const canComment=!isMe&&!!sessionUser&&!isBlocked&&a.progress?.allowComments!==false;
  showModal(`<div class="close-row"><div style="display:flex;gap:14px;align-items:center"><div class="avatar" style="width:56px;height:56px;font-size:22px">${escapeHtml(a.avatar||a.nick[0].toUpperCase())}</div><div><h2 style="margin:0">${escapeHtml(a.nick)} ${isMe?'<span class="badge-soft">Ty</span>':''}</h2><p class="sub">@${escapeHtml(a.nick.toLowerCase())} · od ${escapeHtml(a.created||'—')}</p><p class="sub">${online?'🟢 online':'⚫ offline'}${a.email&&(isMe||a.progress?.showEmail)?' · '+escapeHtml(a.email):''}</p></div></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="stats-row" style="grid-template-columns:repeat(3,1fr);margin:14px 0 8px"><div><div class="stat-value">${pts.toLocaleString('pl-PL')}</div><div class="stat-label">Punkty</div></div><div><div class="stat-value">${lv}</div><div class="stat-label">Poziom</div></div><div><div class="stat-value">${escapeHtml(rankForLevel(lv).name)}</div><div class="stat-label">Ranga</div></div></div><div class="stats-row" style="grid-template-columns:repeat(3,1fr);margin:0 0 8px"><div><div class="stat-value">${played}</div><div class="stat-label">Rozegrane quizy</div></div><div><div class="stat-value">${accPct}%</div><div class="stat-label">Skuteczność</div></div><div><div class="stat-value">${pr.duelWins||0}</div><div class="stat-label">Wygrane pojedynki</div></div></div><h3 style="margin-top:8px">Odznaki</h3><div style="display:flex;gap:9px;font-size:22px;flex-wrap:wrap">${ach.map(x=>`<span style="${x[1]?'':'filter:grayscale(1);opacity:.35'}">${x[0]}</span>`).join('')}</div><h3 style="margin-top:14px">Komentarze (${comments.length})</h3><div>${comments.length?comments.map(c=>`<div class="comment"><b>${escapeHtml(c.name)}</b><p>${escapeHtml(c.text)}</p><div class="sub">${escapeHtml(c.ts||'')}</div></div>`).join(''):'<p class="sub">Brak komentarzy.</p>'}</div>${canComment?`<div class="field"><label for="pubCommentText">Dodaj komentarz</label><textarea id="pubCommentText" placeholder="Napisz komentarz..."></textarea></div><button class="btn btn-ghost" data-action="pub-comment" data-user="${escapeHtml(a.nick)}" style="margin-bottom:10px">Dodaj komentarz</button>`:isBlocked?'<p class="sub">Zablokowałeś tego gracza — komentowanie wyłączone.</p>':''}${isMe?'':`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" data-action="chat-open" data-user="${escapeHtml(a.nick)}">💬 Napisz wiadomość</button>${isFriend?'<span class="badge-soft">✓ W znajomych</span>':`<button class="btn btn-primary" data-action="friend-add" data-user="${escapeHtml(a.nick)}">＋ Dodaj do znajomych</button>`}<button class="btn btn-purple" data-action="friend-challenge" data-user="${escapeHtml(a.nick)}">⚔ Wyzywaj na pojedynek</button>${isBlocked?`<button class="btn btn-ghost" data-action="user-unblock" data-user="${escapeHtml(a.nick)}">Odblokuj</button>`:`<button class="btn btn-ghost" data-action="user-block" data-user="${escapeHtml(a.nick)}">Zablokuj</button>`}</div>`}`);
}
function loadPromos(){const pr=readStorage('quizora-promo-codes',[]);return Array.isArray(pr)?pr:[]}
function savePromos(pr){localStorage.setItem('quizora-promo-codes',JSON.stringify(pr))}
function renderPromosAdmin(){
  const el=$('#promoList');if(!el)return;
  const promos=loadPromos();
  el.innerHTML=promos.length?promos.map(pr=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">🎟️ ${escapeHtml(pr.code)} · +${pr.points} pkt</div><div class="sub">Użycia: ${(pr.usedBy||[]).length}/${pr.maxUses}</div></div><button class="btn btn-danger" data-action="promo-delete" data-code="${escapeHtml(pr.code)}">Usuń</button></div>`).join(''):'<p class="sub">Brak kodów promocyjnych.</p>';
}
function renderCustomQuestions(){
  const el=$('#customQuestionsList');if(!el)return;
  const rows=Object.entries(state.customQuestions||{}).flatMap(([cat,qs])=>(qs||[]).map((q,i)=>({cat,q,i})));
  el.innerHTML=rows.length?rows.map(r=>`<div class="leader-row"><div style="flex:1"><div class="leader-name">${escapeHtml(r.q[0])}</div><div class="sub">Kategoria: ${escapeHtml(r.cat)} · Poprawna: ${escapeHtml(r.q[1]||'—')}</div></div><button class="btn btn-danger" data-action="customq-delete" data-cat="${escapeHtml(r.cat)}" data-index="${r.i}">Usuń z puli</button></div>`).join(''):'<p class="sub">Brak pytań dodanych przez moderację.</p>';
}
const CHAT_TEMPLATES=['Cześć! 👋','Zagrajmy pojedynek 1v1 ⚔️','Gratulacje! Świetny wynik 🏆','Dobra gra! 🤝','Powodzenia w quizie! 🍀','Wyzywam Cię na rewanż! 🔥','Łatwe pytania dzisiaj 🎯','Do zobaczenia w rankingu! 👑'];
function sendChatMessage(from,to,text){
  const msgs=loadPMs();
  msgs.unshift({id:'m'+Date.now()+Math.floor(Math.random()*99999),from,to,text:String(maskProfanity(text)),ts:new Date().toISOString().slice(0,16).replace('T',' '),read:false});
  savePMs(msgs);
  apiFetch('/api/messages',{method:'POST',body:JSON.stringify({to,text:String(maskProfanity(text))})});
  if(isAdmin())renderSentPMs();
}
function openChat(nick){
  if(!sessionUser){toast('Zaloguj się, aby pisać wiadomości.');navigate('profile');return}
  const a=findAccount(nick);if(!a){toast('Nie znaleziono gracza.');return}
  const list=loadPMs();let changed=false;
  list.forEach(m=>{if(m.from===nick&&m.to===sessionUser.nick&&!m.read){m.read=true;changed=true}});
  if(changed)savePMs(list);
  const thread=list.filter(m=>(m.from===sessionUser.nick&&m.to===nick)||(m.from===nick&&m.to===sessionUser.nick)).slice().reverse();
  const bubbles=thread.length?thread.map(m=>{const mine=m.from===sessionUser.nick;return `<div style="max-width:78%;padding:9px 12px;border-radius:16px;${mine?'align-self:flex-end;background:var(--lime);color:#171b20;border-bottom-right-radius:5px':'align-self:flex-start;background:#202536;border-bottom-left-radius:5px'}"><div style="font-size:10px;opacity:.75;margin-bottom:3px">${escapeHtml(m.from)} · ${escapeHtml(m.ts||'')}</div><div>${escapeHtml(m.text)}</div></div>`}).join(''):'<p class="sub" style="text-align:center">Brak wiadomości. Napisz pierwszy raz używając szablonu lub własnej wiadomości.</p>';
  showModal(`<div class="close-row"><div style="display:flex;gap:12px;align-items:center"><div class="avatar" style="width:44px;height:44px;font-size:17px">${escapeHtml(a.avatar||a.nick[0].toUpperCase())}</div><div><h2 style="margin:0">${escapeHtml(a.nick)}</h2><p class="sub">Czat prywatny</p></div></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div id="chatThread" style="max-height:290px;overflow:auto;display:flex;flex-direction:column;gap:8px;margin:14px 0;padding:4px 2px">${bubbles}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><span class="sub" style="width:100%">Szybkie szablony:</span>${CHAT_TEMPLATES.map(tp=>`<button class="badge-soft" data-action="chat-template" data-user="${escapeHtml(a.nick)}" data-text="${escapeHtml(tp)}">${escapeHtml(tp)}</button>`).join('')}</div><div style="display:flex;gap:8px"><input id="chatInput" placeholder="Napisz wiadomość..." style="flex:1"><button class="btn btn-primary" data-action="chat-send" data-user="${escapeHtml(a.nick)}">Wyślij</button></div>`);
  setTimeout(()=>{const el=$('#chatThread');if(el)el.scrollTop=el.scrollHeight;$('#chatInput')?.focus()},0);
  renderPMs();updateNotifDot();
}
const PROFANITY=['kurw','chuj','pierdol','jeb','dup'];
function maskProfanity(text){if(state.config?.profanityFilter!==true)return String(text);let out=String(text);PROFANITY.forEach(w=>{out=out.replace(new RegExp(w,'gi'),'***')});return out}
function apiFetch(path,opts={}){const t=localStorage.getItem('quizora-api-token');return fetch(path,{...opts,headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{}),...(opts.headers||{})}}).catch(()=>null)}
async function apiSyncAuth(nick,pass,isReg,email){
  try{
    const url=isReg?'/api/auth/register':'/api/auth/login';
    const body=isReg?{nick,email:email||'',password:pass}:{nick,password:pass};
    const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const d=await r.json().catch(()=>null);
    if(d&&d.token)localStorage.setItem('quizora-api-token',d.token);
    else if(isReg){
      const r2=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nick,password:pass})});
      const d2=await r2.json().catch(()=>null);
      if(d2&&d2.token)localStorage.setItem('quizora-api-token',d2.token);
    }
  }catch{}
}
function syncProgressToApi(){
  const t=localStorage.getItem('quizora-api-token');if(!t)return;
  apiFetch('/api/progress',{method:'POST',body:JSON.stringify({points:state.points,played:state.played,correct:state.correct,level:state.level,streak:state.streak,perfectQuizzes:state.perfectQuizzes,duelWins:state.duelWins,duelPlayed:state.duelPlayed})});
}
async function refreshBackendStatus(){
  const el=$('#backendStatus');if(!el)return;
  try{
    const r=await fetch('/api/health');const d=await r.json();
    el.textContent='Backend JS: online 🟢 · konta w bazie: '+d.accounts+' · wiadomości: '+d.messages+' · powiadomień: '+d.notifications;
    try{
      const t=localStorage.getItem('quizora-api-token');
      if(t){const sr=await fetch('/api/admin/stats',{headers:{Authorization:'Bearer '+t}});if(sr.ok){const sd=await sr.json();el.textContent+=' · użytkowników: '+sd.users+' · kat. własnych: '+sd.customCategories}}
    }catch{}
  }catch{el.textContent='Backend JS: offline 🔴 (tryb lokalny działa dalej)'}
}
function logClientError(msg){try{const log=readStorage('quizora-error-log',[]);if(!Array.isArray(log))return;log.unshift({t:new Date().toISOString().slice(0,16).replace('T',' '),msg:String(msg).slice(0,300)});localStorage.setItem('quizora-error-log',JSON.stringify(log.slice(0,50)))}catch{}}
function renderRecentCats(){
  const el=$('#recentRow');if(!el)return;
  const cats=(Array.isArray(state.recentCats)?state.recentCats:[]).map(id=>categories.find(c=>c.id===id)).filter(Boolean);
  el.innerHTML=cats.length?'<span class="sub" style="font-size:12px">Ostatnio grane:</span>'+cats.map(c=>`<button class="badge-soft" data-category="${c.id}">${c.icon} ${escapeHtml(c.name)}</button>`).join(''):'';
}
function applyTheme(){
  document.body.classList.toggle('light',!!state.lightTheme);
  document.body.classList.toggle('large-text',!!state.largeText);
  document.body.classList.toggle('reduced-motion',!!state.reduceMotion);
}
function loginPlayer(){
  const nick=($('#loginNick')?.value||'').trim();
  const pass=$('#loginPass')?.value||'';
  setAuthError('');
  if(!nick||!pass){setAuthError('Podaj nick i hasło.');return}
  const acc=findAccount(nick);
  if(!acc||acc.passHash!==hashPassword(pass)){setAuthError('Nieprawidłowy nick lub hasło.');return}
  if(acc.status==='banned'){setAuthError('Konto jest zablokowane przez administratora.');return}
  setSession({nick:acc.nick,role:acc.role});
  applyAccountProgress(acc);
  if(acc.claimableRewards&&acc.claimableRewards.length){if(!Array.isArray(state.claimableRewards))state.claimableRewards=[];state.claimableRewards=[...acc.claimableRewards,...state.claimableRewards];acc.claimableRewards=[];saveAccounts(accounts)}
  state.name=acc.nick;state.username=acc.nick.toLowerCase().replace(/\s+/g,'_');save();
  refreshHome();applySessionToProfile();renderAuthUI();
  audit('Logowanie',acc.nick);toast(acc.role==='admin'?'Zalogowano jako administrator.':'Zalogowano pomyślnie.');rememberIp(acc.nick);apiSyncAuth(acc.nick,pass,false);
}
function registerPlayer(){
  const nick=($('#regNick')?.value||'').trim();
  const p1=$('#regPass')?.value||'',p2=$('#regPass2')?.value||'';
  setAuthError('');
  if(state.config?.registration===false){setAuthError('Rejestracja kont jest wyłączona przez administratora.');return}
  if(nick.length<3){setAuthError('Nick musi mieć co najmniej 3 znaki.');return}
  if(!/^[a-zA-Z0-9_ąćęłńóśźżĄĆĘŁŃÓŚŹŻ -]+$/.test(nick)){setAuthError('Nick może zawierać litery, cyfry, spacje, _ i -.');return}
  if(findAccount(nick)){setAuthError('Ten nick jest już zajęty.');return}
  if(p1.length<8){setAuthError('Hasło musi mieć co najmniej 8 znaków.');return}
  if(p1!==p2){setAuthError('Hasła nie są zgodne.');return}
  const em=($('#regEmail')?.value||'').trim();if(em&&!/\S+@\S+\.\S+/.test(em)){setAuthError('Nieprawidłowy adres e-mail.');return}const acc={nick,email:em,passHash:hashPassword(p1),role:'player',created:new Date().toISOString().slice(0,7),progress:{points:0,played:0,correct:0,level:1,streak:0,history:[],perfectQuizzes:0,duelWins:0,duelPlayed:0,seenQuestions:{},claimableRewards:[],rewardHistory:[],lastRewardDate:''}};
  accounts.push(acc);saveAccounts(accounts);
  setSession({nick:acc.nick,role:'player'});
  applyAccountProgress(acc);
  state.name=acc.nick;state.username=acc.nick.toLowerCase().replace(/\s+/g,'_');save();
  refreshHome();applySessionToProfile();renderAuthUI();
  audit('Rejestracja',acc.nick);toast('Konto zarejestrowane. Witaj, '+acc.nick+'!');rememberIp(acc.nick);apiSyncAuth(acc.nick,p1,true,em);
}
function setSession(user){
  sessionUser=user;
  if(user)localStorage.setItem('quizora-session',JSON.stringify(user));
  else localStorage.removeItem('quizora-session');
  applySessionToProfile();
  renderAuthUI();updateBanners();
  if(isAdmin())renderAdminUsers();
}
function logoutAccount(){
  const wasAdmin=isAdmin();
  duelMatch=null;clearTimeout(duelAcceptTimer);
  persistAccountProgress();
  try{apiFetch('/api/auth/logout',{method:'POST'})}catch{}localStorage.removeItem('quizora-api-token');
  setSession(null);
  const lp=$('#loginPass');if(lp)lp.value='';setAuthError('');
  closeModal();refreshDuelUI();
  navigate('home');
  toast(wasAdmin?'Wylogowano administratora.':'Wylogowano pomyślnie.');
}
function logoutAdmin(){logoutAccount()}
function openGoogleLogin(){
  showModal(`<div class="close-row"><div><div style="font-size:34px">🔐</div><h2>Połącz konto Google</h2><p class="sub">Zaloguj się kontem Google (demo).</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><button class="btn btn-primary" style="width:100%" data-action="google-connect"><span style="background:#fff;color:#333;border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;margin-right:8px;font-weight:800">G</span>Kuba · kuba@quizora.pl</button><p class="sub" style="font-size:10px;margin-top:10px">kuba@quizora.pl · Wersja demonstracyjna — prawdziwe logowanie Google wymaga backendu.</p>`);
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
function handleAuthEnter(e){
  if(e.key!=='Enter')return;
  if(e.target.id==='loginNick'||e.target.id==='loginPass'){e.preventDefault();loginPlayer()}
  else if(e.target.id==='regNick'||e.target.id==='regPass'||e.target.id==='regPass2'){e.preventDefault();registerPlayer()}
}
function handleRatingKey(e){
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-rating]')){e.preventDefault();rateProfile(Number(e.target.dataset.rating));}
}
document.addEventListener('keydown',e=>{
  handleAuthEnter(e);
  handleRatingKey(e);
  if(e.key==='Escape')closeModal();if(!paused&&selected===null&&document.querySelector('#view-quiz')?.classList.contains('active')&&!document.querySelector('#modal')?.classList.contains('show')){const km={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3};const ki=km[e.key.toLowerCase()];if(ki!==undefined){const btns=document.querySelectorAll('.answer');const btn=btns[ki];if(btn&&!btn.disabled&&btn.style.visibility!=='hidden'){clearInterval(timerId);selected=ki;markAnswer()}}}
});
document.addEventListener('click',e=>{
  if(e.target===$('#modal')){closeModal();return;}const favEl=e.target.closest('[data-action="fav-toggle"]');if(favEl){const fid=Number(favEl.dataset.id);state.favoriteCats=state.favoriteCats||[];const fix=state.favoriteCats.indexOf(fid);if(fix>=0)state.favoriteCats.splice(fix,1);else state.favoriteCats.push(fid);save();syncProgressToApi();refreshHome();renderAllCategories();toast(fix>=0?'Usunięto z ulubionych.':'Dodano do ulubionych.');return}
  const tab=e.target.closest('[data-tab]');
  if(tab){switchAdminTab(tab.dataset.tab);return;}
  const nav=e.target.closest('[data-view]');
  if(nav){navigate(nav.dataset.view);return;}
  const cat=e.target.closest('[data-category]');
  if(cat){startQuiz((categories.find(c=>c.id===Number(cat.dataset.category))||categories[0]));return;}
  const ans=e.target.closest('[data-answer]');
  if(ans&&selected===null&&!paused){clearInterval(timerId);selected=Number(ans.dataset.answer);markAnswer();return;}
  const rating=e.target.closest('[data-rating]');
  if(rating){rateProfile(Number(rating.dataset.rating));return;}
  const actionEl=e.target.closest('[data-action]');const action=actionEl?.dataset.action;
  if(!action)return;
  switch(action){
    case'quick-play':startQuiz(randomCategory(currentCategory?.id),'Szybki quiz');break;
    case'daily':startQuiz(dailyCategory(),'Quiz dnia');break;
    case'life-fifty':{if(lifelines.fifty||selected!==null||quizKind.startsWith('Pojedynek'))break;lifelines.fifty=true;const q0=currentQuestions[state.quizIndex];const wrongIdx=$$('.answer').map((el,i)=>i).filter(i=>i!==q0.answer);shuffleArr(wrongIdx).slice(0,2).forEach(i=>{const b=$$('.answer')[i];if(b){b.style.visibility='hidden';b.disabled=true}});const bf=document.querySelector('[data-action="life-fifty"]');if(bf)bf.disabled=true;toast('Użyto koła ratunkowego 50:50');break;}
    case'life-time':{if(lifelines.time||selected!==null)break;lifelines.time=true;seconds+=10;$('#timer').textContent=seconds;const bt=document.querySelector('[data-action="life-time"]');if(bt)bt.disabled=true;toast('Dodano 10 sekund');break;}
    case'life-skip':{if(lifelines.skip||selected!==null)break;lifelines.skip=true;const cur=currentQuestions[state.quizIndex];for(let tr=0;tr<6;tr++){const cand=drawQuestions(currentCategory,1,quizKind.startsWith('Pojedynek')?'duel':'solo')[0];if(cand&&cand.text!==cur.text){currentQuestions[state.quizIndex]=cand;break}}const bs=document.querySelector('[data-action="life-skip"]');if(bs)bs.disabled=true;showQuestion();toast('Wymieniono pytanie');break;}
    case'daily-reward':{const today=new Date().toISOString().slice(0,10);if(state.lastRewardDate===today){toast('Dzisiejsza nagroda już odebrana.');break}const amt=state.config?.dailyReward||200;const yday=new Date(Date.now()-86400000).toISOString().slice(0,10);state.rewardStreak=state.lastRewardDate===yday?(state.rewardStreak||0)+1:1;state.lastRewardDate=today;state.points+=amt;syncLevel();save();syncProgressToApi();refreshHome();toast('Odebrano nagrodę dzienną: +'+amt+' pkt');break;}
    case'dismiss-announcement':annDismissed=true;updateBanners();break;
    case'leave-quiz':{clearInterval(timerId);const wasDuel=quizKind.startsWith('Pojedynek');const finished=quizFinished;if(wasDuel&&!finished){duelMatch=null;refreshDuelUI();toast('Pojedynek przerwany.')}navigate(wasDuel&&finished?'duel':'home');break;}
    case'edit-profile':editProfile();break;
    
    case'login':loginPlayer();break;
    case'register':registerPlayer();break;
    case'toggle-register':{const b=$('#registerBox');if(b)b.hidden=!b.hidden;break;}
    case'admin-logout':logoutAdmin();break;
    case'post-comment':{
      if(!canComment()){toast('Komentarze są wyłączone.');break;}
      const text=$('#newComment').value.trim();
      if(!text){toast('Wpisz treść komentarza.');break;}
      state.comments.unshift({name:state.name,text});
      $('#newComment').value='';
      save();renderComments();toast('Komentarz dodany!');
      break;
    }
    case'save-config':{const secEl=$('#cfgTime'),rndEl=$('#cfgRounds');const secs=Number(secEl?.value),rnds=Number(rndEl?.value);if(secEl&&(isNaN(secs)||secs<5||secs>60)){toast('Limit czasu: 5–60 sekund.');break}if(rndEl&&(isNaN(rnds)||rnds<5||rnds>20)){toast('Pytania w rundzie: 5–20.');break}const ppv=Number($('#cfgPoints')?.value);if($('#cfgPoints')&&(isNaN(ppv)||ppv<10||ppv>500)){toast('Punkty za poprawną odpowiedź: 10–500.');break}const drv=Number($('#cfgDaily')?.value);if($('#cfgDaily')&&(isNaN(drv)||drv<0||drv>1000)){toast('Nagroda dzienna: 0–1000.');break}state.config={seconds:secEl?secs:(state.config?.seconds||20),rounds:rndEl?rnds:(state.config?.rounds||10),pointsPerCorrect:$('#cfgPoints')?ppv:(state.config?.pointsPerCorrect||100),dailyReward:$('#cfgDaily')?drv:(state.config?.dailyReward||200),onlineDuels:$('#cfgDuels')?$('#cfgDuels').checked:(state.config?.onlineDuels??true),registration:$('#cfgRegistration')?$('#cfgRegistration').checked:(state.config?.registration??true),profileComments:$('#cfgComments')?$('#cfgComments').checked:(state.config?.profileComments??true),allowGuests:$('#cfgGuests')?$('#cfgGuests').checked:(state.config?.allowGuests??true),playerSearchEnabled:$('#cfgPlayerSearch')?$('#cfgPlayerSearch').checked:(state.config?.playerSearchEnabled??true),profanityFilter:$('#cfgProfanity')?$('#cfgProfanity').checked:(state.config?.profanityFilter??false),comboEnabled:$('#cfgCombo')?$('#cfgCombo').checked:(state.config?.comboEnabled??true),speedBonusEnabled:$('#cfgSpeed')?$('#cfgSpeed').checked:(state.config?.speedBonusEnabled??true),missionsEnabled:$('#cfgMissions')?$('#cfgMissions').checked:(state.config?.missionsEnabled??true),maxChatLength:Math.min(2000,Math.max(50,parseInt($('#cfgMaxChat')?.value||'500',10)||500)),appName:($('#cfgAppName')?.value||'Quizora').trim()||'Quizora',maintenance:$('#cfgMaintenance')?.value||'Wyłączony',announcement:($('#cfgAnnouncement')?.value||'').trim()};save();document.title=state.config.appName+' — sprawdź swoją wiedzę';audit('Zapisano konfigurację','rej='+state.config.registration+' pojedynki='+state.config.onlineDuels+' goście='+state.config.allowGuests);renderComments();updateBanners();refreshHome();toast('Konfiguracja zapisana.');break;}
    case'matchmaking':beginMatch();break;
    case'challenge':inviteDuelPlayer('SuperQuiz AI');break;
    case'select-duel-player':inviteDuelPlayer('SuperQuiz AI');break;
    case'duel-invite-player':inviteDuelPlayer(duelPendingOpponent);break;
    case'duel-random-category':{const sel=$('#duelCategorySelect');if(sel){sel.value=String(randomCategory(Number(sel.value)).id);toast('Wylosowano: '+(categories.find(c=>c.id===Number(sel.value))?.name||''))}break;}
    case'duel-confirm-category':{const sel=$('#duelCategorySelect');const cat=categories.find(c=>c.id===Number(sel?.value))||randomCategory();startDuelSeries(cat);break;}
    case'duel-start-pending':{const cat=categories.find(c=>c.id===duelMatch?.pendingCategoryId)||randomCategory();startDuelSeries(cat);break;}
    case'duel-next-series':closeModal();openDuelCategoryPicker();break;
    case'duel-end-match':endDuelMatch();break;
    case'random-category':startQuiz(randomCategory(currentCategory?.id),'Losowa kategoria');break;
    case'logout':logoutAccount();break;
    case'google-connect':{state.googleConnected=true;const ga=findAccount('Kuba');if(ga){ga.google=true;saveAccounts(accounts);setSession({nick:ga.nick,role:ga.role});applyAccountProgress(ga)}state.name='Kuba';state.username='kuba';save();syncProgressToApi();refreshHome();applySessionToProfile();closeModal();rememberIp('Kuba');apiSyncAuth('Kuba','123456',false);toast('Zalogowano przez Google: Kuba');break;}
    case'invite':showModal(`<div class="close-row"><div><h2>Zaproś znajomego</h2><p class="sub">Udostępnij kod pojedynku.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="card" style="text-align:center;font:700 30px 'Space Grotesk';letter-spacing:5px;margin:18px 0;color:var(--lime)">QZ-7K2P</div><button class="btn btn-primary" style="width:100%" data-action="copy-invite">⧉ Kopiuj kod</button>`);break;
    case'copy-invite':copyInvite();break;
    case'close-modal':closeModal();break;
    case'again':if(duelMatch&&quizKind.startsWith('Pojedynek')){closeModal();openDuelCategoryPicker()}else{closeModal();startQuiz(currentCategory,quizKind)}break;
    case'start-duel':if(duelMatch)openDuelCategoryPicker();else beginMatch();break;
    case'save-profile':{
      const name=$('#editName').value.trim();
      if(!name){toast('Nick nie może być pusty.');break;}
      const pass=$('#editPassword').value;
      if(pass&&pass.length<8){toast('Hasło powinno mieć min. 8 znaków.');break;}if(pass)state.hasPassword=true;const em=($('#editEmail')?.value||'').trim();const av=$('#editAvatar')?.value||'';if(em&&!/\S+@\S+\.\S+/.test(em)){toast('Nieprawidłowy adres e-mail.');break}const ca=currentAccount();if(ca){ca.email=em;ca.avatar=av;saveAccounts(accounts)}
      state.name=name;
      state.username=name.toLowerCase().replace(/\s+/g,'_');
      save();syncProgressToApi();refreshHome();closeModal();toast('Profil zaktualizowany!');
      break;
    }
    case'google-login':openGoogleLogin();break;
    case'user-action':{const u=actionEl?.dataset.user?findAccount(actionEl.dataset.user):null;if(!u){toast('Nie wybrano użytkownika.');break}const isSeedAdmin=u.nick.toLowerCase()==='kuba';showModal(`<div class="close-row"><div><h2>Edytuj konto: ${escapeHtml(u.nick)}</h2><p class="sub">Rola: ${u.role==='admin'?'Administrator':'Gracz'} · Konto od: ${escapeHtml(u.created||'—')}</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="field"><label for="admUserNick">Nick</label><input id="admUserNick" value="${escapeHtml(u.nick)}"${isSeedAdmin?' disabled':''}></div><div class="field"><label for="admUserEmail">E-mail</label><input id="admUserEmail" type="email" value="${escapeHtml(u.email||'')}"></div><div class="field"><label for="admUserPass">Nowe hasło (puste = bez zmian)</label><input id="admUserPass" type="password" placeholder="Minimum 8 znaków"></div><div class="field"><label for="admUserAvatar">Awatar</label><select id="admUserAvatar">${['','🦊','🐺','🦉','🐲','👾','🤖','🐼','🦁','⚽','🎮'].map(av=>`<option value="${av}"${(u.avatar||'')===av?' selected':''}>${av||'Litera nicku'}</option>`).join('')}</select></div><div class="field"><label for="admUserRole">Rola</label><select id="admUserRole"${isSeedAdmin?' disabled':''}><option value="player"${u.role==='player'?' selected':''}>Gracz</option><option value="admin"${u.role==='admin'?' selected':''}>Administrator</option></select></div><p class="sub">IP: ${escapeHtml(u.ip||'—')} · Ostatnie logowanie: ${escapeHtml(u.lastLogin||'—')}</p><p class="sub">${(()=>{const pts=u.nick===sessionUser?.nick?state.points:(u.progress?u.progress.points:(u.points||0));const lv=computeLevel(pts);return 'Punkty: '+pts+' · Poziom: '+lv+' · Ranga: '+escapeHtml(rankForLevel(lv).name)})()}</p><button class="btn btn-primary" style="width:100%" data-action="user-save" data-user="${escapeHtml(u.nick)}">Zapisz zmiany</button><div class="toggle-row">Ukryj gracza z wyszukiwania i rankingu<input type="checkbox" class="toggle" id="admUserHidden"${u.hidden?' checked':''}></div><div class="field"><label for="admUserPoints">Punkty do przyznania</label><input id="admUserPoints" type="number" min="0" value="0"></div>${u.nick.toLowerCase()!=='kuba'?`<button class="btn btn-purple" style="width:100%;margin-top:8px" data-action="user-grant" data-user="${escapeHtml(u.nick)}">Przyznaj punkty</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="user-reset" data-user="${escapeHtml(u.nick)}">Resetuj postępy gracza</button>`:''}<div class="field"><label for="admPmText">Prywatna wiadomość do gracza</label><textarea id="admPmText" placeholder="Napisz wiadomość..."></textarea></div><button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="send-pm" data-user="${escapeHtml(u.nick)}">✉ Wyślij prywatną wiadomość</button>${u.role!=='admin'?`<button class="btn btn-danger" style="width:100%;margin-top:8px" data-action="user-delete" data-user="${escapeHtml(u.nick)}">Usuń konto gracza</button>`:''}${u.nick.toLowerCase()!=='kuba'?`<button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="user-ban" data-user="${escapeHtml(u.nick)}">${u.status==='banned'?'Odblokuj konto':'Zablokuj konto'}</button>`:''}${u.role!=='admin'?`<button class="btn btn-ghost" style="width:100%;margin-top:8px" data-action="admin-impersonate" data-user="${escapeHtml(u.nick)}">👁 Zobacz jako ten gracz</button>`:''}`);break;}
    case'user-save':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const oldNick=actionEl?.dataset.user;const u=findAccount(oldNick);if(!u){toast('Nie znaleziono użytkownika.');break}const nn=($('#admUserNick')?.value||'').trim();const np=$('#admUserPass')?.value||'';const nr=$('#admUserRole')?.value||u.role;if(nn.length<3){toast('Nick musi mieć min. 3 znaki.');break}const clash=findAccount(nn);if(clash&&clash!==u){toast('Ten nick jest już zajęty.');break}if(np&&np.length<8){toast('Hasło musi mieć min. 8 znaków.');break}if(u.role==='admin'&&nr!=='admin'&&accounts.filter(a=>a.role==='admin').length<=1){toast('Nie można usunąć ostatniego administratora.');break}const admEm=($('#admUserEmail')?.value||'').trim();if(admEm&&!/\S+@\S+\.\S+/.test(admEm)){toast('Nieprawidłowy adres e-mail.');break}u.nick=nn;u.email=admEm;u.hidden=$('#admUserHidden')?.checked||false;u.avatar=$('#admUserAvatar')?.value||'';if(np)u.passHash=hashPassword(np);if(u.nick.toLowerCase()!=='kuba')u.role=nr;saveAccounts(accounts);if(sessionUser&&sessionUser.nick===oldNick){setSession({nick:u.nick,role:u.role});state.name=u.nick;state.username=u.nick.toLowerCase().replace(/\s+/g,'_');save()}refreshHome();renderAdminUsers();closeModal();audit('Edytowano użytkownika',u.nick+' rola='+u.role);toast('Zapisano zmiany użytkownika: '+u.nick);break;}
    case'user-ban':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const bu=findAccount(actionEl?.dataset.user);if(!bu||bu.nick.toLowerCase()==='kuba'){toast('Nie można zablokować tego konta.');break}bu.status=bu.status==='banned'?'active':'banned';saveAccounts(accounts);renderAdminUsers();closeModal();audit('Blokada konta',bu.nick+': '+bu.status);toast(bu.status==='banned'?'Zablokowano konto: '+bu.nick:'Odblokowano konto: '+bu.nick);break;}
    case'user-grant':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const gu=findAccount(actionEl?.dataset.user);const amt=parseInt(($('#admUserPoints')?.value||'0'),10);if(!gu||!(amt>0)||amt>100000){toast('Podaj liczbę punktów 1–100000.');break}gu.points=(gu.points||0)+amt;if(!gu.progress)gu.progress={points:gu.points};else gu.progress.points=(gu.progress.points||0)+amt;saveAccounts(accounts);if(sessionUser&&gu.nick===sessionUser.nick){state.points+=amt;syncLevel();save()}audit('Przyznano punkty',gu.nick+' +'+amt);renderAdminUsers();closeModal();toast('Przyznano '+amt+' pkt graczowi '+gu.nick);break;}
    case'user-reset':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const ru=findAccount(actionEl?.dataset.user);if(!ru){toast('Nie znaleziono użytkownika.');break}ru.points=0;if(ru.progress){ru.progress.points=0;ru.progress.played=0;ru.progress.correct=0;ru.progress.level=1;ru.progress.history=[];ru.progress.perfectQuizzes=0;ru.progress.duelWins=0;ru.progress.duelPlayed=0}saveAccounts(accounts);if(sessionUser&&ru.nick===sessionUser.nick){state.points=0;state.played=0;state.correct=0;state.perfectQuizzes=0;state.level=1;state.history=[];save()}audit('Reset postępów',ru.nick);renderAdminUsers();refreshHome();closeModal();toast('Zresetowano postępy gracza '+ru.nick);break;}
    case'user-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const dn=actionEl?.dataset.user;accounts=accounts.filter(a=>a.nick!==dn);saveAccounts(accounts);renderAdminUsers();closeModal();audit('Usunięto konto',dn);toast('Usunięto konto: '+dn);break;}
    case'mod-approve':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const mi=Number(actionEl?.dataset.index);const item=state.pendingQuestions[mi];if(item&&item.choices&&item.choices.length>=4){if(!state.customQuestions)state.customQuestions={};(state.customQuestions[item.category]=state.customQuestions[item.category]||[]).push([item.text,item.choices[0],item.choices.slice(1)]);Object.keys(poolCountCache).forEach(k=>delete poolCountCache[k])}state.pendingQuestions.splice(mi,1);save();renderAdminUsers();refreshHome();audit('Zatwierdzono pytanie',item?.category||'');toast('Pytanie zatwierdzone.');break;}
    case'mod-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const di2=Number(actionEl?.dataset.index);audit('Odrzucono pytanie',state.pendingQuestions[di2]?.text||'');state.pendingQuestions.splice(di2,1);save();renderAdminUsers();toast('Pytanie odrzucone.');break;}
    case'send-pm':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const to=actionEl?.dataset.user||$('#pmTo')?.value;const txt=((actionEl?.dataset.user?$('#admPmText')?.value:$('#pmText')?.value)||'').trim();if(!to||!findAccount(to)){toast('Wybierz gracza.');break}if(!txt){toast('Wpisz treść wiadomości.');break}if(txt.length>(state.config?.maxChatLength||500)){toast('Wiadomość za długa (maks. '+(state.config?.maxChatLength||500)+' znaków).');break}const msgs=loadPMs();msgs.unshift({id:'m'+Date.now(),to,from:'Administrator',text:maskProfanity(txt),ts:new Date().toISOString().slice(0,16).replace('T',' '),read:false});savePMs(msgs);apiFetch('/api/messages',{method:'POST',body:JSON.stringify({to,text:maskProfanity(txt)})});audit('Wiadomość prywatna',to+': '+txt.slice(0,40));renderSentPMs();updateNotifDot();const ta=actionEl?.dataset.user?$('#admPmText'):$('#pmText');if(ta)ta.value='';if(actionEl?.dataset.user)closeModal();toast('Wysłano wiadomość do gracza '+to);break;}
    case'pm-read':{const list=loadPMs();const mm=list.find(x=>x.id===actionEl?.dataset.id);if(mm){mm.read=true;savePMs(list)}renderPMs();if(document.querySelector('#modal')?.classList.contains('show'))openNotifications();else updateNotifDot();break;}
    case'pm-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}savePMs(loadPMs().filter(x=>x.id!==actionEl?.dataset.id));renderSentPMs();updateNotifDot();toast('Usunięto wiadomość.');break;}
    case'send-notif':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const txt=($('#notifText')?.value||'').trim();if(!txt){toast('Wpisz treść powiadomienia.');break}const ns=loadNotifs();ns.unshift({id:'n'+Date.now(),text:txt,ts:new Date().toISOString().slice(0,16).replace('T',' ')});saveNotifs(ns);apiFetch('/api/admin/notifications',{method:'POST',body:JSON.stringify({text:txt})});audit('Powiadomienie',txt.slice(0,40));renderAdminNotifs();updateNotifDot();const nt=$('#notifText');if(nt)nt.value='';toast('Powiadomienie wysłane do wszystkich graczy.');break;}
    case'notif-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}saveNotifs(loadNotifs().filter(x=>x.id!==actionEl?.dataset.id));renderAdminNotifs();updateNotifDot();toast('Usunięto powiadomienie.');break;}
    case'notif-read-all':{const reads=readStorage('quizora-notif-read',{});loadNotifs().forEach(n=>{reads[n.id]=true});localStorage.setItem('quizora-notif-read',JSON.stringify(reads));updateNotifDot();openNotifications();break;}
    case'save-progression':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const base=Number($('#cfgXpBase')?.value),gr=Number($('#cfgXpGrowth')?.value),mx=Number($('#cfgMaxLevel')?.value);if(!(base>=10&&base<=1000)){toast('Baza XP: 10–1000.');break}if(!(gr>=0&&gr<=25)){toast('Wzrost XP: 0–25%.');break}if(!(mx>=10&&mx<=100)){toast('Poziom maksymalny: 10–100.');break}const ranksRaw=($('#cfgRanks')?.value||'').trim();let ranks=[];if(ranksRaw){for(const line of ranksRaw.split('\n')){const parts=line.split(':');const lv=parseInt(parts[0],10),nm=parts.slice(1).join(':').trim();if(!(lv>=1&&lv<=100&&nm))continue;ranks.push({level:lv,name:nm})}}ranks.sort((a,b)=>a.level-b.level);if(!ranks.some(r=>r.level===1))ranks.unshift({level:1,name:'Nowicjusz'});const perf=Number($('#cfgPerfectReward')?.value),duelw=Number($('#cfgDuelWinReward')?.value),lvlr=Number($('#cfgLevelReward')?.value);if([perf,duelw,lvlr].some(v=>isNaN(v)||v<0||v>5000)){toast('Nagrody: 0–5000 pkt.');break}state.config.levelSystem={base:Math.round(base),growth:gr,max:Math.round(mx)};state.config.ranks=ranks;state.config.perfectReward=Math.round(perf);state.config.duelWinReward=Math.round(duelw);state.config.levelReward=Math.round(lvlr);save();state.level=computeLevel(state.points);audit('System poziomów','baza='+base+' wzrost='+gr+'% max='+mx);refreshHome();renderRewardsAdmin();toast('Zapisano system poziomów i nagród.');break;}
    case'grant-claimable':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const to=$('#grantRewardAccount')?.value;const amt=parseInt($('#grantRewardAmount')?.value||'0',10);const tp=($('#grantRewardType')?.value||'').trim()||'Nagroda od administratora';if(!to||!(amt>0)||amt>100000){toast('Wybierz gracza i kwotę 1–100000.');break}const entry={id:'r'+Date.now()+Math.floor(Math.random()*99999),type:tp,amount:amt,ts:new Date().toISOString().slice(0,16).replace('T',' ')};const acc=findAccount(to);if(acc&&sessionUser&&acc.nick===sessionUser.nick){if(!Array.isArray(state.claimableRewards))state.claimableRewards=[];state.claimableRewards.unshift(entry)}else if(acc){acc.claimableRewards=acc.claimableRewards||[];acc.claimableRewards.unshift(entry);saveAccounts(accounts)}save();audit('Przyznano nagrodę do odebrania',to+' +'+amt+' ('+tp+')');refreshHome();toast('Przyznano nagrodę graczowi '+to);break;}
    case'claim-reward':{if(!Array.isArray(state.claimableRewards))state.claimableRewards=[];const ri=state.claimableRewards.findIndex(r=>r.id===actionEl?.dataset.id);if(ri<0){toast('Nie znaleziono nagrody.');break}const rw=state.claimableRewards.splice(ri,1)[0];state.points+=rw.amount;if(!Array.isArray(state.rewardHistory))state.rewardHistory=[];state.rewardHistory.unshift({type:rw.type,amount:rw.amount,nick:sessionUser?.nick||state.name,ts:new Date().toISOString().slice(0,16).replace('T',' ')});state.rewardHistory=state.rewardHistory.slice(0,50);syncLevel();save();syncProgressToApi();refreshHome();toast('Odebrano nagrodę: +'+rw.amount+' pkt ('+rw.type+')');break;}
    case'view-user':openPublicProfile(actionEl?.dataset.user);break;
    case'friend-add':{const fn2=actionEl?.dataset.user;if(!fn2||!findAccount(fn2))break;if(!Array.isArray(state.friends))state.friends=[];if(!state.friends.includes(fn2))state.friends.push(fn2);save();renderFriends();toast('Dodano znajomego: '+fn2);openPublicProfile(fn2);break;}
    case'friend-remove':{const fn4=actionEl?.dataset.user;state.friends=(state.friends||[]).filter(x=>x!==fn4);save();renderFriends();toast('Usunięto znajomego: '+fn4);break;}
    case'friend-challenge':{const fn3=actionEl?.dataset.user;if(!fn3)break;closeModal();navigate('duel');inviteDuelPlayer(fn3);break;}
    case'user-block':{const bn=actionEl?.dataset.user;if(!bn)break;if(!Array.isArray(state.blockedUsers))state.blockedUsers=[];if(!state.blockedUsers.includes(bn))state.blockedUsers.push(bn);if(Array.isArray(state.friends))state.friends=state.friends.filter(x=>x!==bn);save();renderFriends();renderUserSearch();toast('Zablokowano gracza: '+bn);if(document.querySelector('#modal')?.classList.contains('show'))openPublicProfile(bn);break;}
    case'user-unblock':{const bn2=actionEl?.dataset.user;state.blockedUsers=(state.blockedUsers||[]).filter(x=>x!==bn2);save();renderFriends();renderUserSearch();toast('Odblokowano gracza: '+bn2);if(document.querySelector('#modal')?.classList.contains('show'))openPublicProfile(bn2);break;}
    case'comment-like':{const ci=Number(actionEl?.dataset.index);const cm=state.comments?.[ci];if(!cm)break;cm.likes=cm.likes||0;if(cm.liked){cm.likes=Math.max(0,cm.likes-1);cm.liked=false}else{cm.likes++;cm.liked=true}save();renderComments();break;}
    case'copy-profile':{const txt='@'+state.username+' · Poziom '+state.level+' · '+state.points+' pkt w Quizora';if(navigator.clipboard?.writeText){navigator.clipboard.writeText(txt).then(()=>toast('Skopiowano profil gracza.')).catch(()=>toast(txt))}else toast(txt);break;}
    case'redeem-promo':{if(!sessionUser){toast('Zaloguj się, aby zrealizować kod.');navigate('profile');break}const code=($('#promoCodeInput')?.value||'').trim().toUpperCase();if(!code){toast('Wpisz kod promocyjny.');break}const promos=loadPromos();const pr=promos.find(x=>x.code===code);if(!pr){toast('Nieprawidłowy kod promocyjny.');break}if(!Array.isArray(state.redeemedPromo))state.redeemedPromo=[];if(state.redeemedPromo.includes(code)){toast('Ten kod już wykorzystałeś.');break}if((pr.usedBy||[]).length>=pr.maxUses){toast('Limit użyć tego kodu został wyczerpany.');break}pr.usedBy=pr.usedBy||[];pr.usedBy.push(sessionUser.nick);savePromos(promos);state.redeemedPromo.push(code);state.points+=pr.points;if(!Array.isArray(state.rewardHistory))state.rewardHistory=[];state.rewardHistory.unshift({type:'Kod promocyjny '+code,amount:pr.points,nick:sessionUser.nick,ts:new Date().toISOString().slice(0,16).replace('T',' ')});syncLevel();save();syncProgressToApi();refreshHome();toast('Zrealizowano kod: +'+pr.points+' pkt');break;}
    case'promo-create':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const code=($('#promoCodeText')?.value||'').trim().toUpperCase();const pts=parseInt($('#promoPoints')?.value||'0',10);const mx=parseInt($('#promoMaxUses')?.value||'0',10);if(code.length<4){toast('Kod musi mieć min. 4 znaki.');break}if(!(pts>0&&pts<=100000)||!(mx>=1&&mx<=100000)){toast('Podaj punkty i limit użyć.');break}const promos=loadPromos();if(promos.some(x=>x.code===code)){toast('Taki kod już istnieje.');break}promos.unshift({code,points:pts,maxUses:mx,usedBy:[]});savePromos(promos);audit('Utworzono kod promocyjny',code+' +'+pts);renderPromosAdmin();toast('Utworzono kod: '+code);break;}
    case'promo-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const dc=actionEl?.dataset.code;savePromos(loadPromos().filter(x=>x.code!==dc));renderPromosAdmin();audit('Usunięto kod promocyjny',dc);toast('Usunięto kod promocyjny.');break;}
    case'customq-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const cat=actionEl?.dataset.cat,ix=Number(actionEl?.dataset.index);if(state.customQuestions?.[cat]){state.customQuestions[cat].splice(ix,1);if(!state.customQuestions[cat].length)delete state.customQuestions[cat]}Object.keys(poolCountCache).forEach(k=>delete poolCountCache[k]);save();renderCustomQuestions();refreshHome();audit('Usunięto pytanie z puli',cat);toast('Usunięto pytanie z puli kategorii.');break;}
    case'missions-reset':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}state.dailyMissions=null;save();ensureDailyMissions();refreshHome();audit('Reset misji dziennych','Wygenerowano nowe misje');toast('Misje dzienne zostały zresetowane.');break;}
    case'mission-claim':{ensureDailyMissions();const m=state.dailyMissions.items.find(i=>i.id===actionEl?.dataset.id);if(!m||m.claimed||m.progress<m.target){toast('Misja jeszcze nieskończona.');break}m.claimed=true;state.points+=m.reward;syncLevel();save();syncProgressToApi();refreshHome();toast('Misja ukończona: +'+m.reward+' pkt');break;}
    case'chat-open':openChat(actionEl?.dataset.user);break;
    case'chat-send':{const to=actionEl?.dataset.user;const txt=($('#chatInput')?.value||'').trim();if(!sessionUser||!to||!txt){toast('Wpisz treść wiadomości.');break}if(txt.length>(state.config?.maxChatLength||500)){toast('Wiadomość za długa (maks. '+(state.config?.maxChatLength||500)+' znaków).');break}sendChatMessage(sessionUser.nick,to,txt);openChat(to);break;}
    case'chat-template':{const to=actionEl?.dataset.user;const txt=actionEl?.dataset.text||'';if(!sessionUser||!to||!txt)break;sendChatMessage(sessionUser.nick,to,txt);openChat(to);break;}
    case'pm-template-fill':{const tg=document.querySelector('#'+(actionEl?.dataset.target||''));if(tg){tg.value=actionEl?.dataset.text||'';tg.focus()}break;}
    case'pub-comment':{const to=actionEl?.dataset.user;const acc=findAccount(to);const txt=($('#pubCommentText')?.value||'').trim();if(!acc||!txt){toast('Wpisz treść komentarza.');break}if((state.blockedUsers||[]).includes(to)){toast('Zablokowałeś tego gracza.');break}acc.publicComments=acc.publicComments||[];acc.publicComments.unshift({name:sessionUser.nick,text:txt,ts:new Date().toISOString().slice(0,16).replace('T',' ')});acc.publicComments=acc.publicComments.slice(0,50);saveAccounts(accounts);openPublicProfile(to);toast('Dodano komentarz.');break;}
    case'pause-quiz':{if(quizKind.startsWith('Pojedynek'))break;paused=!paused;const pb=document.querySelector('#pauseBtn');if(pb)pb.textContent=paused?'▶ Wznów':'⏸ Pauza';if(paused){clearInterval(timerId)}else if(selected===null){startQuestionTimer()}break;}
    case'revive':{if(lifelines.revive||selected===null||paused)break;lifelines.revive=true;const rb3=$('#reviveBtn');if(rb3)rb3.hidden=true;$$('.answer').forEach((el,i)=>{if(i!==selected){el.disabled=false;el.classList.remove('wrong','correct')}});selected=null;seconds=10;$('#timer').textContent=seconds;$('#nextQuestion').disabled=true;const af=$('#answerFeedback');if(af){af.textContent='Druga szansa — wybierz inną odpowiedź';af.style.color='var(--text)'}startQuestionTimer();break;}
    case'next-random':closeModal();startQuiz(randomCategory(currentCategory?.id),'Losowa kategoria');break;
    case'share-result':{const txt=lastResult?('🎓 Quizora: '+lastResult.score+'/'+lastResult.total+' w kategorii '+lastResult.cat+' (+'+lastResult.earned+' pkt)'):'Quizora';if(navigator.clipboard?.writeText){navigator.clipboard.writeText(txt).then(()=>toast('Skopiowano wynik.')).catch(()=>toast(txt))}else toast(txt);break;}
    case'fav-filter':favOnly=!favOnly;document.querySelector('#favFilterBtn')?.classList.toggle('btn-purple',favOnly);renderAllCategories();break;
    case'comment-delete':{const ci2=Number(actionEl?.dataset.index);state.comments.splice(ci2,1);save();renderComments();toast('Usunięto komentarz.');break;}
    case'backend-refresh':refreshBackendStatus();toast('Odświeżono status backendu.');break;
    case'errorlog-clear':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}localStorage.removeItem('quizora-error-log');renderAudit();toast('Log błędów wyczyszczony.');break;}
    case'admin-reset-all':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}showModal(`<div class="close-row"><div><h2>Reset postępów wszystkich graczy?</h2><p class="sub">Ta operacja zeruje punkty, poziomy i statystyki wszystkich kont na tym urządzeniu. Tej czynności nie można cofnąć.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div style="display:flex;gap:8px"><button class="btn btn-danger" style="flex:1" data-action="admin-reset-confirm">Tak, resetuj wszystko</button><button class="btn btn-ghost" style="flex:1" data-action="close-modal">Anuluj</button></div>`);break;}
    case'admin-reset-confirm':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}accounts.forEach(a=>{a.points=0;if(a.progress){a.progress.points=0;a.progress.played=0;a.progress.correct=0;a.progress.level=1;a.progress.history=[];a.progress.perfectQuizzes=0;a.progress.duelWins=0;a.progress.duelPlayed=0}});saveAccounts(accounts);const ca=currentAccount();if(ca)applyAccountProgress(ca);save();audit('Reset postępów wszystkich graczy','Panel administratora');closeModal();refreshHome();toast('Zresetowano postępy wszystkich graczy.');break;}
    case'export-users-csv':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const rows=[['Nick','Email','Rola','Status','Ukryty','Punkty','Poziom','IP','Ostatnie logowanie'],...accounts.map(a=>{const pts=a.progress?a.progress.points||0:(a.points||0);return[a.nick,a.email||'',a.role,a.status||'active',a.hidden?'tak':'nie',pts,computeLevel(pts),a.ip||'',a.lastLogin||'']})];const csv=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(';')).join('\n');const blob=new Blob(["\ufeff"+csv],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='quizora-users.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);audit('Eksport użytkowników CSV',accounts.length+' kont');toast('Pobrano listę użytkowników CSV.');break;}
    case'admin-impersonate':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const tu=findAccount(actionEl?.dataset.user);if(!tu||tu.role==='admin'){toast('Podgląd dostępny tylko dla kont graczy.');break}persistAccountProgress();localStorage.setItem('quizora-impersonate',JSON.stringify({nick:sessionUser.nick,role:sessionUser.role}));setSession({nick:tu.nick,role:tu.role});applyAccountProgress(tu);state.name=tu.nick;state.username=tu.nick.toLowerCase().replace(/\s+/g,'_');save();closeModal();refreshHome();navigate('profile');audit('Podgląd konta gracza',tu.nick);toast('Podgląd jako: '+tu.nick);break;}
    case'impersonate-exit':{const back=readStorage('quizora-impersonate',null);if(!back)break;persistAccountProgress();localStorage.removeItem('quizora-impersonate');const ba=findAccount(back.nick);setSession({nick:back.nick,role:back.role});if(ba)applyAccountProgress(ba);state.name=back.nick;state.username=back.nick.toLowerCase().replace(/\s+/g,'_');save();refreshHome();navigate('admin');toast('Powrót na konto administratora.');break;}
    case'audit-clear':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}localStorage.setItem('quizora-audit','[]');renderAudit();toast('Dziennik wyczyszczony.');break;}
    case'export-data':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const data={accounts,state:{points:state.points,played:state.played,correct:state.correct,name:state.name,username:state.username},config:state.config,customCategories:categories.filter(c=>c.custom),disabledCategories:[...disabledCatIds],catOverrides:readStorage('quizora-cat-overrides',{}),customQuestions:state.customQuestions||{},pendingQuestions:state.pendingQuestions||[],audit:readStorage('quizora-audit',[])};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='quizora-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);audit('Eksport danych','Pobrano kopię zapasową');renderAudit();break;}
    case'import-data':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const fi=$('#importFile');if(fi)fi.click();break;}
    case'moderate':toast('Otwórz zakładkę Moderacja w panelu.');break;
    case'add-category':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const cn=($('#newCatName')?.value||'').trim();const cg=$('#newCatGroup')?.value||'Wiedza ogólna';const ci=($('#newCatIcon')?.value||'🎲').trim()||'🎲';if(cn.length<3){toast('Nazwa kategorii: min. 3 znaki.');break}if(categories.some(c=>c.name.toLowerCase()===cn.toLowerCase())){toast('Taka kategoria już istnieje.');break}const nid=categories.reduce((m,x)=>Math.max(m,x.id),-1)+1;categories.push({name:cn,icon:ci,group:cg,tint:palette[nid%palette.length],id:nid,plays:0,count:500,custom:true});saveCustomCategories();refreshHome();renderStats();renderAllCategories();audit('Dodano kategorię',cn);toast('Dodano kategorię: '+cn);break;}
    case'category-toggle':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const cid=Number(actionEl?.dataset.id);if(disabledCatIds.has(cid))disabledCatIds.delete(cid);else disabledCatIds.add(cid);saveDisabledCats();refreshHome();renderStats();renderAllCategories();audit('Zmiana kategorii','id '+cid+' aktywna='+!disabledCatIds.has(cid));toast(disabledCatIds.has(cid)?'Kategoria wyłączona.':'Kategoria włączona.');break;}
    case'category-delete':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const cid=Number(actionEl?.dataset.id);const ix=categories.findIndex(c=>c.id===cid);if(ix<0||!categories[ix].custom){toast('Można usuwać tylko kategorie dodane przez administratora.');break}const nm=categories[ix].name;categories.splice(ix,1);disabledCatIds.delete(cid);saveCustomCategories();saveDisabledCats();refreshHome();renderStats();renderAllCategories();audit('Usunięto kategorię',nm);toast('Usunięto kategorię: '+nm);break;}
    case'category-edit':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const c=categories.find(x=>x.id===Number(actionEl?.dataset.id));if(!c){toast('Nie znaleziono kategorii.');break}showModal(`<div class="close-row"><div><h2>Edytuj kategorię</h2><p class="sub">Grupa: ${escapeHtml(c.group)} · pytań w puli: ${getPoolCount(c)}</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="field"><label for="admCatName">Nazwa</label><input id="admCatName" value="${escapeHtml(c.name)}"></div><div class="field"><label for="admCatIcon">Ikona</label><input id="admCatIcon" value="${escapeHtml(c.icon)}" maxlength="4"></div><button class="btn btn-primary" style="width:100%" data-action="category-save" data-id="${c.id}">Zapisz kategorię</button>`);break;}
    case'category-save':{if(!isAdmin()){toast('Brak uprawnień administratora.');break}const c=categories.find(x=>x.id===Number(actionEl?.dataset.id));if(!c){toast('Nie znaleziono kategorii.');break}const nn=($('#admCatName')?.value||'').trim();if(nn.length<3){toast('Nazwa kategorii: min. 3 znaki.');break}if(categories.some(x=>x!==c&&x.name.toLowerCase()===nn.toLowerCase())){toast('Taka kategoria już istnieje.');break}c.name=nn;c.icon=($('#admCatIcon')?.value||c.icon).trim()||c.icon;catOverrides[c.id]={name:c.name,icon:c.icon};saveCatOverrides();if(c.custom)saveCustomCategories();audit('Edytowano kategorię',nn);refreshHome();renderStats();renderAllCategories();closeModal();toast('Zapisano kategorię: '+nn);break;}
    case'add-question':
      if(!isAdmin()){toast('Brak uprawnień administratora.');break;}
      showModal(`<div class="close-row"><div><h2>Dodaj pytanie</h2><p class="sub">Uzupełnij treść i odpowiedzi.</p></div><button class="icon-btn" data-action="close-modal" aria-label="Zamknij">×</button></div><div class="field"><label for="newQuestion">Treść pytania</label><textarea id="newQuestion" placeholder="Wpisz pytanie..."></textarea></div><div class="field"><label for="newQCorrect">Poprawna odpowiedź</label><input id="newQCorrect" placeholder="Poprawna odpowiedź"></div><div class="field"><label for="newQWrong">Błędne odpowiedzi (po przecinku, 3)</label><input id="newQWrong" placeholder="zła odpowiedź, kolejna, kolejna"></div><div class="field"><label for="newQuestionCategory">Kategoria</label><select id="newQuestionCategory">${activeCategories().map(c=>`<option>${escapeHtml(c.name)}</option>`).join('')}</select></div><button class="btn btn-primary" style="width:100%" data-action="save-question">Zapisz pytanie</button>`);
      break;
    case'save-question':
      if(!isAdmin()){toast('Brak uprawnień administratora.');break;}
      if(!$('#newQuestion')?.value.trim()){toast('Wpisz treść pytania.');break;}
      var qc2=$('#newQuestionCategory')?.value||currentCategory.name;var corr=($('#newQCorrect')?.value||'').trim();var wrong=($('#newQWrong')?.value||'').split(',').map(x=>x.trim()).filter(Boolean);if((corr||wrong.length)&&(!corr||wrong.length<3)){toast('Podaj poprawną odpowiedź i dokładnie 3 błędne (po przecinku).');break}state.pendingQuestions.push({text:($('#newQuestion')?.value||'').trim(),category:qc2,choices:(corr&&wrong.length>=3)?[corr,...wrong.slice(0,3)]:undefined});save();renderAdminUsers();toast('Pytanie dodane do kolejki moderacji.');closeModal();break;
  }
});
$('#nextQuestion').addEventListener('click',()=>{if(state.quizIndex===totalQuestions-1)finishQuiz();else{state.quizIndex++;showQuestion()}});
$('#categorySearch')?.addEventListener('input',renderAllCategories);
$('#categorySort')?.addEventListener('change',renderAllCategories);
$('#allowRatings')?.addEventListener('change',e=>{state.allowRatings=e.target.checked;save();renderComments();toast(state.allowRatings?'Oceny profilu włączone.':'Oceny profilu wyłączone.')});
$('#allowComments')?.addEventListener('change',e=>{state.allowComments=e.target.checked;save();renderComments();toast(state.allowComments?'Komentarze włączone.':'Komentarze wyłączone.')});
$('#showEmailToggle')?.addEventListener('change',e=>{state.showEmail=e.target.checked;save();toast(e.target.checked?'Twój e-mail jest widoczny publicznie.':'E-mail ukryty publicznie.')});
$('#soundToggle')?.addEventListener('change',e=>{state.soundOn=e.target.checked;save();toast(e.target.checked?'Dźwięki włączone.':'Dźwięki wyłączone.');if(e.target.checked)playTone(880,.12)});
$('#vibrationToggle')?.addEventListener('change',e=>{state.vibrationOn=e.target.checked;save();toast(e.target.checked?'Wibracja włączona.':'Wibracja wyłączona.')});
$('#adminUserSearch')?.addEventListener('input',renderAdminUsers);
$('#userSearchInput')?.addEventListener('input',renderUserSearch);
$('#categoryGroupFilter')?.addEventListener('change',renderAllCategories);
$('#rankPeriod')?.addEventListener('change',e=>{rankPeriod=e.target.value;renderStats()});
$('#themeToggle')?.addEventListener('change',e=>{state.lightTheme=e.target.checked;applyTheme();save();toast(e.target.checked?'Jasny motyw włączony.':'Ciemny motyw włączony.')});
$('#largeTextToggle')?.addEventListener('change',e=>{state.largeText=e.target.checked;applyTheme();save()});
$('#reduceMotionToggle')?.addEventListener('change',e=>{state.reduceMotion=e.target.checked;applyTheme();save()});
$('#adminPmFilter')?.addEventListener('change',renderSentPMs);
$('#notifBtn')?.addEventListener('click',()=>openNotifications());
$('#importFile')?.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;f.text().then(txt=>{try{const d=JSON.parse(txt);if(!d||!Array.isArray(d.accounts))throw new Error('bad backup');localStorage.setItem('quizora-accounts',JSON.stringify(d.accounts));const cur=readStorage('quizora-state',{});if(d.state)Object.assign(cur,d.state);if(d.config)cur.config=d.config;if(d.customQuestions)cur.customQuestions=d.customQuestions;if(d.pendingQuestions)cur.pendingQuestions=d.pendingQuestions;localStorage.setItem('quizora-state',JSON.stringify(cur));if(d.customCategories)localStorage.setItem('quizora-custom-categories',JSON.stringify(d.customCategories));if(d.disabledCategories)localStorage.setItem('quizora-disabled-categories',JSON.stringify(d.disabledCategories));if(d.catOverrides)localStorage.setItem('quizora-cat-overrides',JSON.stringify(d.catOverrides));if(d.audit)localStorage.setItem('quizora-audit',JSON.stringify(d.audit));audit('Import danych','Przywrócono kopię zapasową');location.reload()}catch{toast('Nieprawidłowy plik kopii zapasowej.')}})});
if(sessionUser){const sa0=findAccount(sessionUser.nick);if(sa0)applyAccountProgress(sa0)}
refreshBackendStatus();window.addEventListener('error',e=>logClientError(e.message||'Nieznany błąd'));window.addEventListener('unhandledrejection',e=>logClientError(e.reason?.message||String(e.reason)));const cgf0=$('#categoryGroupFilter');if(cgf0){[...new Set(categories.map(c=>c.group))].forEach(g=>{const o=document.createElement('option');o.value=g;o.textContent=g;cgf0.appendChild(o)})}
refreshHome();
renderAuthUI();
save();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
