/* ===== DATA: tady se upravuje obsah webu ===== */
const BTP={
  email:'btp.goaltenderservices@gmail.com',
  instagram:'https://www.instagram.com/btp.goaltenderservices/',
  appUrl:'', // až aplikace poběží, doplň adresu a v menu se objeví „Přihlásit do aplikace“
  // anglická verze ukazuje ceny v eurech: (cena v Kč + příplatek) / kurz, zaokrouhleno nahoru na celá eura
  eurKurz:24.47, // kurz ČNB 10. 12. 2026
  eurPriplatek:200,
  programyOd:'dubna 2027', // smaž (dej '') až budou programy spuštěné

  // Měření návštěvnosti a reklamy. Vlož ID a web začne měřit (až po souhlasu návštěvníka s cookies).
  gaId:'', // Google Analytics 4, např. 'G-ABC123XYZ'
  metaPixelId:'', // Meta Pixel (Instagram/Facebook reklama), např. '1234567890123456'

  programy:[
    {id:'Basic',claim:'Vybuduj pevné základy.',pro:'Pro brankáře, kteří chtějí začít s koordinovanou přípravou a vyzkoušet si spolupráci s týmem.',cena:2500,min:1,podminky:'1 měsíc, bez závazku',zahrnuto:[['Videoanalýza',['Rozbor 1 zápasu měsíčně']],['Strava',['Všeobecná brožura']],['Off-ice trénink',['Doporučené off-ice cviky a zásady, jak často trénovat']],['Kompenzační cvičení',['Doporučení k protažení a regeneraci po tréninku']]]},
    {id:'Development',rec:1,claim:'Posuň svou přípravu dál.',pro:'Pro brankáře, kteří chtějí pravidelnou a dlouhodobou spolupráci se specialisty.',cena:3500,min:3,podminky:'minimálně 3 měsíce',zaklad:['Individuální plán přípravy'],zahrnuto:[['Videoanalýza',['Rozbor 2 zápasů měsíčně']],['Strava',['Úvodní konzultace','Všeobecná brožura','Online konzultace 1× měsíčně']],['Off-ice trénink',['Struktura tréninku a týdenní plán','Konzultace 1× měsíčně']],['Kompenzační cvičení',['Týdenní plán','Online konzultace']]]},
    {id:'Elite',claim:'Maximalizuj svou přípravu.',pro:'Pro ambiciózní brankáře, kteří chtějí co nejširší podporu celého týmu.',cena:5000,min:3,podminky:'minimálně 3 měsíce',zaklad:['Individuální plán přípravy'],zahrnuto:[['Videoanalýza',['Rozbor 4 zápasů měsíčně','Doporučení, na čem pracovat']],['Strava',['Recepty','Všeobecná brožura','Kalorické tabulky','Individuální doporučení stravy pro tréninkové a zápasové dny']],['Off-ice trénink',['Plán na měsíc','Online podpora a průběžné konzultace']],['Kompenzační cvičení',['Měsíční plán zaměřený na konkrétní problém','Online diagnostika','Průběžná konzultace']]]}
  ],
  // Web sám ukazuje jen aktuální balíčky: duben–srpen off-season, září–březen sezónní (sezónní poprvé od září 2027)
  // Off-season duben–srpen; obsah doplň do „zahrnuto“ stejně jako u programů
  offseason:[
    {id:'Off-season Basic',claim:'Vybuduj pevné základy.',pro:'Pro brankáře, kteří chtějí přes léto začít s koordinovanou přípravou.',cena:2000,min:1,podminky:'1 měsíc, bez závazku',zahrnuto:[['Strava',['Všeobecná brožura']],['Off-ice trénink',['Doporučené off-ice cviky a zásady, jak často trénovat','Doporučené cviky na trénink očí a reakce']],['Kompenzační cvičení',['Doporučení k protažení a regeneraci po tréninku']]]},
    {id:'Off-season Development',rec:1,claim:'Posuň svou přípravu dál.',pro:'Pro brankáře, kteří chtějí přes léto pravidelně pracovat se specialisty.',cena:3000,min:3,podminky:'minimálně 3 měsíce',zaklad:['Individuální plán přípravy'],zahrnuto:[['Strava',['Úvodní konzultace','Všeobecná brožura','Online konzultace 1× měsíčně']],['Off-ice trénink',['Struktura tréninku a týdenní plán','Konzultace 1× měsíčně','Osobní test reakce a očí a doporučení, na čem pracovat']],['Kompenzační cvičení',['Týdenní plán','Online konzultace']]]},
    {id:'Off-season Elite',claim:'Maximalizuj svou přípravu.',pro:'Pro ambiciózní brankáře, kteří chtějí přes léto co nejširší podporu týmu.',cena:4000,min:3,podminky:'minimálně 3 měsíce',zaklad:['Individuální plán přípravy'],zahrnuto:[['Strava',['Recepty','Všeobecná brožura','Kalorické tabulky','Individuální doporučení stravy pro tréninkové a zápasové dny']],['Off-ice trénink',['Plán na měsíc','Online podpora a průběžné konzultace','Osobní test reakce a očí a měsíční plán postavený na jeho výsledcích']],['Kompenzační cvičení',['Měsíční plán zaměřený na konkrétní problém','Online diagnostika','Průběžná konzultace']]]}
  ],
  // Platí pro všechny programy. Obsah podle oblastí je v „zahrnuto“ u programu: [['Oblast',['položka','položka']]].
  vzdyZahrnuto:['Úvodní konzultace a zhodnocení aktuálního stavu','Aplikace BTP: plán, monitoring a komunikace s týmem','Přístup na Herohero zdarma'],

  // foto: 'foto/josef.webp' (poměr 4:5); bio, zkusenosti a certifikaty se zobrazí, jen když jsou vyplněné
  tym:[
    {jmeno:'Josef Ešler',email:'j.esler@btp-goalie.cz',spec:'Spoluzakladatel · trenér brankářů · videoanalýza',role:'Vede tréninky na ledě a rozebírá s brankáři video ze zápasů i tréninků.',bio:'Brankáře trénuje třetím rokem, od kategorie U9 po U20. Zaměřuje se na techniku bruslení a klade důraz na detail. Práce s brankáři ho baví.',zkusenosti:['Litvínov – mládež do U17 a U20','Graz 99ers – U20 a ICEHL','Amarillo Wranglers – NAHL (USA)','Trenér brankářů U9–U20'],certifikaty:['Trenérská licence B (hráčská)','Trenérská licence C (brankářská)','Střední škola – sportovní management'],foto:'josef.jpg?v=6'},
    {jmeno:'Filip Krasanovský',email:'f.krasanovsky@btp-goalie.cz',spec:'Spoluzakladatel · trenér brankářů · videoanalýza',role:'Vede tréninky na ledě a rozebírá s brankáři video ze zápasů i tréninků.',bio:'Hokejové působení v českých i zahraničních klubech. Zkušenosti z USA, Ruska, Polska, Slovenska a Česka. V současnosti se věnuje trenérství brankářů a videoanalýze.',zkusenosti:['Pilsen Wolves – trenér brankářů U15, U16 a U18 (2026/27)','HC Plzeň – mládež U16–U20, mistr ČR U20 (2016/17)','El Paso Rhinos – WSHL (USA), mistr ligy','KRS Heilongjiang – MHL','Tsen Tou Jilin – VHL','HK 32 Liptovský Mikuláš – slovenská extraliga','HK Martin, HK Levice – 1. liga','HC 19 Humenné – vítěz slovenské 1. ligy (2022/23)','Cracovia Kraków – polská extraliga (2023/24)','SHKM Baník Hodonín – 2. liga (2025/26)'],certifikaty:['Trenérská licence C – brankářská','Trenérská licence C – mládež','Střední škola – sportovní manager'],foto:''},
    {jmeno:'Vojtěch Ešler',email:'v.esler@btp-goalie.cz',spec:'Silově kondiční trenér',role:'Zodpovídá za silově kondiční přípravu brankářů s důrazem na rozvoj sportovní výkonnosti a prevenci zranění.',bio:'Silově kondičním trenérem je třetím rokem, pracuje s amatéry i profesionály. Deset let sám hrál hokej. Vzdělává se u zahraničních trenérů, kteří připravují hráče NHL.',zkusenosti:['FBC Strakonice – silově kondiční trenér','Individuální příprava amatérů i profesionálů','10 let v ledním hokeji'],certifikaty:['Westside Barbell – Personal Training & Athletic Coaching','Westside Barbell – Coaching Foundations | Level 1 Conjugate Pathway','Absolute Sport Science – Programming Strategist'],foto:'vojta.jpg?v=6'},
    {jmeno:'Jakub Vajdečka',email:'j.vajdecka@btp-goalie.cz',spec:'Výživový poradce',role:'Připravuje výživová doporučení pro tréninkové a zápasové dny i pro regeneraci.',bio:'Výživě se věnuje několik let a z původního nadšení se mu stala profese. Sám hraje fotbal, běhá a věnuje se silovému tréninku, proto má ke sportovní výživě blízko. Propojuje osobní zkušenosti s poznatky z vědeckých studií a odborné literatury a přednáší o racionální a sportovní výživě.',zkusenosti:[],certifikaty:['Profesní kvalifikace Výživový poradce – Fitness Institut','Autorizovaná osoba pro profesní kvalifikaci Výživový poradce – Ministerstvo zdravotnictví','Osobní trenér ve fitness – Trenérská škola Vajner'],foto:'jakub.jpg?v=6'}
    // {jmeno:'…',spec:'Fyzioterapeut',role:'…',bio:'',zkusenosti:[],certifikaty:[],foto:''}
  ],

  // Termíny kempů. Prázdné = zobrazí se registrace zájmu.
  // program (nepovinné): [['čas','co se děje'],…] – zobrazí se po rozkliknutí termínu; info (nepovinné): další text k termínu
  // {datum:'17. 1. 2027',typ:'Jednodenní',misto:'Praha',vek:'U11–U15',cena:1200,kapacita:8,stav:'otevřeno'|'poslední místa'|'obsazeno'}
  // počet přihlášených je v prihlaseni.js (podle data kempu); web z něj dopočítá volná místa i stav (3 a méně = poslední místa, 0 = obsazeno)
  kempy:window.KEMPY||[], // z databáze (start.js), spravuje se v aplikaci BTP; kempy.js je jen záloha

  // Reference: zobrazí se, jen když nějaké jsou. {text:'…',autor:'Jméno, rodič brankáře U13'}
  reference:[],

  // Služby s cenou (stránka sluzby.html). pevna:true = cena bez „od“; ceny:[[Kč,'za co']]
  // provozovatelé (údaje z ARES, 14. 12. 2026); zobrazí se v patičce
  provozovatele:[
    {jmeno:'Josef Ešler',ico:'23035668',sidlo:'č.p. 44, 386 01 Přešťovice'},
    {jmeno:'Filip Krasanovský',ico:'09395270',sidlo:'Prokopa Velikého 1232, 347 01 Tachov'}
  ],
  sluzbyInfo:[
    {id:'led',nazev:'Trénink na ledě',popis:'Technika zákroků, pohyb v brankovišti, čtení hry a řešení herních situací.',misto:'Ice Arena Košutka, Plzeň',cca:true,ceny:[[900,'trénink']]},
    {id:'kondice',pevna:true,nazev:'Silově kondiční příprava',popis:'Síla, výbušnost, rychlost a pohybové schopnosti specifické pro brankáře.',misto:'Strakonice',ceny:[[600,'trénink']]},
    {id:'kompenzace',pevna:true,nazev:'Kompenzační cvičení a regenerace',popis:'Péče o kyčle, třísla a záda a regenerace po zátěži.',misto:'Strakonice',ceny:[[600,'trénink']]},
    {id:'vyziva',nazev:'Sportovní výživa',popis:'Individuální doporučení pro tréninkové a zápasové dny i regeneraci.',misto:'Online',cca:true,ceny:[[600,'online konzultace'],[5000,'jídelníček']]},
    {id:'video',pevna:true,nazev:'Videoanalýza',popis:'Kompletní videorozbor zápasu: statistiky, analýza střel a jejich umístění.',misto:'',ceny:[[2000,'zápas']]},
    {id:'vr',nazev:'VR trénink',popis:'Trénink ve virtuální realitě.',misto:'Plzeň nebo Strakonice, po domluvě',ceny:[[500,'hodina'],[300,'30 minut']]},
    {id:'poradenstvi',nazev:'Poradenství',popis:'',misto:'',ceny:[]}
  ],
  sluzby:['Trénink na ledě','Silově kondiční příprava','Kompenzační cvičení a regenerace','Sportovní výživa','Videoanalýza','Kemp','VR trénink','Poradenství']
};

/* ===== spol. části stránek ===== */
const PAGE=document.body.dataset.page||'';
// odkud návštěvník přišel (utm_source z odkazu v bio na Instagramu, reklama…); posílá se s poptávkou
const SRC=(()=>{try{const q=new URLSearchParams(location.search),u=['utm_source','utm_medium','utm_campaign'].map(k=>q.get(k)).filter(Boolean).join(' / ');if(u)sessionStorage.setItem('src',u);else if(!sessionStorage.getItem('src')&&document.referrer&&new URL(document.referrer).host!==location.host)sessionStorage.setItem('src',new URL(document.referrer).hostname);return sessionStorage.getItem('src')||'přímo / neznámo'}catch{return 'neznámo'}})();
// událost pro Google Analytics a Meta Pixel (když běží)
const track=(ga,fb)=>{try{if(window.gtag)gtag('event',ga);if(window.fbq)fbq('track',fb)}catch{}};
// k = počet měsíců; v eurech se nejdřív zaokrouhlí měsíční cena, ať minimum = měsíc × k
const kc=(n,k=1)=>LANG!=='cs'?'€'+Math.ceil((n+BTP.eurPriplatek)/BTP.eurKurz)*k:(n*k).toLocaleString('cs-CZ')+' Kč';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// jazyk: ?lang=en nebo ?lang=cs, web si volbu zapamatuje
const LANG=(()=>{let q=new URLSearchParams(location.search).get('lang');if(!['cs','en','de'].includes(q))q=null;try{if(q)localStorage.setItem('lang',q);return q||localStorage.getItem('lang')||'cs'}catch{return q||'cs'}})();
const LHREF=l=>{const u=new URL(location.href);u.searchParams.set('lang',l);return u.search+u.hash};
const FLAG={"cs": "<svg viewBox=\"0 0 30 20\" width=\"22\" height=\"15\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#d7141a\"/><rect width=\"30\" height=\"10\" fill=\"#fff\"/><path d=\"M0 0 15 10 0 20z\" fill=\"#11457e\"/></svg>", "en": "<svg viewBox=\"0 0 60 30\" width=\"22\" height=\"15\" aria-hidden=\"true\"><clipPath id=\"gb\"><path d=\"M0 0v30h60V0z\"/></clipPath><g clip-path=\"url(#gb)\"><path d=\"M0 0v30h60V0z\" fill=\"#012169\"/><path d=\"M0 0l60 30m0-30L0 30\" stroke=\"#fff\" stroke-width=\"6\"/><path d=\"M0 0l60 30m0-30L0 30\" stroke=\"#C8102E\" stroke-width=\"3\"/><path d=\"M30 0v30M0 15h60\" stroke=\"#fff\" stroke-width=\"10\"/><path d=\"M30 0v30M0 15h60\" stroke=\"#C8102E\" stroke-width=\"6\"/></g></svg>", "de": "<svg viewBox=\"0 0 5 3\" width=\"22\" height=\"15\" aria-hidden=\"true\"><rect width=\"5\" height=\"3\" fill=\"#ffce00\"/><rect width=\"5\" height=\"2\" fill=\"#dd0000\"/><rect width=\"5\" height=\"1\"/></svg>"};
const JAZ=[['cs','CZ','Česky'],['en','EN','English'],['de','DE','Deutsch']];
const OD={cs:'od ',en:'from ',de:'ab '}[LANG];
{const m=document.querySelector('main');if(m){m.id=m.id||'obsah';m.tabIndex=-1;document.body.insertAdjacentHTML('afterbegin',`<a class="skip" href="#${m.id}">Přeskočit na obsah</a>`)}}
const NAV=[['/#jak','Jak to funguje','jak'],['programy.html','Programy','programy'],['sluzby.html','Služby','sluzby'],['tym.html','Náš tým','tym'],['kempy.html','Kempy','kempy'],['rodice.html','Pro rodiče','rodice'],['kontakt.html','Kontakt','kontakt']];
document.getElementById('nav').innerHTML=`<div class="wrap">
  <a class="logo" href="/"><img src="logo-web.png" alt="" width="44" height="44">Between The Pipes</a>
  <nav class="links" id="links" aria-label="Hlavní menu">${NAV.map(([h,t,k])=>`<a href="${h}"${k===PAGE?' aria-current="page"':''}>${t}</a>`).join('')}${BTP.appUrl?`<a class="app" href="${BTP.appUrl}">Přihlásit do aplikace</a>`:''}</nav>
  <details class="langs"><summary class="lang" aria-label="Jazyk / Language / Sprache">${FLAG[LANG]}${JAZ.find(j=>j[0]===LANG)[1]}</summary><div class="langs-m">${JAZ.filter(j=>j[0]!==LANG).map(([l,k,n])=>`<a href="${LHREF(l)}" lang="${l}">${FLAG[l]}${n}</a>`).join('')}</div></details>
  <a class="btn p" href="kontakt.html">Začít spolupráci</a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="links" aria-label="Otevřít menu"><span></span><span></span><span></span></button>
</div>`;
{
  const n=document.getElementById('nav'),b=n.querySelector('.menu');
  b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zavřít menu':'Otevřít menu')});
  n.addEventListener('click',e=>{if(e.target.closest('.links a')){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
}
if(PAGE!=='kontakt'){
  document.body.classList.add('has-bar');
  document.body.insertAdjacentHTML('beforeend','<div class="bar"><a class="btn p" href="kontakt.html">Domluvit nezávaznou konzultaci</a></div>');
}
document.getElementById('foot').innerHTML=`<div class="band"><div class="wrap">
  <div><div class="fl"><img src="logo-web.png" alt="" width="52" height="52"><h2 class="h3" style="margin:0">Between The Pipes</h2></div><p>Komplexní příprava hokejových brankářů. Trénink na ledě, kondice, výživa, videoanalýza a kempy v jednom týmu.</p><p>Trénink na ledě v Plzni, kondiční příprava ve Strakonicích.</p>
    <div class="soc"><a href="${BTP.instagram}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg></a><a href="mailto:${BTP.email}" aria-label="E-mail ${BTP.email}" title="${BTP.email}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a></div></div>
</div><div class="wrap copy"><p class="prov"><b>Provozovatelé:</b> ${BTP.provozovatele.map(p=>`${esc(p.jmeno)}, IČO ${esc(p.ico)}, ${esc(p.sidlo)}`).join(' · ')}<br><span>Oba jsme podnikatelé zapsaní v živnostenském rejstříku. Službu poskytuje a fakturuje ten z nás, který je uvedený v potvrzení objednávky nebo na faktuře. Nejsme plátci DPH.</span></p>© ${new Date().getFullYear()} Between The Pipes · <a href="ochrana-udaju.html">Ochrana osobních údajů</a> · <a href="podminky.html">Obchodní podmínky</a> · <a href="zrusit-termin.html">Zrušit termín</a><br><a class="btn odst" href="odstoupeni.html">Odstoupit od smlouvy</a>${BTP.gaId||BTP.metaPixelId?'<br><button class="linkbtn" type="button" data-cookies>Nastavení cookies</button>':''}</div></div>`;

/* ===== programy ===== */
const planCard=p=>`<article class="plan${p.rec?' rec':''}">
  ${p.rec?'<span class="tag">Doporučujeme</span>':''}
  <h3>BTP ${p.id}</h3>
  <p class="claim">${p.claim}</p>
  <p class="for">${p.pro}</p>
  <div class="price">${kc(p.cena)} <small>/ měsíc</small></div>
  <p class="terms">Délka: <b>${p.podminky}</b><br>Minimální cena spolupráce: <b>${kc(p.cena,p.min)}</b></p>
  <details class="obsah"><summary>Co balíček obsahuje</summary>
    <h4>Základ</h4><ul class="incl">${[...BTP.vzdyZahrnuto,...(p.zaklad||[])].map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
    ${p.zahrnuto.map(([g,xs])=>`<h4>${esc(g)}</h4><ul class="incl">${xs.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`).join('')}
  </details>
  <a class="btn${p.rec?' p':''}" href="kontakt.html?p=${p.id}">${BTP.programyOd?'Mám předběžný zájem':'Vybrat BTP '+p.id}</a>
</article>`;
const NOW=new Date(),M=NOW.getMonth()+1,LETO=(M>=4&&M<=8)||NOW<new Date(2027,8,1);
const AKT=LETO?BTP.offseason:BTP.programy;
document.querySelectorAll('[data-plans]').forEach(el=>el.innerHTML=AKT.map(planCard).join(''));
document.querySelectorAll('[data-plans-from]').forEach(el=>el.textContent=(LETO?'Off-season duben–srpen':'Sezóna září–březen')+(BTP.programyOd?' · spouštíme od '+BTP.programyOd:''));

/* ===== služby ===== */
// služby jako rozbalovací seznam: nahoře název a cena od, po rozkliknutí detail a objednávka
const odCena=x=>{const c=x.ceny.map(p=>p[0]);return c.length?(x.pevna?'':OD)+kc(Math.min(...c)):'Cena po domluvě'};
document.querySelectorAll('[data-sluzby]').forEach(el=>el.innerHTML=BTP.sluzbyInfo.map(x=>`<details class="sv" id="${x.id}"><summary><span class="sv-n">${esc(x.nazev)}</span><span class="sv-c">${odCena(x)}</span></summary>
  <div class="sv-in">${x.popis?`<p class="for">${esc(x.popis)}</p>`:''}
  ${x.misto?`<p class="terms">Kde: <b>${esc(x.misto)}</b></p>`:''}
  ${x.ceny.length?x.ceny.map(([c,za])=>`<div class="price">${x.pevna?'':OD}${kc(c)} <small>/ ${esc(za)}</small></div>`).join(''):'<div class="price"><small>Cena po domluvě</small></div>'}
  <a class="btn p" href="kontakt.html?p=${encodeURIComponent(x.nazev)}" data-sl="${esc(x.nazev)}">Objednat</a></div>
</details>`).join(''));

/* ===== úvod: služby jako karty s cenou "od" ===== */
document.querySelectorAll('[data-sluzby-mini]').forEach(el=>el.innerHTML=BTP.sluzbyInfo.map(x=>{return `<a class="svc-i" href="sluzby.html#${x.id}" data-sl="${esc(x.nazev)}"><h3>${esc(x.nazev)}</h3>${x.misto?`<span class="mut">${esc(x.misto)}</span>`:''}<b>${odCena(x)}</b></a>`}).join(''));

/* ===== tým ===== */
const sil='<svg viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="38" r="22" fill="#4d4d4d"/><path d="M8 110 C10 78 30 66 50 66 C70 66 90 78 92 110Z" fill="#4d4d4d"/></svg>';
const list=(t,a)=>a.length?`<span class="lbl">${t}</span><ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
document.querySelectorAll('[data-team]').forEach(el=>{
  const full=el.dataset.team==='full';
  el.innerHTML=BTP.tym.map(m=>`<article class="member"><div class="ph">${m.foto?`<img src="${m.foto}" alt="${esc(m.jmeno)}" width="400" height="500" loading="lazy">`:sil}</div><div class="tx">
    <h3>${esc(m.jmeno)}</h3><span class="spec">${esc(m.spec)}</span>${m.email?`<a class="mail" href="mailto:${esc(m.email)}">${esc(m.email)}</a>`:''}
    ${full?`<p>${esc(m.role)}</p>${m.bio?`<p>${esc(m.bio)}</p>`:''}${list('Zkušenosti',m.zkusenosti)}${list('Vzdělání a certifikace',m.certifikaty)}`:''}
  </div></article>`).join('');
});

/* ===== kempy ===== */
// proběhlé kempy se nezobrazují (od dalšího dne po termínu)
{const t=new Date();t.setHours(0,0,0,0);BTP.kempy=BTP.kempy.filter(k=>{const[d,m,y]=k.datum.split('.').map(x=>parseInt(x,10));return new Date(y,m-1,d)>=t})}
BTP.kempy.forEach(k=>{const n=k.prihlaseno??(window.PRIHLASENI||{})[k.datum];if(k.kapacita&&Number.isInteger(n)){k.volno=Math.min(k.kapacita,Math.max(0,k.kapacita-n));k.stav=k.volno===0?'obsazeno':k.volno<=3?'poslední místa':'otevřeno'}});
const vek=k=>k.vek?esc(k.vek)+' · ':'';
const mista=k=>k.volno!=null?` · volná místa: ${k.volno} z ${k.kapacita}`:k.kapacita?` · kapacita ${k.kapacita} brankářů`:'';
document.querySelectorAll('[data-camps]').forEach(el=>{
  // termín se rozklikne: harmonogram, info a přihláška jen na tento kemp
  el.innerHTML=BTP.kempy.length?`<div class="terms-list">${BTP.kempy.map((k,i)=>{const full=k.stav==='obsazeno',[den,mes,rok]=k.datum.split('.').map(x=>x.trim()),stav=full?'full':k.stav==='poslední místa'?'low':'open';return`<details class="term-d" id="kemp-${i}"><summary class="term ${stav}">
    <div class="d"><b>${esc(den)}.</b><span>${esc(mes)}. ${esc(rok)}</span></div>
    <div class="inf"><div class="top"><span class="typ">${esc(k.typ)} kemp</span><span class="st">${esc(k.stav)}</span></div>
      <h3>${esc(k.misto)}</h3>
      <div class="meta">${vek(k)}${mista(k).replace(/^ · /,'')}</div></div>
    <div class="buy"><span class="cena">${kc(k.cena)}</span><span class="btn${full?'':' p'}">${full?'Zapsat jako náhradník':'Přihlásit se'}</span></div></summary>
    <div class="term-in"><div>
      ${k.program&&k.program.length?`<h3>Harmonogram</h3><ol class="day">${k.program.map(([t,co])=>`<li><time>${esc(t)}</time><b>${esc(co)}</b></li>`).join('')}</ol>`:''}
      ${k.info?`<p>${esc(k.info)}</p>`:''}
      <p class="mut">Co si vzít s sebou najdeš <a href="#sebou">níže na stránce</a>.</p>
    </div><div><h3>${full?'Zápis náhradníka':'Přihláška na kemp'}</h3><div data-form="Kemp" data-termin="${esc(k.datum+' '+k.misto)}" data-camp="${esc(k.id||'')}"></div></div></div>
  </details>`}).join('')}</div>`
  :`<div class="empty"><b>Nové termíny připravujeme</b><p>Nech nám kontakt a ozveme se ti, jakmile termíny vypíšeme. Registrace zájmu je nezávazná.</p><a class="btn p" href="kontakt.html?p=Kemp">Chci vědět o nových termínech</a></div>`;
});

// odkaz kempy.html#kemp-0 rovnou rozklikne termín
{const h=location.hash&&document.getElementById(location.hash.slice(1));if(h&&h.tagName==='DETAILS')h.open=true}

/* ===== formulář (Web3Forms) ===== */
const FORM_URL='https://api.web3forms.com/submit';
const LEAD_URL='https://eolksaupsjylbwylwqnr.supabase.co/rest/v1/rpc/btp_lead_send';
const LEAD_KEY='sb_publishable_aupmwbmNCBP40mw3KvKnog_Q-HVvMpq'; // veřejný klíč: smí jen odeslat formulář
const W3_KEY='e5b19679-61e1-4b6e-8081-e3d69b4a5f18'; // veřejný klíč Web3Forms: umí jen poslat zprávu na náš e-mail
// CZ a SK mají 9 číslic, ostatní země 6–12; mezery a pomlčky se ignorují
const telOk=(p,s)=>{const n=s.replace(/[\s-]/g,'');return /^\d{9}$/.test(n)};
const KAT=['U11 a mladší','U12–U15','U16–U18','U19 a dospělí'],ADULT='U19 a dospělí';
const PROG=[['Nevím – chci poradit','Nevím – chci poradit'],...AKT.map(p=>['BTP '+p.id,'BTP '+p.id+' · '+kc(p.cena)+' / měsíc'+(BTP.programyOd?' (od '+BTP.programyOd+')':'')]),['Individuální program','Individuální program na míru'],...BTP.sluzby.map(s=>[s,s])];

document.querySelectorAll('[data-form]').forEach(box=>{
  const q=new URLSearchParams(location.search),termin=box.dataset.termin||q.get('termin')||'';
  box.innerHTML=`<form novalidate>
    <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <fieldset class="full"><legend>Kdo poptává</legend><div class="seg">${['Brankář','Rodič nebo zákonný zástupce',...(box.dataset.termin?[]:['Klub'])].map((t,i)=>`<label><input type="radio" name="typ" value="${t}"${i===1?' checked':''}>${t}</label>`).join('')}</div></fieldset>
    <label>Jméno a příjmení<input name="jmeno" autocomplete="name" required maxlength="80"></label>
    <label>Věková kategorie brankáře<select name="kat" required><option value="">Vyber</option>${KAT.map(k=>`<option>${k}</option>`).join('')}</select></label>
    <label>E-mail<input name="mail" type="email" autocomplete="email" required maxlength="120"></label>
    <label>Telefon<span class="tel"><select name="telp" aria-label="Předvolba"><option>+420</option><option>+421</option></select><input name="tel" type="tel" autocomplete="tel-national" aria-label="Telefonní číslo" required></span></label>
    ${box.dataset.termin?'<input type="hidden" name="prog" value="Kemp">':`<label class="full">O co máš zájem<select name="prog">${PROG.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select></label>`}
    ${termin?`<input type="hidden" name="termin" value="${esc(termin)}"><p class="full small">Termín kempu: <b>${esc(termin)}</b></p>`:''}
    <label class="full">Co chceš zlepšit <span class="opt">(nepovinné)</span><textarea name="cile" maxlength="600" placeholder="Třeba pohyb v brankovišti, kondice před sezónou nebo výživa."></textarea></label>
    ${termin?`<label class="full chk"><input type="checkbox" name="foto"><span>Souhlasím se zveřejněním fotek a videí brankáře z kempu na Instagramu BTP. Souhlas je dobrovolný a lze ho kdykoli odvolat.</span></label>`:''}
    ${termin?`<label class="full chk"><input type="checkbox" name="info"><span>Beru na vědomí, že BTP zpracuje údaje k přihlášce a platbám (<a href="ochrana-udaju.html#kempy" target="_blank">zásady</a>).</span></label>
    <p class="full small"><span>Odesláním přihlášky souhlasíš s</span> <a href="podminky.html">obchodními podmínkami</a>.</p>`:'<p class="full small">Zdravotní údaje sem prosím nepiš, probereme je osobně. U brankářů do 18 let posílá poptávku rodič nebo zákonný zástupce. Údaje použijeme jen k tomu, abychom se ozvali. <span>Více v</span> <a href="ochrana-udaju.html">Zásadách ochrany osobních údajů</a>.</p>'}
    <div class="full err" role="alert"></div>
    <div class="full"><button class="btn p" type="submit">${termin?'Odeslat přihlášku':'Odeslat nezávaznou poptávku'}</button></div>
  </form>`;
  const f=box.querySelector('form'),err=f.querySelector('.err'),btn=f.querySelector('[type=submit]'),v=n=>(f.elements[n].value||'').trim();
  const want=q.get('p')||box.dataset.form;
  if(want&&f.elements.prog.options){const o=[...f.elements.prog.options].find(o=>o.value===want||o.value==='BTP '+want);if(o)f.elements.prog.value=o.value}
  f.addEventListener('input',()=>err.textContent='');
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(btn.disabled)return;
    const typ=f.elements.typ.value,kat=v('kat');
    const bad=!v('jmeno')?['jmeno','Doplň jméno a příjmení.']
      :!kat?['kat','Vyber věkovou kategorii brankáře.']
      :(typ==='Brankář'&&kat!==ADULT)?['typ','U brankářů do 18 let posílá poptávku rodič nebo zákonný zástupce. Přepni prosím „Kdo poptává“.']
      :!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('mail'))?['mail','Zkontroluj e-mail.']
      :!telOk(v('telp'),v('tel'))?['tel','Zkontroluj telefon.']
      :(termin&&!f.elements.info.checked)?['info','Potvrď prosím informaci o zpracování údajů.']:null;
    if(bad){err.textContent=bad[1];const el=f.elements[bad[0]];(el instanceof RadioNodeList?el[0]:el).focus();return}
    const text=`Kdo poptává: ${typ}\nJméno: ${v('jmeno')}\nVěková kategorie: ${kat}\nZájem: ${v('prog')}${termin?'\nTermín kempu: '+termin+'\nSouhlas s fotkami na Instagram: '+(f.elements.foto.checked?'ANO':'NE')+'\nSeznámen s informacemi o zpracování údajů: ANO':''}\nE-mail: ${v('mail')}\nTelefon: ${v('telp')} ${v('tel')}\nCíle: ${v('cile')||'–'}\nOdkud přišel: ${SRC}`;
    btn.disabled=true;btn.textContent='Odesílám…';
    try{
      // do aplikace BTP i e-mailem; stačí, když projde jedna cesta
      const doAplikace=f.elements.botcheck.checked?Promise.reject():fetch(LEAD_URL,{method:'POST',headers:{apikey:LEAD_KEY,'Content-Type':'application/json'},body:JSON.stringify({p:{typ,jmeno:v('jmeno'),kat,mail:v('mail'),tel:v('telp')+' '+v('tel'),prog:v('prog'),termin,camp_id:box.dataset.camp||'',foto:!!f.elements.foto?.checked,cile:v('cile'),src:SRC}})}).then(r=>{if(!r.ok)throw 0});
      const emailem=fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3_KEY,botcheck:f.elements.botcheck.checked,subject:`Poptávka z webu: ${v('prog')} (${typ})`,from_name:'Web BTP',email:v('mail'),replyto:v('mail'),zprava:text})}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok||!j.success)throw 0});
      await Promise.any([doAplikace,emailem]);
      box.innerHTML=termin?`<div class="thanks" tabindex="-1"><h3>Děkujeme, přihláška je odeslaná.</h3><p>Ozveme se ti na <b>${esc(v('mail'))}</b>, obvykle do jednoho pracovního dne.</p><ol class="next"><li><b>Potvrdíme přihlášku</b><span>Ověříme volné místo, nebo tě zapíšeme jako náhradníka.</span></li><li><b>Pošleme fakturu</b><span>Místo je rezervované po zaplacení.</span></li><li><b>Pokyny ke kempu</b><span>Před kempem pošleme, co si vzít s sebou.</span></li></ol></div>`:`<div class="thanks" tabindex="-1"><h3>Děkujeme, poptávka je odeslaná.</h3><p>Ozveme se ti na <b>${esc(v('mail'))}</b>, obvykle do jednoho pracovního dne.</p><ol class="next"><li><b>Ozveme se ti</b><span>Domluvíme termín úvodní konzultace.</span></li><li><b>Úvodní konzultace</b><span>Probereme, kde jsi teď a čeho chceš dosáhnout.</span></li><li><b>Návrh spolupráce</b><span>Doporučíme program nebo služby, které ti dávají smysl.</span></li></ol></div>`;
      track('generate_lead','Lead');
      box.firstElementChild.focus();
    }catch{
      err.innerHTML='Odeslání se nepovedlo. Zkus to prosím znovu, nebo nám napiš na <a href="mailto:'+BTP.email+'">'+BTP.email+'</a>.';
      btn.disabled=false;btn.textContent=termin?'Odeslat přihlášku':'Odeslat nezávaznou poptávku';
    }
  });
});

/* ===== odstoupení od smlouvy (§ 1830a OZ): tlačítko v patičce vede sem, odeslání se potvrzuje druhým tlačítkem ===== */
document.querySelectorAll('[data-odstoupeni]').forEach(box=>{
  box.innerHTML=`<form class="form" novalidate>
    <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="full">Jméno a příjmení<input name="jmeno" autocomplete="name" required maxlength="80"></label>
    <label class="full">E-mail<input name="mail" type="email" autocomplete="email" required maxlength="120"></label>
    <label class="full">Od čeho odstupuješ<input name="smlouva" required maxlength="200" placeholder="Např. program BTP Development, objednáno 3. 1. 2027"></label>
    <label class="full">Číslo faktury <span class="opt">(nepovinné)</span><input name="faktura" maxlength="40"></label>
    <label class="full">Kdy jsi objednal(a) / převzal(a) potvrzení <span class="opt">(nepovinné)</span><input name="kdy" maxlength="60" placeholder="Např. 3. 1. 2027"></label>
    <p class="full small">Odesláním odstupuješ od uvedené smlouvy. Datum a čas odeslání zaznamenáme a přijetí ti potvrdíme e-mailem. <span>Více v</span> <a href="ochrana-udaju.html">Zásadách ochrany osobních údajů</a>.</p>
    <div class="full err" role="alert"></div>
    <div class="full"><button class="btn p" type="submit">Potvrdit odstoupení od smlouvy</button></div>
  </form>`;
  const f=box.querySelector('form'),err=f.querySelector('.err'),btn=f.querySelector('[type=submit]'),v=n=>f.elements[n].value.trim();
  f.addEventListener('input',()=>err.textContent='');
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(btn.disabled)return;
    const bad=!v('jmeno')?['jmeno','Vyplň jméno.']:!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('mail'))?['mail','Zkontroluj e-mail.']:!v('smlouva')?['smlouva','Napiš, od čeho odstupuješ.']:null;
    if(bad){err.textContent=bad[1];f.elements[bad[0]].focus();return}
    const kdy=new Date().toLocaleString('cs-CZ');
    btn.disabled=true;btn.textContent='Odesílám…';
    try{
      const r=await fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3_KEY,botcheck:f.elements.botcheck.checked,subject:`ODSTOUPENÍ OD SMLOUVY: ${v('jmeno')}`,from_name:'Web BTP',email:v('mail'),replyto:v('mail'),zprava:`Odstoupení od smlouvy\nJméno: ${v('jmeno')}\nE-mail: ${v('mail')}\nSmlouva: ${v('smlouva')}\nČíslo faktury: ${v('faktura')||'–'}\nObjednáno: ${v('kdy')||'–'}\nOdesláno: ${kdy}\n\nPOTVRĎ ZÁKAZNÍKOVI PŘIJETÍ E-MAILEM BEZ ZBYTEČNÉHO ODKLADU.`})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.success)throw 0;
      box.innerHTML=`<div class="thanks" tabindex="-1"><h3>Odstoupení od smlouvy jsme přijali.</h3><p>Odesláno: <b>${esc(kdy)}</b></p><p>Smlouva: <b>${esc(v('smlouva'))}</b></p><p>Potvrzení ti pošleme na <b>${esc(v('mail'))}</b>. Tuto stránku si můžeš uložit nebo vyfotit.</p></div>`;
      box.firstElementChild.focus();
    }catch{
      err.innerHTML='Odeslání se nepovedlo. Zkus to prosím znovu, nebo nám odstoupení napiš na <a href="mailto:'+BTP.email+'">'+BTP.email+'</a>.';
      btn.disabled=false;btn.textContent='Potvrdit odstoupení od smlouvy';
    }
  });
});

/* ===== odběr novinek (Web3Forms: přijde e-mailem jako poptávka) ===== */
document.querySelectorAll('[data-news]').forEach(box=>{
  box.innerHTML=`<form class="news" novalidate>
    <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <fieldset class="full"><legend>Jsem</legend><div class="seg">${['Brankář','Rodič','Trenér nebo klub'].map((t,i)=>`<label><input type="radio" name="kdo" value="${t}"${i===0?' checked':''}>${t}</label>`).join('')}</div></fieldset>
    <label class="full">E-mail<input name="mail" type="email" autocomplete="email" required maxlength="120"></label>
    <p class="full small">Odesláním souhlasíš se zasíláním novinek od BTP. Odhlásit se můžeš kdykoli odpovědí na kterýkoli e-mail. <span>Více v</span> <a href="ochrana-udaju.html">Zásadách ochrany osobních údajů</a>.</p>
    <div class="full err" role="alert"></div>
    <div class="full"><button class="btn p" type="submit">Chci novinky</button></div>
  </form>`;
  const f=box.querySelector('form'),err=f.querySelector('.err'),btn=f.querySelector('[type=submit]');
  f.addEventListener('input',()=>err.textContent='');
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(btn.disabled)return;
    const mail=f.elements.mail.value.trim(),kdo=f.elements.kdo.value;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){err.textContent='Zkontroluj e-mail.';f.elements.mail.focus();return}
    btn.disabled=true;btn.textContent='Odesílám…';
    try{
      const r=await fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3_KEY,botcheck:f.elements.botcheck.checked,subject:`Nový odběr novinek (${kdo})`,from_name:'Web BTP',email:mail,replyto:mail,zprava:`Odběr novinek\nKdo: ${kdo}\nE-mail: ${mail}\nOdkud přišel: ${SRC}`})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.success)throw 0;
      track('sign_up','CompleteRegistration');
      box.innerHTML=`<div class="thanks" tabindex="-1"><h3>Díky, máš to.</h3><p>Novinky pošleme na <b>${esc(mail)}</b>.</p></div>`;
      box.firstElementChild.focus();
    }catch{
      err.innerHTML='Odeslání se nepovedlo. Zkus to prosím znovu, nebo nám napiš na <a href="mailto:'+BTP.email+'">'+BTP.email+'</a>.';
      btn.disabled=false;btn.textContent='Chci novinky';
    }
  });
});

/* ===== měření (Google Analytics, Meta Pixel): načte se jen s vyplněným ID a se souhlasem ===== */
if(BTP.gaId||BTP.metaPixelId){
  const load=()=>{
    if(BTP.gaId){const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+BTP.gaId;document.head.append(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',BTP.gaId)}
    if(BTP.metaPixelId){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',BTP.metaPixelId);fbq('track','PageView')}
  };
  document.querySelectorAll('[data-cookies]').forEach(b=>b.addEventListener('click',()=>{try{localStorage.removeItem('cookies')}catch{}location.reload()}));
  let c=null;try{c=localStorage.getItem('cookies')}catch{}
  if(c==='ano')load();
  else if(c!=='ne'){
    document.body.insertAdjacentHTML('beforeend','<div class="consent" role="dialog" aria-label="Souhlas s cookies"><p>S tvým souhlasem použijeme cookies k měření návštěvnosti a vyhodnocení reklamy. Bez souhlasu se nic z toho nenačte. Volbu můžeš kdykoli změnit v patičce (Nastavení cookies). <a href="ochrana-udaju.html#cookies">Více</a></p><div class="btns"><button class="btn p" type="button" data-c="ano">Souhlasím</button><button class="btn" type="button" data-c="ne">Jen nezbytné</button></div></div>');
    const cb=document.body.lastElementChild;
    cb.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;try{localStorage.setItem('cookies',b.dataset.c)}catch{}cb.remove();if(b.dataset.c==='ano')load()});
  }
}

/* staré odkazy na #kempy a #objednavka */
if(PAGE==='home'&&/^#(kempy|objednavka|balicky)$/.test(location.hash))location.replace({'#kempy':'kempy.html','#objednavka':'kontakt.html','#balicky':'programy.html'}[location.hash]);

/* ===== nejbližší akce: přes celou obrazovku na úvodní stránce, jednou za návštěvu, bere se z BTP.kempy ===== */
{
  const dt=s=>{const[d,m,y]=s.split('.').map(x=>parseInt(x,10));return new Date(y,m-1,d)},dnes=new Date();dnes.setHours(0,0,0,0);
  const k=BTP.kempy.filter(k=>k.stav!=='obsazeno'&&dt(k.datum)>=dnes).sort((a,b)=>dt(a.datum)-dt(b.datum))[0];
  document.querySelectorAll('[data-kemp-pruh]').forEach(el=>{if(k)el.innerHTML=`<a class="pruh" href="kempy.html#kemp-${BTP.kempy.indexOf(k)}"><span class="eyebrow">Nejbližší kemp</span><b>${esc(k.datum)} · ${esc(k.misto)}</b><span>${vek(k)}${kc(k.cena)}${mista(k)}</span><span class="more">Detail a přihláška →</span></a>`});
  let byl=null;try{byl=sessionStorage.getItem('akce')}catch{}
  if(k&&!byl&&PAGE==='home'&&!document.querySelector('.consent'))setTimeout(()=>{
    const [d,m,y]=k.datum.split('.').map(x=>x.trim());
    document.body.insertAdjacentHTML('beforeend',`<div class="akce" role="dialog" aria-modal="true" aria-label="Nejbližší akce"><div class="akce-in">
      <button type="button" class="x" aria-label="Zavřít">×</button>
      <span class="eyebrow">Nejbližší akce</span>
      <p class="akce-typ">Brankářský kemp</p>
      <p class="akce-d">${esc(d)}. ${esc(m)}. <small>${esc(y)}</small></p>
      <p class="akce-m">${esc(k.misto)}</p>
      <p class="akce-info">${esc(k.typ)} kemp · ${vek(k)}<b>${kc(k.cena)}</b>${mista(k)}</p>
      <a class="btn p" href="kempy.html#kemp-${BTP.kempy.indexOf(k)}">Detail a přihláška</a>
    </div></div>`);
    const el=document.body.lastElementChild,zavri=()=>{el.remove();document.removeEventListener('keydown',esc_)},esc_=e=>{if(e.key==='Escape')zavri()};
    el.querySelector('.x').addEventListener('click',zavri);
    el.addEventListener('click',e=>{if(e.target===el)zavri()});
    document.addEventListener('keydown',esc_);
    el.querySelector('.x').focus();
    try{sessionStorage.setItem('akce','1')}catch{}
  },600);
}

/* ===== angličtina: ?lang=en nebo tlačítko EN v menu. Text, který tu chybí, zůstane česky. ===== */
// shortcut: překlad se páruje podle přesného českého textu; když změníš český text, uprav i klíč tady
const EN={
'Stránka nenalezena | Between The Pipes':'Page not found | Between The Pipes','Zásady ochrany osobních údajů | Between The Pipes':'Privacy policy | Between The Pipes','Odstoupení od smlouvy | Between The Pipes':'Withdrawal from contract | Between The Pipes','Obchodní podmínky | Between The Pipes':'Terms and conditions | Between The Pipes','Služby a ceny | Between The Pipes':'Services & prices | Between The Pipes','Zrušit termín | Between The Pipes':'Cancel a booking | Between The Pipes',
'Between The Pipes | Příprava hokejových brankářů v Plzni':'Between The Pipes | Ice hockey goaltender training in Pilsen',
'Individuální příprava hokejových brankářů v Plzni: trénink na ledě, silově kondiční příprava, výživa, videoanalýza a brankářské kempy v jednom týmu. Pro mládež, juniory i dospělé.':'Individual training for ice hockey goaltenders in Pilsen: on-ice training, strength and conditioning, nutrition, video analysis and goalie camps from one team. For youth, juniors and adults.',
'Pro mládežnické, juniorské i dospělé brankáře. Trénujeme v Plzni.':'For youth, junior and adult goaltenders. We train in Pilsen.',
'Kde trénujeme':'Where we train','Nejbližší akce':'Upcoming event','Harmonogram':'Schedule','Přihláška na kemp':'Camp registration','Zápis náhradníka':'Waiting list sign-up','Co si vzít s sebou najdeš':'You will find what to bring','níže na stránce':'further down the page','Zavřít':'Close','Detail a přihláška':'Details and sign-up','Provozovatelé:':'Operated by:','Oba jsme podnikatelé zapsaní v živnostenském rejstříku. Službu poskytuje a fakturuje ten z nás, který je uvedený v potvrzení objednávky nebo na faktuře. Nejsme plátci DPH.':'Both of us are entrepreneurs registered in the Czech Trade Register. The service is provided and invoiced by whichever of us is named in the order confirmation or on the invoice. We are not VAT payers.','Chyba 404':'Error 404','Tahle stránka neexistuje':'This page does not exist','Možná je v adrese překlep nebo stránka už není. Zkus začít tady:':'There may be a typo in the address, or the page is gone. Try starting here:','Úvodní stránka':'Home page','Nejbližší kemp':'Next camp','Detail a přihláška →':'Details and sign-up →','Dál na webu':'More on the site','Kempy, programy a info pro rodiče':'Camps, programs and info for parents','Dlouhodobá spolupráce s celým týmem. Spouštíme v dubnu 2027.':'Long-term work with the whole team. Launching in April 2027.','Informace pro rodiče →':'Information for parents →','Pro mládežnické, juniorské i dospělé brankáře. Led v Plzni, kondice ve Strakonicích.':'For youth, junior and adult goalies. Ice in Pilsen, conditioning in Strakonice.','Jeden plán.':'One plan.','Jeden brankář. Jeden tým.':'One goalie. One team.','Brankářský kemp':'Goalie camp','Program kempu':'Camp schedule','Sraz':'Meet-up','Led':'Ice','Protažení':'Stretching','Konec kempu':'End of camp','Plzeň a Strakonice':'Pilsen and Strakonice','Plzeň':'Pilsen','Plzeň nebo Strakonice':'Pilsen or Strakonice',
'Jsi z jiného města?':'From another town?',', odkud jsi, a domluvíme, co dává smysl.':' where you are from and we will work out what makes sense.',
'Trénink na ledě v Plzni, kondiční příprava ve Strakonicích.':'On-ice training in Pilsen, conditioning in Strakonice.',
'Novinky':'News','Buď u toho jako první':'Be the first to know',
'Nech nám e-mail. Dáme ti vědět o nových termínech kempů a o spuštění aplikace BTP a občas pošleme brankářský tip.':'Leave us your e-mail. We will tell you about new camp dates and the BTP app launch, and send the occasional goalie tip.',
'Tipy a novinky najdeš i na':'You will also find tips and news on','Instagramu @btp.goaltenderservices':'Instagram @btp.goaltenderservices',
'Jsem':'I am','Rodič':'Parent','Trenér nebo klub':'Coach or club','Chci novinky':'Sign me up','Díky, máš to.':'Thanks, you are on the list.','Novinky pošleme na':'We will send news to',
'Beru na vědomí, že BTP zpracuje údaje k přihlášce a platbám (':'I acknowledge that BTP processes my data for the registration and payments (','zásady':'policy','Potvrď prosím informaci o zpracování údajů.':'Please confirm the data processing information.','Odesláním souhlasíš se zasíláním novinek od BTP. Odhlásit se můžeš kdykoli odpovědí na kterýkoli e-mail.':'By signing up you agree to receive news from BTP. You can unsubscribe at any time by replying to any e-mail.',
'Kde trénujete?':'Where do you train?','Trénink na ledě je v Plzni, silově kondiční příprava ve Strakonicích. Jsi z jiného města? Napiš nám a domluvíme, co dává smysl.':'On-ice training is in Pilsen, strength and conditioning in Strakonice. From another town? Write to us and we will work out what makes sense.',
'Kde trénujeme:':'Where we train:','led v Plzni, kondice ve Strakonicích.':'ice in Pilsen, conditioning in Strakonice.',
'Souhlas s cookies':'Cookie consent','S tvým souhlasem použijeme cookies k měření návštěvnosti a vyhodnocení reklamy. Bez souhlasu se nic z toho nenačte. Volbu můžeš kdykoli změnit v patičce (Nastavení cookies).':'With your consent we use cookies to measure traffic and evaluate ads. Without consent none of this loads. You can change your choice any time in the footer (Cookie settings).','Více':'More','Souhlasím':'I agree','Jen nezbytné':'Necessary only',
'Jak to funguje':'How it works','Programy':'Programs','Náš tým':'Our team','Kempy':'Camps','Pro rodiče':'For parents','Kontakt':'Contact',
'Začít spolupráci':'Get started','Hlavní menu':'Main menu','Otevřít menu':'Open menu','Zavřít menu':'Close menu','Přihlásit do aplikace':'Log in to the app',
'Logo Between The Pipes':'Between The Pipes logo','Domluvit nezávaznou konzultaci':'Book a free consultation',
'Komplexní příprava hokejových brankářů. Trénink na ledě, kondice, výživa, videoanalýza a kempy v jednom týmu.':'Complete training for ice hockey goaltenders. On-ice training, conditioning, nutrition, video analysis and camps from one team.',
// index
'Příprava hokejových brankářů':'Ice hockey goaltender training',
'Jeden brankář. Jeden tým. Jeden plán.':'One goalie. One team. One plan.',
'Komplexní individuální příprava hokejových brankářů. Propojujeme trénink na ledě, silově kondiční přípravu, regeneraci, výživu a videoanalýzu do jednoho systému, který tě posouvá dál.':'Complete individual training for ice hockey goaltenders. We connect on-ice training, strength and conditioning, recovery, nutrition and video analysis into one system that moves you forward.',
'Co nabízíme':'What we offer','Pro mládežnické, juniorské i dospělé brankáře.':'For youth, junior and adult goaltenders.',
'Nabízíme už teď':'Available now','Služby, které si můžeš objednat hned':'Services you can book right now',
'Každou oblast můžeš využít samostatně. Programy s celým týmem spouštíme v dubnu 2027.':'You can book each area on its own. Programs with the whole team launch in April 2027.',
'Trénink na ledě':'On-ice training','Technika zákroků, pohyb v brankovišti, čtení hry a řešení herních situací.':'Save technique, crease movement, reading the game and handling game situations.',
'Poptat →':'Enquire →','Služby':'Services','Kde:':'Where:','Objednat':'Order','Cena po domluvě':'Price on request','Více a ceny →':'Details & prices →','/ trénink':'/ session','/ online konzultace':'/ online consultation','/ jídelníček':'/ meal plan','/ zápas':'/ game','/ hodina':'/ hour','/ 30 minut':'/ 30 minutes','Ice Arena Košutka, Plzeň':'Ice Arena Košutka, Plzeň','Plzeň nebo Strakonice, po domluvě':'Plzeň or Strakonice, by arrangement','Kompletní videorozbor zápasu: statistiky, analýza střel a jejich umístění.':'Full video breakdown of a game: stats, shot analysis and shot placement.','Trénink ve virtuální realitě.':'Training in virtual reality.','Služby a ceny':'Services & prices','Co si můžeš objednat':'What you can book','Každou službu můžeš využít samostatně. Klikni na Objednat a ozveme se ti s termínem.':'Each service can be booked on its own. Click Order and we will get back to you with a date.','Ceny jsou za jednu jednotku uvedenou u ceny. Brankářské kempy najdeš na':'Prices are per the unit shown. Goalie camps are on the','stránce Kempy':'Camps page','Dále nabízíme VR trénink a poradenství.':'We also offer VR training and consulting.','Všechny služby a ceny':'All services and prices','Trénink na ledě · Silově kondiční příprava · Kompenzační cvičení a regenerace · Sportovní výživa · Videoanalýza · VR trénink · Poradenství':'On-ice training · Strength and conditioning · Corrective exercise and recovery · Sports nutrition · Video analysis · VR training · Consulting','Silově kondiční příprava':'Strength and conditioning',
'Síla, výbušnost, rychlost a pohybové schopnosti specifické pro brankáře.':'Strength, explosiveness, speed and goalie-specific movement skills.',
'Kompenzační cvičení a regenerace':'Corrective exercise and recovery','Péče o kyčle, třísla a záda a regenerace po zátěži.':'Care for hips, groin and back, and recovery after training load.',
'Sportovní výživa':'Sports nutrition','Individuální doporučení pro tréninkové a zápasové dny i regeneraci.':'Individual advice for training days, game days and recovery.',
'Videoanalýza':'Video analysis','Rozbor záznamů ze zápasů a tréninků s trenérem brankářů.':'Game and practice footage reviewed with a goalie coach.',
'Brankářské kempy':'Goalie camps','Pokud použijete chat, uloží se i klíč vaší konverzace.':'If you use the chat, the key to your conversation is stored too.','Chat na webu':'Website chat','Web si z ní také načítá termíny kempů a ukládá do ní poptávky, přihlášky z formulářů a zprávy z chatu, přičemž se zpracují i technické údaje, např. IP adresa.':'The website also loads camp dates from it and stores form enquiries, camp registrations and chat messages in it, which also involves processing technical data such as your IP address.','Intenzivní dny na ledě i mimo něj s individuální zpětnou vazbou.':'Intensive days on and off the ice with individual feedback.',
'Termíny kempů →':'Camp dates →','Dále nabízíme VR trénink a poradenství.':'We also offer VR training and consulting.',
'Napiš nám':'Write to us',', co tě zajímá.':' about what you are interested in.',
'Proč BTP':'Why BTP','Brankářský výkon není jen o tom, co děláš na ledě.':'Goaltending performance is not only about what you do on the ice.',
'Technika, fyzická připravenost, výživa, regenerace i rozhodování v zápase. Každá z těchto oblastí má v rozvoji brankáře své místo.':'Technique, physical readiness, nutrition, recovery and decision-making in games. Each of these areas has its place in a goalie\'s development.',
'Často je ale řeší různí lidé, kteří o sobě navzájem nevědí. Kondiční trénink pak nesedí na zápasový program, jídlo neodpovídá zátěži a na regeneraci nezbývá čas.':'But they are often handled by different people who do not know about each other. Conditioning then does not fit the game schedule, food does not match the training load and there is no time left for recovery.',
'BTP tyto oblasti propojuje do jednoho plánu. Klubovou přípravu nenahrazujeme, doplňujeme ji o to, na co v klubu často nezbývá prostor.':'BTP connects these areas into one plan. We do not replace club training; we add what clubs often have no room for.',
'Ty se soustřeď na chytání. My se postaráme o tvou přípravu.':'You focus on stopping pucks. We take care of your preparation.',
'Jak spolupráce funguje':'How working with us works','Od první konzultace k plánu, který se vyvíjí s tebou':'From the first consultation to a plan that grows with you',
'Úvodní konzultace':'Initial consultation','Poznáme se a probereme, co od přípravy čekáš.':'We get to know each other and talk about what you expect from training.',
'Zhodnocení stavu':'Assessment','Podíváme se, kde jsi teď na ledě i mimo něj.':'We look at where you are now, on and off the ice.',
'Cíle a plán':'Goals and plan','Stanovíme cíle a připravíme plán přípravy podle zvoleného programu.':'We set goals and prepare a training plan based on your chosen program.',
'Práce s týmem':'Working with the team','Specialisté pracují podle jednoho společného plánu.':'The specialists work from one shared plan.',
'Vyhodnocení a úpravy':'Review and adjustments','Průběžně sledujeme posun a plán upravujeme.':'We track your progress and adjust the plan as we go.',
'Konkrétní rozsah spolupráce závisí na zvoleném programu nebo službách.':'The exact scope depends on the program or services you choose.',
'Dlouhodobá spolupráce s celým týmem':'Long-term work with the whole team','Tři programy podle toho, jak velkou podporu chceš.':'Three programs, depending on how much support you want.',
'Detail programů':'Program details','Detail programů →':'Program details →','Kdy a jak lze od smlouvy odstoupit, najdeš v':'When and how you can withdraw from a contract is explained in the','obchodních podmínkách':'terms and conditions','. Od kempů a tréninků s pevně daným termínem nelze odstoupit ve 14denní lhůtě, platí pro ně pravidla zrušení.':'. Camps and sessions with a fixed date cannot be withdrawn from within 14 days; the cancellation rules apply to them.','Za každým brankářem stojí celý tým':'Behind every goalie stands a whole team',
'BTP založili Josef Ešler a Filip Krasanovský, trenéři brankářů. Kolem sebe postavili tým specialistů na kondici a výživu.':'BTP was founded by goalie coaches Josef Ešler and Filip Krasanovský. They built a team of conditioning and nutrition advisors around them.',
'Poznat tým':'Meet the team','Odborné vedení, které dává smysl i rodičům':'Expert guidance that makes sense to parents too',
'Zátěž přiměřená věku, spolupráce s klubem a pravidelná komunikace s rodiči.':'Age-appropriate training load, cooperation with the club and regular communication with parents.',
'Informace pro rodiče':'Information for parents','Co říkají brankáři a rodiče':'What goalies and parents say',
'Aplikace BTP':'BTP app','Celá tvoje příprava na jednom místě':'All your training in one place',
'Aplikace je zázemím spolupráce, ne samostatný produkt. Propojuje tě s týmem a drží plán, monitoring i komunikaci pohromadě.':'The app supports our work together; it is not a separate product. It connects you with the team and keeps your plan, monitoring and communication in one place.',
'Spouštíme v dubnu 2027':'Launching in April 2027','Tréninkový plán od specialistů':'Training plan from the specialists','Plánovaná funkce':'Planned feature',
'Ranní wellness: spánek, únava, nálada':'Morning wellness: sleep, fatigue, mood','Readiness jako podklad pro trenéry':'Readiness as input for the coaches',
'Plánovaná funkce. Pomůže trenérům rozhodnout o zátěži. Není to lékařská diagnóza.':'Planned feature. It will help coaches decide on training load. It is not a medical diagnosis.',
'Komunikace s týmem a přístup pro rodiče':'Team communication and parent access','Udělej první krok':'Take the first step',
'Na nezávazné konzultaci zjistíme, co potřebuješ, a doporučíme další postup.':'In a free consultation we find out what you need and recommend the next steps.',
'Between The Pipes | Komplexní příprava hokejových brankářů':'Between The Pipes | Complete ice hockey goaltender training',
'Individuální příprava hokejových brankářů: trénink na ledě, silově kondiční příprava, výživa, videoanalýza a brankářské kempy v jednom týmu. Pro mládež, juniory i dospělé.':'Individual training for ice hockey goaltenders: on-ice training, strength and conditioning, nutrition, video analysis and goalie camps from one team. For youth, juniors and adults.',
// programy
'Vybuduj pevné základy.':'Build a solid foundation.','Posuň svou přípravu dál.':'Take your training further.','Maximalizuj svou přípravu.':'Get the most out of your training.',
'Pro brankáře, kteří chtějí začít s koordinovanou přípravou a vyzkoušet si spolupráci s týmem.':'For goalies who want to start coordinated training and try working with the team.',
'Pro brankáře, kteří chtějí pravidelnou a dlouhodobou spolupráci se specialisty.':'For goalies who want regular, long-term work with the specialists.',
'Pro ambiciózní brankáře, kteří chtějí co nejširší podporu celého týmu.':'For ambitious goalies who want the widest possible support from the whole team.',
'Pro brankáře, kteří chtějí přes léto začít s koordinovanou přípravou.':'For goalies who want to start coordinated training over the summer.',
'Pro brankáře, kteří chtějí přes léto pravidelně pracovat se specialisty.':'For goalies who want to work regularly with the specialists over the summer.',
'Pro ambiciózní brankáře, kteří chtějí přes léto co nejširší podporu týmu.':'For ambitious goalies who want the widest possible team support over the summer.',
'Délka:':'Length:','1 měsíc, bez závazku':'1 month, no commitment','minimálně 3 měsíce':'at least 3 months','Minimální cena spolupráce:':'Minimum total cost:',
'Úvodní konzultace a zhodnocení aktuálního stavu':'Initial consultation and assessment of your current level','Individuální plán přípravy':'Individual training plan',
'Aplikace BTP: plán, monitoring a komunikace s týmem':'BTP app: plan, monitoring and team communication','Mám předběžný zájem':'I\'m interested','Doporučujeme':'Recommended',
'Vyber si, jak velkou podporu chceš':'Choose how much support you want',
'Dlouhodobé programy spolupráce s celým týmem BTP. Platíš měsíčně, bez nutnosti platit celou spolupráci najednou.':'Long-term programs with the whole BTP team. You pay monthly, with no need to pay for the whole program at once.',
'Do dubna: služby samostatně':'Until April: individual services',
'Trénink na ledě, silově kondiční příprava, kompenzační cvičení, výživa, videoanalýza, kempy, VR trénink nebo poradenství. Napiš nám, co tě zajímá.':'On-ice training, strength and conditioning, corrective exercise, nutrition, video analysis, camps, VR training or consulting. Tell us what you are interested in.',
'Poptat službu':'Enquire about a service','Termíny kempů':'Camp dates',
'Přesný rozsah a frekvenci služeb v jednotlivých programech zveřejníme před spuštěním. Na úvodní konzultaci ti rádi vysvětlíme, co který program obsahuje.':'We will publish the exact scope and frequency of services in each program before launch. In the initial consultation we are happy to explain what each program includes.',
'Zahrnuto v ceně':'Included in the price','Služby uvedené u programu.':'The services listed for the program.','Doplňkové služby':'Additional services',
'Trénink na ledě, videoanalýza, kempy a VR trénink lze objednat i samostatně.':'On-ice training, video analysis, camps and VR training can also be booked on their own.',
'Řešíme individuálně':'Handled individually','Specifické potřeby, návrat po zranění nebo spolupráce s klubem.':'Specific needs, return from injury or cooperation with a club.',
'Individuální program':'Individual program','Máš specifické potřeby? Sestavíme program přesně pro tebe.':'Have specific needs? We will build a program just for you.',
'Domluvit individuální program':'Arrange an individual program','Programy spolupráce | Between The Pipes':'Programs | Between The Pipes',
'Programy dlouhodobé přípravy hokejových brankářů BTP Basic, Development a Elite. Ceny, délka spolupráce a co je zahrnuto.':'Long-term ice hockey goaltender programs BTP Basic, Development and Elite. Prices, length and what is included.',
// tým
'Spoluzakladatel · trenér brankářů · videoanalýza':'Co-founder · goalie coach · video analysis','Silově kondiční trenér':'Strength and conditioning coach',


'Co balíček obsahuje':'What the package includes','Základ':'Basics','Strava':'Nutrition','Off-ice trénink':'Off-ice training','Přístup na Herohero zdarma':'Free Herohero access','Všeobecná brožura':'General booklet','Úvodní konzultace':'Initial consultation','Online konzultace 1× měsíčně':'Online consultation once a month','Recepty':'Recipes','Kalorické tabulky':'Calorie tables','Doporučené off-ice cviky a zásady, jak často trénovat':'Recommended off-ice exercises and how often to train','Doporučení k protažení a regeneraci po tréninku':'Advice on stretching and recovery after training','Individuální doporučení stravy pro tréninkové a zápasové dny':'Individual nutrition advice for training and game days','Struktura tréninku a týdenní plán':'Training structure and weekly plan','Konzultace 1× měsíčně':'Consultation once a month','Plán na měsíc':'Monthly plan','Online podpora a průběžné konzultace':'Online support and ongoing consultations','Týdenní plán':'Weekly plan','Online konzultace':'Online consultation','Měsíční plán zaměřený na konkrétní problém':'Monthly plan targeting a specific problem','Online diagnostika':'Online assessment','Průběžná konzultace':'Ongoing consultation',
'Rozbor 1 zápasu měsíčně':'Breakdown of 1 game a month','Rozbor 2 zápasů měsíčně':'Breakdown of 2 games a month','Rozbor 4 zápasů měsíčně':'Breakdown of 4 games a month','Doporučení, na čem pracovat':'Advice on what to work on',
'Doporučené cviky na trénink očí a reakce':'Recommended eye and reaction training exercises','Osobní test reakce a očí a doporučení, na čem pracovat':'In-person reaction and eye test with advice on what to work on','Osobní test reakce a očí a měsíční plán postavený na jeho výsledcích':'In-person reaction and eye test and a monthly plan built on the results',
'Napsat referenci':'Write a review','Tvoje zkušenost s BTP':'Your experience with BTP','Podpis na webu':'Signature shown on the website','E-mail (nezveřejníme)':'E-mail (not published)','Souhlasím se zveřejněním textu a podpisu na webu BTP. Za brankáře do 18 let píše rodič.':'I agree to publishing the text and signature on the BTP website. For goalies under 18, a parent writes it.','Referenci zveřejníme po schválení. Smazání si můžeš kdykoli vyžádat.':'We publish reviews after approval. You can ask us to delete it at any time.','Odeslat referenci':'Send review','Děkujeme! Referenci jsme dostali a po schválení ji zveřejníme.':'Thank you! We received your review and will publish it after approval.','Napiš prosím aspoň jednu větu.':'Please write at least one sentence.','Vyplň prosím podpis.':'Please fill in the signature.','Potvrď prosím souhlas se zveřejněním.':'Please confirm consent to publishing.','Objednat termín →':'Book a session →','Vybrat termín':'Pick a time','Objednat termín':'Book a session','Předchozí měsíc':'Previous month','Další měsíc':'Next month','Dny se zlatou tečkou mají volné termíny. Vyber den.':'Days with a gold dot have free times. Pick a day.','Jméno a příjmení brankáře':'Goalie\'s full name','Telefon':'Phone','Poznámka (nepovinné)':'Note (optional)','Rezervovat termín':'Book this time','Jiný termín':'Other time','Termín je rezervovaný':'Your time is booked','Hotovo':'Done','Zrušit termín':'Cancel a booking','E-mail z objednávky':'E-mail used for booking','Telefon z objednávky':'Phone used for booking','Najít moje termíny':'Find my bookings','Objednané termíny':'Booked sessions','Opravdu zrušit tento termín?':'Really cancel this booking?','Žádný budoucí objednaný termín jsme nenašli. Zkontroluj e-mail a telefon.':'No upcoming booking found. Check your e-mail and phone.','Méně než 48 hodin předem. Napiš nám nebo zavolej.':'Less than 48 hours ahead. Please message or call us.','Termín tréninku lze zrušit zdarma nejpozději 48 hodin před jeho začátkem. Při pozdějším zrušení účtujeme 50 % ceny tréninku.':'Training sessions can be cancelled free of charge no later than 48 hours before they start. Later cancellations are charged at 50% of the session price.','Později nám ho prosím zrušte e-mailem, zprávou nebo telefonem. I pro něj platí pravidla pro trénink výše.':'After that, please cancel it by e-mail, message or phone. The training rules above apply to it as well.','Termín je zrušený. Děkujeme, že ses ozval včas.':'Your booking is cancelled. Thanks for letting us know in time.','Zavřít':'Close','Přeskočit na obsah':'Skip to content','Členové týmu':'Team members','Telefonní číslo':'Phone number','Výživový poradce':'Nutrition advisor','Výživě se věnuje několik let a z původního nadšení se mu stala profese. Sám hraje fotbal, běhá a věnuje se silovému tréninku, proto má ke sportovní výživě blízko. Propojuje osobní zkušenosti s poznatky z vědeckých studií a odborné literatury a přednáší o racionální a sportovní výživě.':'He has worked in nutrition for several years and turned his passion into a profession. He plays football, runs and does strength training himself, so sports nutrition is close to him. He combines personal experience with findings from scientific studies and professional literature, and gives talks on sensible and sports nutrition.','Profesní kvalifikace Výživový poradce – Fitness Institut':'Professional qualification Nutrition Advisor – Fitness Institut','Autorizovaná osoba pro profesní kvalifikaci Výživový poradce – Ministerstvo zdravotnictví':'Authorised person for the Nutrition Advisor professional qualification – Ministry of Health','Osobní trenér ve fitness – Trenérská škola Vajner':'Personal fitness trainer – Trenérská škola Vajner',
'Specialisté, kteří o sobě vědí':'Specialists who work together',
'BTP založili Josef Ešler a Filip Krasanovský, trenéři brankářů. Chtěli, aby brankář měl všechno na jednom místě, a tak kolem sebe postavili tým specialistů. Každý má svoji oblast a všichni pracují podle jednoho plánu.':'BTP was founded by goalie coaches Josef Ešler and Filip Krasanovský. They wanted goalies to have everything in one place, so they built a team of specialists around them. Each has their own area and everyone works from one plan.',
'Vede tréninky na ledě a rozebírá s brankáři video ze zápasů i tréninků.':'Runs on-ice sessions and reviews game and practice video with goalies.',
'Brankáře trénuje třetím rokem, od kategorie U9 po U20. Zaměřuje se na techniku bruslení a klade důraz na detail. Práce s brankáři ho baví.':'In his third year of coaching goalies, from U9 to U20. He focuses on skating technique and pays close attention to detail. He enjoys working with goalies.',
'Zkušenosti':'Experience','Bývalý brankář, odchovanec HC Plzeň. Chytal v Česku, na Slovensku, v Polsku, v USA a za čínské kluby v ruských soutěžích.':'Former goalie, developed by HC Plzeň. He has played in Czechia, Slovakia, Poland, the USA and for Chinese clubs in Russian leagues.','HC Plzeň – mládež, mistr ČR U20':'HC Plzeň – youth, Czech U20 champion','WSHL (USA) – mistr ligy':'WSHL (USA) – league champion','Slovensko, Polsko, MHL a VHL':'Slovakia, Poland, MHL and VHL','HC 19 Humenné – vítěz slovenské 1. ligy':'HC 19 Humenné – Slovak 2nd-tier champion','Litvínov – mládež do U17 a U20':'Litvínov – youth up to U17 and U20','Graz 99ers – U20 a ICEHL':'Graz 99ers – U20 and ICEHL',
'Trenér brankářů U9–U20':'Goalie coach U9–U20','Vzdělání a certifikace':'Education and certifications','Hokejové působení v českých i zahraničních klubech. Zkušenosti z USA, Ruska, Polska, Slovenska a Česka. V současnosti se věnuje trenérství brankářů a videoanalýze.':'Played for Czech and foreign clubs, with experience from the USA, Russia, Poland, Slovakia and Czechia. He now focuses on goalie coaching and video analysis.','Pilsen Wolves – trenér brankářů U15, U16 a U18 (2026/27)':'Pilsen Wolves – goalie coach U15, U16 and U18 (2026/27)','HC Plzeň – mládež U16–U20, mistr ČR U20 (2016/17)':'HC Plzeň – youth U16–U20, Czech U20 champion (2016/17)','El Paso Rhinos – WSHL (USA), mistr ligy':'El Paso Rhinos – WSHL (USA), league champion','KRS Heilongjiang – MHL':'KRS Heilongjiang – MHL','Tsen Tou Jilin – VHL':'Tsen Tou Jilin – VHL','HK 32 Liptovský Mikuláš – slovenská extraliga':'HK 32 Liptovský Mikuláš – Slovak top league','HK Martin, HK Levice – 1. liga':'HK Martin, HK Levice – Slovak 2nd tier','HC 19 Humenné – vítěz slovenské 1. ligy (2022/23)':'HC 19 Humenné – Slovak 2nd-tier champion (2022/23)','Cracovia Kraków – polská extraliga (2023/24)':'Cracovia Kraków – Polish top league (2023/24)','SHKM Baník Hodonín – 2. liga (2025/26)':'SHKM Baník Hodonín – Czech 3rd tier (2025/26)','Trenérská licence C – brankářská':'Coaching licence C – goaltenders','Trenérská licence C – mládež':'Coaching licence C – youth','Střední škola – sportovní manager':'Secondary school – sports management',
'Trenérská licence B (hráčská)':'Coaching licence B (players)','Trenérská licence C (brankářská)':'Coaching licence C (goaltenders)','Střední škola – sportovní management':'High school – sports management',
'Zodpovídá za silově kondiční přípravu brankářů s důrazem na rozvoj sportovní výkonnosti a prevenci zranění.':'Responsible for goalies\' strength and conditioning, with a focus on athletic performance and injury prevention.',
'Silově kondičním trenérem je třetím rokem, pracuje s amatéry i profesionály. Deset let sám hrál hokej. Vzdělává se u zahraničních trenérů, kteří připravují hráče NHL.':'In his third year as a strength and conditioning coach, working with amateurs and professionals. He played hockey himself for ten years. He learns from international coaches who train NHL players.',
'FBC Strakonice – silově kondiční trenér':'FBC Strakonice – strength and conditioning coach','Individuální příprava amatérů i profesionálů':'Individual training for amateurs and professionals','10 let v ledním hokeji':'10 years in ice hockey',
'Připravuje výživová doporučení pro tréninkové a zápasové dny i pro regeneraci.':'Prepares nutrition advice for training days, game days and recovery.',
'Chceš s námi pracovat?':'Want to work with us?','Na úvodní konzultaci se poznáme a probereme tvoje cíle.':'In the initial consultation we get to know each other and talk about your goals.',
'Náš tým | Between The Pipes':'Our team | Between The Pipes',
'Tým specialistů Between The Pipes: trenéři brankářů, kondiční trenér a výživový poradce, kteří pracují podle jednoho plánu.':'The Between The Pipes team of specialists: goalie coaches, a conditioning coach and a nutrition advisor working from one plan.',
// kempy
'Víc než jen další den na ledě':'More than just another day on the ice',
'Kempy jen pro brankáře. Led, off-ice příprava a videoanalýza v jednom programu a k tomu individuální zpětná vazba od trenérů.':'Goalie-only camps. Ice, off-ice training and video analysis in one program, plus individual feedback from the coaches.',
'Jaké kempy děláme':'Our camps','1 DEN':'1 DAY','Jednodenní kemp':'One-day camp',
'Intenzivní den na ledě i mimo něj. Ideální na vyzkoušení nebo jako doplněk klubové přípravy.':'An intensive day on and off the ice. Ideal as a first try or alongside club training.',
'Led, off-ice rozcvička, videoanalýza a zpětná vazba.':'Ice, off-ice warm-up, video analysis and feedback.','2+ DNÍ':'2+ DAYS','Vícedenní kemp':'Multi-day camp',
'Několik dní práce jen s brankáři. Technika, pohyb, čtení hry a regenerace s plánem na každý den.':'Several days of goalie-only work. Technique, movement, reading the game and recovery, with a plan for each day.',
'Led každý den, off-ice příprava, kompenzační cvičení a individuální zpětná vazba.':'Ice every day, off-ice training, corrective exercise and individual feedback.',
'Termíny':'Dates','Nové termíny připravujeme':'New dates coming soon',
'Nech nám kontakt a ozveme se ti, jakmile termíny vypíšeme. Registrace zájmu je nezávazná.':'Leave us your contact and we will let you know as soon as dates are announced. Registering interest is non-binding.',
'Chci vědět o nových termínech':'Notify me about new dates','Jak může vypadat den na kempu':'What a camp day can look like',
'Ukázkový den vícedenního kempu. Program se může podle termínu lišit.':'A sample day of a multi-day camp. The program may vary by date.',
'Sraz a off-ice rozcvička':'Meet-up and off-ice warm-up','Mobilita, koordinace a aktivace před ledem.':'Mobility, coordination and activation before the ice.',
'Led: technika':'Ice: technique','Pohyb v brankovišti, postoj, zákroky.':'Crease movement, stance, saves.','Rozbor záznamu z ranního ledu.':'Review of footage from the morning ice.',
'Oběd a pauza':'Lunch and break','Jídlo podle doporučení výživového poradce.':'Food following the nutrition advisor\'s advice.',
'Off-ice trénink':'Off-ice training','Síla, rychlost a reakce, případně VR trénink.':'Strength, speed and reactions, or VR training.',
'Led: herní situace':'Ice: game situations','Čtení hry, střely a dorážky.':'Reading the game, shots and rebounds.',
'Kompenzační cvičení':'Corrective exercise','Protažení kyčlí, třísel a zad, regenerace.':'Stretching hips, groin and back, recovery.',
'Co si vzít s sebou':'What to bring','Kompletní brankářskou výstroj':'Full goalie gear','Oblečení a obuv na off-ice':'Clothes and shoes for off-ice',
'Láhev na pití':'Water bottle','Ručník a věci na převlečení':'Towel and a change of clothes','Kartičku pojišťovny':'Health insurance card','U dětí kontakt na rodiče':'For children, a parent\'s contact',
'Brankářské kempy | Between The Pipes':'Goalie camps | Between The Pipes',
'Jednodenní i vícedenní kempy pro hokejové brankáře: led, off-ice příprava, videoanalýza a individuální zpětná vazba.':'One-day and multi-day camps for ice hockey goaltenders: ice, off-ice training, video analysis and individual feedback.',
'Zapsat jako náhradník':'Join the waiting list','Přihlásit se':'Sign up','Termín kempu:':'Camp date:','Souhlasím se zveřejněním fotek a videí brankáře z kempu na Instagramu BTP. Souhlas je dobrovolný a lze ho kdykoli odvolat.':'I agree that photos and videos of the goalie from the camp may be published on the BTP Instagram. Consent is voluntary and can be withdrawn at any time.',
// rodiče
'Dopřejte svému dítěti kvalitní podmínky pro dlouhodobý hokejový rozvoj':'Give your child the right conditions for long-term hockey development',
'Víme, že o přípravě dítěte rozhodujete vy. Proto chceme, abyste přesně věděli, co s brankářem děláme a proč.':'We know you decide about your child\'s training. That is why we want you to know exactly what we do with your goalie and why.',
'Domluvit konzultaci pro mého brankáře':'Book a consultation for my goalie','Na čem nám záleží':'What matters to us','Koordinované vedení':'Coordinated coaching',
'Trenér brankářů, kondiční trenér a výživový poradce pracují podle jednoho plánu. Nic si neodporuje a dítě není přetížené.':'The goalie coach, conditioning coach and nutrition advisor work from one plan. Nothing contradicts and your child is not overloaded.',
'Zátěž podle věku':'Age-appropriate load','Přípravu přizpůsobujeme věku, vývoji a individuálním potřebám brankáře.':'We adapt training to the goalie\'s age, development and individual needs.',
'Spolupráce s klubem':'Cooperation with the club','Klubovou přípravu nenahrazujeme, doplňujeme ji. Plán přizpůsobíme klubovým tréninkům a zápasům.':'We do not replace club training, we complement it. We fit the plan around club practices and games.',
'Komunikace s rodiči':'Communication with parents','U brankářů do 18 let komunikujeme s rodiči. Víte, na čem dítě pracuje a jak se posouvá.':'For goalies under 18 we communicate with the parents. You know what your child is working on and how they are progressing.',
'Dlouhodobý rozvoj':'Long-term development','Nejde o rychlé výsledky za každou cenu. Stavíme základy, na kterých může brankář růst roky.':'It is not about quick results at any cost. We build foundations a goalie can grow on for years.',
'Osobní údaje dětí':'Children\'s personal data',
'Poptávku za nezletilého brankáře posílá rodič nebo zákonný zástupce. Údaje používáme jen ke komunikaci o spolupráci a zdravotní informace probíráme osobně, ne přes formulář.':'Enquiries for an underage goalie are sent by a parent or legal guardian. We use the data only to communicate about our work together, and we discuss health information in person, not through the form.',
'Začněme nezávaznou konzultací':'Let\'s start with a free consultation','Probereme, kde je váš brankář teď a co by mu pomohlo.':'We will talk about where your goalie is now and what would help.',
'Pro rodiče | Between The Pipes':'For parents | Between The Pipes',
'Jak BTP pracuje s mladými hokejovými brankáři: zátěž přiměřená věku, spolupráce s klubem a komunikace s rodiči.':'How BTP works with young ice hockey goaltenders: age-appropriate load, cooperation with the club and communication with parents.',
// kontakt + formulář
'Domluv si nezávaznou konzultaci':'Book a free consultation','Vyplň pár údajů a ozveme se ti. Poptávka je nezávazná, nic tím neobjednáváš.':'Fill in a few details and we will get back to you. The enquiry is non-binding; you are not ordering anything.',
'Co bude dál':'What happens next','Ozveme se ti':'We get in touch','E-mailem nebo telefonem, obvykle do jednoho pracovního dne.':'By e-mail or phone, usually within one working day.',
'Probereme, kde jsi teď a čeho chceš dosáhnout.':'We talk about where you are now and what you want to achieve.','Návrh spolupráce':'Proposal',
'Doporučíme program nebo služby, které ti dávají smysl.':'We recommend the program or services that make sense for you.',
'Raději e-mail? Napiš na':'Prefer e-mail? Write to','nebo nás sleduj na':'or follow us on','Instagramu':'Instagram',
'Kdo poptává':'Who is enquiring','Brankář':'Goalie','Rodič nebo zákonný zástupce':'Parent or legal guardian','Klub':'Club',
'Jméno a příjmení':'Full name','Věková kategorie brankáře':'Goalie\'s age group','Vyber':'Select','U11 a mladší':'U11 and younger','U19 a dospělí':'U19 and adults',
'Telefon':'Phone','Předvolba':'Country code','O co máš zájem':'What are you interested in','Nevím – chci poradit':'Not sure – I\'d like advice',
'Individuální program na míru':'Custom individual program','Kemp':'Camp','VR trénink':'VR training','Poradenství':'Consulting',
'Co chceš zlepšit':'What do you want to improve','(nepovinné)':'(optional)','Třeba pohyb v brankovišti, kondice před sezónou nebo výživa.':'For example crease movement, pre-season conditioning or nutrition.',
'Zdravotní údaje sem prosím nepiš, probereme je osobně. U brankářů do 18 let posílá poptávku rodič nebo zákonný zástupce. Údaje použijeme jen k tomu, abychom se ozvali.':'Please do not write health information here; we will discuss it in person. For goalies under 18, the enquiry is sent by a parent or legal guardian. We use your details only to get back to you.',
'Odeslat nezávaznou poptávku':'Send enquiry','Odeslat přihlášku':'Send registration','Odstoupit od smlouvy':'Withdraw from contract','Potvrdit odstoupení od smlouvy':'Confirm withdrawal from contract','Odstoupení od smlouvy':'Withdrawal from contract','Jméno a příjmení':'Full name','Od čeho odstupuješ':'What you are withdrawing from','Číslo faktury':'Invoice number','Odesláním odstupuješ od uvedené smlouvy. Datum a čas odeslání zaznamenáme a přijetí ti potvrdíme e-mailem.':'By sending you withdraw from the stated contract. We record the date and time and confirm receipt by e-mail.','Kdy jsi objednal(a) / převzal(a) potvrzení':'When you ordered / received the confirmation','Nastavení cookies':'Cookie settings','Napiš, od čeho odstupuješ.':'Tell us what you are withdrawing from.','Odstoupení od smlouvy jsme přijali.':'We have received your withdrawal.','Odesláno:':'Sent:','Smlouva:':'Contract:','Potvrzení ti pošleme na':'We will send a confirmation to','Tuto stránku si můžeš uložit nebo vyfotit.':'You can save or screenshot this page.','Vyplň formulář a odeslání potvrď tlačítkem. Přijetí odstoupení ti bez zbytečného odkladu potvrdíme e-mailem.':'Fill in the form and confirm with the button. We will confirm receipt by e-mail without undue delay.','Odesláním přihlášky souhlasíš s':'By sending the registration you agree to our','obchodními podmínkami':'terms and conditions','Ochrana osobních údajů':'Privacy policy','Obchodní podmínky':'Terms and conditions','Více v':'More in','Zásadách ochrany osobních údajů':'our privacy policy','Děkujeme, přihláška je odeslaná.':'Thank you, your registration has been sent.','Potvrdíme přihlášku':'We confirm your registration','Ověříme volné místo, nebo tě zapíšeme jako náhradníka.':'We check for a free spot or add you to the waiting list.','Pošleme fakturu':'We send an invoice','Místo je rezervované po zaplacení.':'Your spot is reserved once paid.','Pokyny ke kempu':'Camp instructions','Před kempem pošleme, co si vzít s sebou.':'Before the camp we send you what to bring.','Odesílám…':'Sending…',
'Doplň jméno a příjmení.':'Please enter your full name.','Vyber věkovou kategorii brankáře.':'Please select the goalie\'s age group.',
'U brankářů do 18 let posílá poptávku rodič nebo zákonný zástupce. Přepni prosím „Kdo poptává“.':'For goalies under 18, the enquiry must be sent by a parent or legal guardian. Please change “Who is enquiring”.',
'Zkontroluj e-mail.':'Please check your e-mail.','Zkontroluj telefon.':'Please check your phone number.',
'Odeslání se nepovedlo. Zkus to prosím znovu, nebo nám napiš na':'Sending failed. Please try again, or write to us at',
'Děkujeme, poptávka je odeslaná.':'Thank you, your enquiry has been sent.','Ozveme se ti na':'We will reply to',', obvykle do jednoho pracovního dne.':', usually within one working day.',
'Domluvíme termín úvodní konzultace.':'We arrange a date for the initial consultation.',
'Časté otázky':'FAQ','Pro jaký věk je BTP vhodné?':'What ages is BTP for?','Pro brankáře od U11 po dospělé. Přípravu přizpůsobujeme věku a úrovni.':'For goalies from U11 to adults. We adapt training to age and level.',
'Musím být profesionální brankář?':'Do I have to be a professional goalie?','Ne. Pracujeme s mládežnickými, juniorskými i dospělými brankáři na různé úrovni.':'No. We work with youth, junior and adult goalies at all levels.',
'Jak lze přípravu kombinovat s klubovým tréninkem?':'How does this fit with club training?','BTP klubovou přípravu doplňuje, nenahrazuje. Plán přizpůsobíme klubovým tréninkům a zápasům.':'BTP complements club training, it does not replace it. We fit the plan around club practices and games.',
'Jaký je rozdíl mezi jednotlivými programy?':'What is the difference between the programs?',
'Liší se rozsahem podpory týmu a minimální délkou spolupráce. Basic je na jeden měsíc bez závazku, Development a Elite mají minimální délku tři měsíce.':'They differ in the amount of team support and the minimum length. Basic is one month with no commitment; Development and Elite last at least three months.',
'Porovnat programy':'Compare programs','Musím platit celou spolupráci najednou?':'Do I have to pay for everything at once?','Ne, programy se platí měsíčně.':'No, programs are paid monthly.',
'Mohu využít pouze jednu službu?':'Can I use just one service?','Ano. Trénink na ledě, kondiční přípravu, výživu, videoanalýzu, kempy i další služby lze objednat samostatně.':'Yes. On-ice training, conditioning, nutrition, video analysis, camps and other services can be booked on their own.',
'Jak probíhá komunikace s rodiči?':'How do you communicate with parents?','U brankářů do 18 let komunikujeme s rodiči nebo zákonnými zástupci, kteří také posílají poptávku.':'For goalies under 18 we communicate with the parents or legal guardians, who also send the enquiry.',
'Jak funguje aplikace BTP?':'How does the BTP app work?','Aplikaci spouštíme v dubnu 2027. Bude sloužit jako zázemí spolupráce: plán, monitoring a komunikace s týmem.':'The app launches in April 2027. It will support our work together: plan, monitoring and team communication.',
'Jak zahájit spolupráci?':'How do I get started?','Vyplň formulář výše. Ozveme se ti a domluvíme nezávaznou úvodní konzultaci.':'Fill in the form above. We will get back to you and arrange a free initial consultation.',
'Kontakt a nezávazná konzultace | Between The Pipes':'Contact and free consultation | Between The Pipes',
'Domluv si nezávaznou konzultaci s týmem Between The Pipes. Poptávka programu, kempu nebo jednotlivé služby pro hokejové brankáře.':'Book a free consultation with the Between The Pipes team. Enquire about a program, camp or individual service for ice hockey goaltenders.'
};
// části textů s cenou a datem (karty a výběr programu ve formuláři)
const EN_RE=[[/ \/ měsíc/g,' / month'],[/^\/ měsíc$/,'/ month'],[/Kč/g,'CZK'],[/\(od dubna 2027\)/,'(from April 2027)'],[/spouštíme od dubna 2027/,'launching April 2027'],[/Off-season duben–srpen/,'Off-season April–August'],[/Sezóna září–březen/,'Season September–March'],[/^Vybrat (BTP .+)$/,'Choose $1'],[/^E-mail (\S+@\S+)$/,'E-mail $1'],[/^Jednodenní kemp · /,'One-day camp · '],[/^Vícedenní kemp · /,'Multi-day camp · '],[/volná místa: (\d+) z (\d+)/,'$1 of $2 spots left'],[/kapacita (\d+) brankářů/,'capacity $1 goalies'],[/^otevřeno$/,'open'],[/^poslední místa$/,'last spots'],[/^obsazeno$/,'full']];
// němčina: slovník v de.js, načte se jen při ?lang=de; do načtení je stránka skrytá (nejdéle 3 s)
const preloz=(D,DR)=>{
  document.documentElement.lang=LANG;
  const tr=s=>{const k=s.replace(/\s+/g,' ').trim();if(!/\p{L}/u.test(k))return s;let t=D[k];if(t===undefined){t=k;for(const[r,x]of DR)t=t.replace(r,x);if(t===k)return s}return s.match(/^\s*/)[0]+t+s.match(/\s*$/)[0]};
  const AT=['placeholder','aria-label','title','alt'];
  const el=e=>AT.forEach(a=>{const v=e.getAttribute(a);if(v){const t=tr(v);if(t!==v)e.setAttribute(a,t)}});
  const txt=n=>{if(n.parentElement&&!n.parentElement.closest('script,style')){const t=tr(n.data);if(t!==n.data)n.data=t}};
  const walk=r=>{if(r.nodeType===3)return txt(r);if(r.nodeType!==1)return;el(r);r.querySelectorAll('*').forEach(el);const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())txt(n)};
  document.title=tr(document.title);
  const md=document.querySelector('meta[name=description]');if(md)md.content=tr(md.content);
  walk(document.body);
  // texty, které formulář a menu mění až po načtení
  new MutationObserver(ms=>ms.forEach(m=>m.type==='childList'?m.addedNodes.forEach(walk):m.type==='characterData'?txt(m.target):el(m.target))).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
};
if(LANG==='en')preloz(EN,EN_RE);
else if(LANG==='de'){const h=document.documentElement;h.style.visibility='hidden';const ok=()=>{if(window.DE)preloz(window.DE,window.DE_RE);h.style.visibility=''};const d=document.createElement('script');d.src='de.js?v=1';d.onload=d.onerror=ok;setTimeout(()=>{h.style.visibility=''},3000);document.head.append(d)}

/* ===== objednání termínu: volné termíny vypisují specialisté v aplikaci BTP (Moje termíny) ===== */
const rpc=(fn,p)=>fetch('https://eolksaupsjylbwylwqnr.supabase.co/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:LEAD_KEY,'Content-Type':'application/json'},body:JSON.stringify(p||{})}).then(async r=>{const j=await r.json().catch(()=>null);if(!r.ok)throw new Error(j&&j.message||'Nepodařilo se spojit. Zkus to prosím znovu.');return j});
{
const LOC={cs:'cs-CZ',en:'en-GB',de:'de-DE'}[LANG],TZ={timeZone:'Europe/Prague'};
const fD=d=>new Date(d).toLocaleDateString(LOC,{...TZ,weekday:'long',day:'numeric',month:'numeric'}),fT=d=>new Date(d).toLocaleTimeString(LOC,{...TZ,hour:'2-digit',minute:'2-digit'});
const dk=d=>new Date(d).toLocaleDateString('en-CA',TZ); // YYYY-MM-DD v pražském čase
const sel=document.querySelectorAll('[data-sl]');
if(sel.length)rpc('btp_slots_free').then(all=>{
  const by={};all.forEach(x=>(by[x.sluzba]??=[]).push(x));
  sel.forEach(a=>{const xs=by[a.dataset.sl];if(!xs)return;
    if(a.classList.contains('svc-i'))a.insertAdjacentHTML('beforeend','<span class="bk-o">Objednat termín →</span>');else a.textContent='Vybrat termín';
    a.addEventListener('click',e=>{e.preventDefault();otevri(a.dataset.sl,xs,a)})});
}).catch(()=>{});

let dlg,back;
const zavri=()=>{if(!dlg)return;dlg.remove();dlg=null;document.removeEventListener('keydown',esc_);back&&back.focus()};
const esc_=e=>{if(e.key==='Escape')zavri()};
function otevri(sl,xs,from){
  back=from;let y,m,den=null;
  const prvni=new Date(xs[0].starts_at);[y,m]=dk(prvni).split('-').map(Number);
  dlg=document.createElement('div');dlg.className='bk';dlg.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="bk-h"><button class="bk-x" type="button" aria-label="Zavřít">×</button><div class="bk-in"></div></div>';
  document.body.append(dlg);document.addEventListener('keydown',esc_);
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.bk-x'))zavri()});
  const IN=dlg.querySelector('.bk-in');
  const kal=()=>{
    const dny=new Set(xs.map(x=>dk(x.starts_at)));
    const pocet=new Date(y,m,0).getDate(),odsaz=(new Date(y,m-1,1).getDay()+6)%7,p2=n=>String(n).padStart(2,'0');
    let g=({en:['Mo','Tu','We','Th','Fr','Sa','Su'],de:['Mo','Di','Mi','Do','Fr','Sa','So']}[LANG]||['po','út','st','čt','pá','so','ne']).map(h=>`<span class="bk-h">${h}</span>`).join('')+'<span></span>'.repeat(odsaz);
    for(let i=1;i<=pocet;i++){const k=`${y}-${p2(m)}-${p2(i)}`,ok=dny.has(k);g+=`<button type="button" ${ok?`data-k="${k}" aria-pressed="${den===k}"`:'disabled'} aria-label="${fD(k+'T12:00')}${ok?' – volné termíny':''}">${i}</button>`}
    const casy=den?xs.filter(x=>dk(x.starts_at)===den):[];
    const mesic=new Date(y,m-1,1).toLocaleDateString(LOC,{month:'long',year:'numeric'});
    IN.innerHTML=`<p class="eyebrow" style="margin:0">Objednat termín</p><h2 id="bk-h" class="h3" style="margin:4px 0 0">${esc(sl)}</h2>
    <div class="bk-m"><button type="button" data-m="-1" aria-label="Předchozí měsíc">‹</button><b>${mesic}</b><button type="button" data-m="1" aria-label="Další měsíc">›</button></div>
    <div class="bk-k">${g}</div>
    ${den?`<h3 class="bk-d">${fD(den+'T12:00')}</h3><div class="bk-c">${casy.map(x=>`<button type="button" data-id="${x.id}">${fT(x.starts_at)}<small>${esc(x.kdo)} · ${x.minuty} min</small></button>`).join('')}</div>`:`<p class="mut" style="margin-top:14px">Dny se zlatou tečkou mají volné termíny. Vyber den.</p>`}`;
  };
  const form=x=>{
    IN.innerHTML=`<div class="bk-s"><b>${esc(x.sluzba)}</b><br><span class="bk-cap">${fD(x.starts_at)}</span> · ${fT(x.starts_at)} · ${x.minuty} min<br><span class="mut">${esc(x.kdo)}${x.misto?' · '+esc(x.misto):''}</span></div>
    <form class="bk-f" novalidate><label>Jméno a příjmení brankáře<input name="jmeno" required autocomplete="name" maxlength="80"></label><label>E-mail<input name="mail" type="email" required autocomplete="email" maxlength="120"></label><label>Telefon<input name="tel" type="tel" required autocomplete="tel" maxlength="30" placeholder="+420 777 123 456"></label><label>Poznámka (nepovinné)<textarea name="pozn" rows="2" maxlength="600"></textarea></label>
    <p class="mut small">Termín tréninku lze zrušit zdarma nejpozději 48 hodin před jeho začátkem. Při pozdějším zrušení účtujeme 50 % ceny tréninku.</p>
    <label class="chk"><input type="checkbox" name="ok" required><span>Souhlasím s <a href="podminky.html" target="_blank">obchodními podmínkami</a> a beru na vědomí <a href="ochrana-udaju.html" target="_blank">zpracování osobních údajů</a>.</span></label>
    <p class="err" role="alert"></p><div class="bk-r"><button class="btn p">Rezervovat termín</button><button class="btn" type="button" data-zpet>Jiný termín</button></div></form>`;
    const f=IN.querySelector('form'),er=f.querySelector('.err');f.jmeno.focus();
    f.onsubmit=async e=>{e.preventDefault();er.textContent='';
      const v=k=>f.elements[k].value.trim();
      if(v('jmeno').length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('mail'))||v('tel').replace(/\D/g,'').length<9){er.textContent='Vyplň jméno, platný e-mail a telefon.';return}
      if(!f.ok.checked){er.textContent='Potvrď souhlas s obchodními podmínkami.';return}
      const b=f.querySelector('.btn.p');b.disabled=true;b.textContent='Odesílám…';
      try{const r=await rpc('btp_slot_book',{p:{id:x.id,jmeno:v('jmeno'),mail:v('mail'),tel:v('tel'),pozn:v('pozn'),src:SRC}});
        xs.splice(xs.indexOf(x),1);track('generate_lead','Lead');
        fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3_KEY,subject:`Rezervace: ${r.sluzba} ${fD(r.starts_at)} ${fT(r.starts_at)}`,from_name:'Web BTP',email:v('mail'),replyto:v('mail'),zprava:`Rezervace termínu\nSlužba: ${r.sluzba}\nTermín: ${fD(r.starts_at)} ${fT(r.starts_at)} (${r.minuty} min)\nSpecialista: ${r.kdo}\nMísto: ${r.misto}\nJméno: ${v('jmeno')}\nE-mail: ${v('mail')}\nTelefon: ${v('tel')}\nPoznámka: ${v('pozn')}`})}).catch(()=>{});
        IN.innerHTML=`<div class="thanks"><h2 class="h3" style="margin-top:0">Termín je rezervovaný</h2><p>${esc(r.sluzba)}, <span class="bk-cap">${fD(r.starts_at)}</span> v ${fT(r.starts_at)}. ${esc(r.kdo)} dostal upozornění a ozve se ti s potvrzením a cenou.</p><p class="mut">Zrušit ho můžeš nejpozději 48 hodin předem na stránce <a href="zrusit-termin.html">Zrušit termín</a> (odkaz najdeš i v patičce webu).</p><button class="btn" type="button" data-zavri>Hotovo</button></div>`;
        IN.querySelector('[data-zavri]').focus();
      }catch(err){er.textContent=err.message;b.disabled=false;b.textContent='Rezervovat termín';if(/není volný/.test(err.message)){const i=xs.indexOf(x);if(i>=0)xs.splice(i,1)}}
    };
  };
  IN.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
    if(t.dataset.m){m+=+t.dataset.m;if(m<1){m=12;y--}if(m>12){m=1;y++}den=null;kal()}
    else if(t.dataset.k){den=t.dataset.k;kal();IN.querySelector('.bk-c button')?.focus()}
    else if(t.dataset.id)form(xs.find(x=>x.id===t.dataset.id));
    else if('zpet' in t.dataset)kal();
    else if('zavri' in t.dataset)zavri();
  });
  kal();dlg.querySelector('.bk-x').focus();
}

/* zrušení objednaného termínu klientem (nejpozději 48 h předem) */
document.querySelectorAll('[data-zrusit]').forEach(box=>{
  box.innerHTML=`<form class="bk-f" novalidate style="max-width:520px"><label>E-mail z objednávky<input name="mail" type="email" required autocomplete="email"></label><label>Telefon z objednávky<input name="tel" type="tel" required autocomplete="tel"></label><p class="err" role="alert"></p><button class="btn p">Najít moje termíny</button></form><div class="bk-l" aria-live="polite"></div>`;
  const f=box.querySelector('form'),er=f.querySelector('.err'),L=box.querySelector('.bk-l');
  const najdi=async()=>{const r=await rpc('btp_slot_mine',{p_mail:f.mail.value.trim(),p_tel:f.tel.value.trim()});
    L.innerHTML=r.length?r.map(x=>`<div class="bk-z"><div><b>${esc(x.sluzba)}</b><br><span class="bk-cap">${fD(x.starts_at)}</span> · ${fT(x.starts_at)} · ${esc(x.kdo)}</div>${x.lze_zrusit?`<button class="btn" type="button" data-z="${x.id}">Zrušit termín</button>`:'<span class="mut">Méně než 48 hodin předem. Napiš nám nebo zavolej.<br>Termín tréninku lze zrušit zdarma nejpozději 48 hodin před jeho začátkem. Při pozdějším zrušení účtujeme 50 % ceny tréninku.</span>'}</div>`).join(''):'<p class="mut">Žádný budoucí objednaný termín jsme nenašli. Zkontroluj e-mail a telefon.</p>'};
  f.onsubmit=async e=>{e.preventDefault();er.textContent='';try{await najdi()}catch(err){er.textContent=err.message}};
  L.addEventListener('click',async e=>{const t=e.target.closest('[data-z]');if(!t||!confirm('Opravdu zrušit tento termín?'))return;t.disabled=true;
    try{await rpc('btp_slot_cancel',{p_id:t.dataset.z,p_mail:f.mail.value.trim(),p_tel:f.tel.value.trim()});await najdi();L.insertAdjacentHTML('afterbegin','<p class="thanks" style="padding:14px 18px">Termín je zrušený. Děkujeme, že ses ozval včas.</p>')}catch(err){t.disabled=false;er.textContent=err.message}});
});
}

/* ===== reference: schválené z databáze; klient napíše novou, tým ji schválí v aplikaci (sekce Reference) ===== */
document.querySelectorAll('[data-refs]').forEach(el=>{
  const show=l=>{el.innerHTML=l.map(r=>`<figure class="card"><blockquote style="margin:0">„${esc(r.text)}“</blockquote><figcaption class="mut">${esc(r.autor)}</figcaption></figure>`).join('');el.hidden=!l.length};
  show(BTP.reference);
  rpc('btp_reviews_public').then(l=>show([...(l||[]),...BTP.reference])).catch(()=>{});
  el.insertAdjacentHTML('afterend',`<details class="ref-n"><summary class="btn">Napsat referenci</summary>
  <form class="ref-f" novalidate>
    <label class="full">Tvoje zkušenost s BTP<textarea name="text" rows="4" maxlength="600" required></textarea></label>
    <label>Podpis na webu<input name="autor" maxlength="80" placeholder="Petr N., rodič brankáře U13" required></label>
    <label>E-mail (nezveřejníme)<input name="mail" type="email" maxlength="120" autocomplete="email"></label>
    <label class="chk full"><input type="checkbox" name="souhlas"> Souhlasím se zveřejněním textu a podpisu na webu BTP. Za brankáře do 18 let píše rodič.</label>
    <input name="web" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="full small">Referenci zveřejníme po schválení. Smazání si můžeš kdykoli vyžádat. <span>Více v</span> <a href="ochrana-udaju.html">Zásadách ochrany osobních údajů</a>.</p>
    <p class="err full" role="alert"></p>
    <button class="btn p full">Odeslat referenci</button>
  </form></details>`);
  const f=el.parentNode.querySelector('.ref-f'),e=f.querySelector('.err');
  f.addEventListener('submit',async ev=>{ev.preventDefault();e.textContent='';
    if(f.web.value)return;
    const text=f.text.value.trim(),autor=f.autor.value.trim();
    if(text.length<10){e.textContent='Napiš prosím aspoň jednu větu.';f.text.focus();return}
    if(autor.length<2){e.textContent='Vyplň prosím podpis.';f.autor.focus();return}
    if(!f.souhlas.checked){e.textContent='Potvrď prosím souhlas se zveřejněním.';return}
    const b=f.querySelector('button');b.disabled=true;
    try{await rpc('btp_review_send',{p:{text,autor,mail:f.mail.value.trim(),souhlas:'true'}});
      f.outerHTML='<p class="card" role="status">Děkujeme! Referenci jsme dostali a po schválení ji zveřejníme.</p>'}
    catch(x){e.textContent=x.message;b.disabled=false}
  });
});

/* ===== chat s týmem ===== */
{const s=document.createElement('script');s.src='chat.js?v=14';document.body.append(s)}
