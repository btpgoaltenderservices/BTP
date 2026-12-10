/* ===== DATA: tady se upravuje obsah webu ===== */
const BTP={
  email:'btp.goaltenderservices@gmail.com',
  instagram:'https://www.instagram.com/btp.goaltenderservices/',
  appUrl:'', // až aplikace poběží, doplň adresu a v menu se objeví „Přihlásit do aplikace“
  programyOd:'dubna 2027', // smaž (dej '') až budou programy spuštěné

  programy:[
    {id:'Basic',claim:'Vybuduj pevné základy.',pro:'Pro brankáře, kteří chtějí začít s koordinovanou přípravou a vyzkoušet si spolupráci s týmem.',cena:2500,min:1,podminky:'1 měsíc, bez závazku',zahrnuto:[]},
    {id:'Development',rec:1,claim:'Posuň svou přípravu dál.',pro:'Pro brankáře, kteří chtějí pravidelnou a dlouhodobou spolupráci se specialisty.',cena:3500,min:3,podminky:'minimálně 3 měsíce',zahrnuto:[]},
    {id:'Elite',claim:'Maximalizuj svou přípravu.',pro:'Pro ambiciózní brankáře, kteří chtějí co nejširší podporu celého týmu.',cena:5000,min:3,podminky:'minimálně 3 měsíce',zahrnuto:[]}
  ],
  // Web sám ukazuje jen aktuální balíčky: duben–srpen off-season, září–březen sezónní (sezónní poprvé od září 2027)
  // Off-season duben–srpen; obsah doplň do „zahrnuto“ stejně jako u programů
  offseason:[
    {id:'Off-season Basic',claim:'Vybuduj pevné základy.',pro:'Pro brankáře, kteří chtějí přes léto začít s koordinovanou přípravou.',cena:2000,min:1,podminky:'1 měsíc, bez závazku',zahrnuto:[]},
    {id:'Off-season Development',rec:1,claim:'Posuň svou přípravu dál.',pro:'Pro brankáře, kteří chtějí přes léto pravidelně pracovat se specialisty.',cena:3000,min:3,podminky:'minimálně 3 měsíce',zahrnuto:[]},
    {id:'Off-season Elite',claim:'Maximalizuj svou přípravu.',pro:'Pro ambiciózní brankáře, kteří chtějí přes léto co nejširší podporu týmu.',cena:4000,min:3,podminky:'minimálně 3 měsíce',zahrnuto:[]}
  ],
  // Platí pro všechny programy. Konkrétní služby a frekvenci doplň do „zahrnuto“ u programu, např. 'Video rozbor 1× měsíčně'.
  vzdyZahrnuto:['Úvodní konzultace a zhodnocení aktuálního stavu','Individuální plán přípravy','Aplikace BTP: plán, monitoring a komunikace s týmem'],

  // foto: 'foto/josef.webp' (poměr 4:5); bio, zkusenosti a certifikaty se zobrazí, jen když jsou vyplněné
  tym:[
    {jmeno:'Josef Ešler',spec:'Spoluzakladatel · trenér brankářů · videoanalýza',role:'Vede tréninky na ledě a rozebírá s brankáři video ze zápasů i tréninků.',bio:'Brankáře trénuje třetím rokem, od kategorie U9 po U20. Zaměřuje se na techniku bruslení a klade důraz na detail. Práce s brankáři ho baví.',zkusenosti:['Litvínov – mládež do U17 a U20','Graz 99ers – U20 a ICEHL','Amarillo Wranglers – NAHL (USA)','Trenér brankářů U9–U20'],certifikaty:['Trenérská licence B (hráčská)','Trenérská licence C (brankářská)','Střední škola – sportovní management'],foto:''},
    {jmeno:'Filip Krasanovský',spec:'Spoluzakladatel · trenér brankářů · videoanalýza',role:'Vede tréninky na ledě a rozebírá s brankáři video ze zápasů i tréninků.',bio:'',zkusenosti:[],certifikaty:[],foto:''},
    {jmeno:'Vojtěch Ešler',spec:'Silově-kondiční trenér',role:'Zodpovídá za silově-kondiční přípravu brankářů s důrazem na rozvoj sportovní výkonnosti a prevenci zranění.',bio:'Jako silově-kondiční trenér působí třetím rokem a spolupracuje se sportovci od amatérské až po profesionální úroveň. Sám se deset let věnoval lednímu hokeji, díky čemuž rozumí specifickým nárokům tohoto sportu. Průběžně se vzdělává u zahraničních odborníků a trenérů, kteří se podílejí na přípravě hráčů NHL.',zkusenosti:['FBC Strakonice – silově-kondiční trenér','Individuální příprava amatérských i profesionálních sportovců','3 roky trenérské praxe','10 let hráčských zkušeností v ledním hokeji'],certifikaty:['Westside Barbell – Personal Training & Athletic Coaching','Westside Barbell – Coaching Foundations | Level 1 Conjugate Pathway','Absolute Sport Science – Programming Strategist'],foto:''},
    {jmeno:'Jakub Vajdečka',spec:'Nutriční specialista',role:'Připravuje výživová doporučení pro tréninkové a zápasové dny i pro regeneraci.',bio:'',zkusenosti:[],certifikaty:[],foto:''}
    // {jmeno:'…',spec:'Fyzioterapeut',role:'…',bio:'',zkusenosti:[],certifikaty:[],foto:''}
  ],

  // Termíny kempů. Prázdné = zobrazí se registrace zájmu.
  // {datum:'17. 1. 2027',typ:'Jednodenní',misto:'Praha',vek:'U11–U15',cena:1200,kapacita:8,stav:'otevřeno'|'poslední místa'|'obsazeno'}
  kempy:[],

  // Reference: zobrazí se, jen když nějaké jsou. {text:'…',autor:'Jméno, rodič brankáře U13'}
  reference:[],

  sluzby:['Trénink na ledě','Silově-kondiční příprava','Kompenzační cvičení a regenerace','Sportovní výživa','Videoanalýza','Kemp','VR trénink','Poradenství']
};

/* ===== spol. části stránek ===== */
const PAGE=document.body.dataset.page||'';
const kc=n=>n.toLocaleString('cs-CZ')+' Kč';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const NAV=[['index.html#jak','Jak to funguje','jak'],['programy.html','Programy','programy'],['tym.html','Náš tým','tym'],['kempy.html','Kempy','kempy'],['rodice.html','Pro rodiče','rodice'],['kontakt.html','Kontakt','kontakt']];
document.getElementById('nav').innerHTML=`<div class="wrap">
  <a class="logo" href="index.html"><img src="logo.png" alt="" width="44" height="44">Between The Pipes</a>
  <nav class="links" id="links" aria-label="Hlavní menu">${NAV.map(([h,t,k])=>`<a href="${h}"${k===PAGE?' aria-current="page"':''}>${t}</a>`).join('')}${BTP.appUrl?`<a class="app" href="${BTP.appUrl}">Přihlásit do aplikace</a>`:''}</nav>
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
  <div><div class="fl"><img src="logo.png" alt="" width="52" height="52"><h3 style="margin:0">Between The Pipes</h3></div><p>Komplexní příprava hokejových brankářů. Trénink na ledě, kondice, výživa, videoanalýza a kempy v jednom týmu.</p>
    <div class="soc"><a href="${BTP.instagram}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg></a><a href="mailto:${BTP.email}" aria-label="E-mail ${BTP.email}" title="${BTP.email}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a></div></div>
</div><div class="wrap copy">© ${new Date().getFullYear()} Between The Pipes</div></div>`;

/* ===== programy ===== */
const planCard=p=>`<article class="plan${p.rec?' rec':''}">
  ${p.rec?'<span class="tag">Doporučujeme</span>':''}
  <h3>BTP ${p.id}</h3>
  <p class="claim">${p.claim}</p>
  <p class="for">${p.pro}</p>
  <div class="price">${kc(p.cena)} <small>/ měsíc</small></div>
  <p class="terms">Délka: <b>${p.podminky}</b><br>Minimální cena spolupráce: <b>${kc(p.cena*p.min)}</b></p>
  <ul class="incl">${[...BTP.vzdyZahrnuto,...p.zahrnuto].map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
  <a class="btn${p.rec?' p':''}" href="kontakt.html?p=${p.id}">${BTP.programyOd?'Mám předběžný zájem':'Vybrat BTP '+p.id}</a>
</article>`;
const NOW=new Date(),M=NOW.getMonth()+1,LETO=(M>=4&&M<=8)||NOW<new Date(2027,8,1);
const AKT=LETO?BTP.offseason:BTP.programy;
document.querySelectorAll('[data-plans]').forEach(el=>el.innerHTML=AKT.map(planCard).join(''));
document.querySelectorAll('[data-plans-from]').forEach(el=>el.textContent=(LETO?'Off-season duben–srpen':'Sezóna září–březen')+(BTP.programyOd?' · spouštíme od '+BTP.programyOd:''));

/* ===== tým ===== */
const sil='<svg viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="38" r="22" fill="#3a3528"/><path d="M8 110 C10 78 30 66 50 66 C70 66 90 78 92 110Z" fill="#3a3528"/></svg>';
const list=(t,a)=>a.length?`<span class="lbl">${t}</span><ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
document.querySelectorAll('[data-team]').forEach(el=>{
  const full=el.dataset.team==='full';
  el.innerHTML=BTP.tym.map(m=>`<article class="member"><div class="ph">${m.foto?`<img src="${m.foto}" alt="${esc(m.jmeno)}" width="400" height="500" loading="lazy">`:sil}</div><div class="tx">
    <h3>${esc(m.jmeno)}</h3><span class="spec">${esc(m.spec)}</span>
    ${full?`<p>${esc(m.role)}</p>${m.bio?`<p>${esc(m.bio)}</p>`:''}${list('Zkušenosti',m.zkusenosti)}${list('Vzdělání a certifikace',m.certifikaty)}`:''}
  </div></article>`).join('');
});

/* ===== reference (jen když existují) ===== */
document.querySelectorAll('[data-refs]').forEach(el=>{
  if(!BTP.reference.length){el.closest('section').hidden=true;return}
  el.innerHTML=BTP.reference.map(r=>`<figure class="card"><blockquote style="margin:0">„${esc(r.text)}“</blockquote><figcaption class="mut">${esc(r.autor)}</figcaption></figure>`).join('');
});

/* ===== kempy ===== */
document.querySelectorAll('[data-camps]').forEach(el=>{
  el.innerHTML=BTP.kempy.length?`<div class="terms-list">${BTP.kempy.map(k=>{const full=k.stav==='obsazeno';return`<div class="term">
    <div class="d">${esc(k.datum)}</div>
    <div><b>${esc(k.typ)} kemp · ${esc(k.misto)}</b><br><span class="mut">${esc(k.vek)} · ${kc(k.cena)}${k.kapacita?' · kapacita '+k.kapacita+' brankářů':''}</span><br><span class="st">${esc(k.stav)}</span></div>
    <a class="btn${full?'':' p'}" href="kontakt.html?p=Kemp&termin=${encodeURIComponent(k.datum+' '+k.misto)}">${full?'Zapsat jako náhradník':'Přihlásit se'}</a></div>`}).join('')}</div>`
  :`<div class="empty"><b>Nové termíny připravujeme</b><p>Nech nám kontakt a ozveme se ti, jakmile termíny vypíšeme. Registrace zájmu je nezávazná.</p><a class="btn p" href="kontakt.html?p=Kemp">Chci vědět o nových termínech</a></div>`;
});

/* ===== formulář (Web3Forms) ===== */
const FORM_URL='https://api.web3forms.com/submit';
const W3_KEY='e5b19679-61e1-4b6e-8081-e3d69b4a5f18'; // veřejný klíč Web3Forms: umí jen poslat zprávu na náš e-mail
// CZ a SK mají 9 číslic, ostatní země 6–12; mezery a pomlčky se ignorují
const telOk=(p,s)=>{const n=s.replace(/[\s-]/g,'');return /^\d{9}$/.test(n)};
const KAT=['U11 a mladší','U12–U15','U16–U18','U19 a dospělí'],ADULT='U19 a dospělí';
const PROG=[['Nevím – chci poradit','Nevím – chci poradit'],...AKT.map(p=>['BTP '+p.id,'BTP '+p.id+' · '+kc(p.cena)+' / měsíc'+(BTP.programyOd?' (od '+BTP.programyOd+')':'')]),['Individuální program','Individuální program na míru'],...BTP.sluzby.map(s=>[s,s])];

document.querySelectorAll('[data-form]').forEach(box=>{
  const q=new URLSearchParams(location.search),termin=q.get('termin')||'';
  box.innerHTML=`<form novalidate>
    <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <fieldset class="full"><legend>Kdo poptává</legend><div class="seg">${['Brankář','Rodič nebo zákonný zástupce','Klub'].map((t,i)=>`<label><input type="radio" name="typ" value="${t}"${i===1?' checked':''}>${t}</label>`).join('')}</div></fieldset>
    <label>Jméno a příjmení<input name="jmeno" autocomplete="name" required maxlength="80"></label>
    <label>Věková kategorie brankáře<select name="kat" required><option value="">Vyber</option>${KAT.map(k=>`<option>${k}</option>`).join('')}</select></label>
    <label>E-mail<input name="mail" type="email" autocomplete="email" required maxlength="120"></label>
    <label>Telefon<span class="tel"><select name="telp" aria-label="Předvolba"><option>+420</option><option>+421</option></select><input name="tel" type="tel" autocomplete="tel-national" required></span></label>
    <label class="full">O co máš zájem<select name="prog">${PROG.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select></label>
    ${termin?`<input type="hidden" name="termin" value="${esc(termin)}"><p class="full small">Termín kempu: <b>${esc(termin)}</b></p>`:''}
    <label class="full">Co chceš zlepšit <span class="opt">(nepovinné)</span><textarea name="cile" maxlength="600" placeholder="Třeba pohyb v brankovišti, kondice před sezónou nebo výživa."></textarea></label>
    <p class="full small">Zdravotní údaje sem prosím nepiš, probereme je osobně. U brankářů do 18 let posílá poptávku rodič nebo zákonný zástupce. Údaje použijeme jen k tomu, abychom se ozvali.</p>
    <div class="full err" role="alert"></div>
    <div class="full"><button class="btn p" type="submit">Odeslat nezávaznou poptávku</button></div>
  </form>`;
  const f=box.querySelector('form'),err=f.querySelector('.err'),btn=f.querySelector('[type=submit]'),v=n=>(f.elements[n].value||'').trim();
  const want=q.get('p')||box.dataset.form;
  if(want){const o=[...f.elements.prog.options].find(o=>o.value===want||o.value==='BTP '+want);if(o)f.elements.prog.value=o.value}
  f.addEventListener('input',()=>err.textContent='');
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(btn.disabled)return;
    const typ=f.elements.typ.value,kat=v('kat');
    const bad=!v('jmeno')?['jmeno','Doplň jméno a příjmení.']
      :!kat?['kat','Vyber věkovou kategorii brankáře.']
      :(typ==='Brankář'&&kat!==ADULT)?['typ','U brankářů do 18 let posílá poptávku rodič nebo zákonný zástupce. Přepni prosím „Kdo poptává“.']
      :!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('mail'))?['mail','Zkontroluj e-mail.']
      :!telOk(v('telp'),v('tel'))?['tel','Zkontroluj telefon.']:null;
    if(bad){err.textContent=bad[1];const el=f.elements[bad[0]];(el instanceof RadioNodeList?el[0]:el).focus();return}
    const text=`Kdo poptává: ${typ}\nJméno: ${v('jmeno')}\nVěková kategorie: ${kat}\nZájem: ${v('prog')}${termin?'\nTermín kempu: '+termin:''}\nE-mail: ${v('mail')}\nTelefon: ${v('telp')} ${v('tel')}\nCíle: ${v('cile')||'–'}`;
    btn.disabled=true;btn.textContent='Odesílám…';
    try{
      const r=await fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3_KEY,botcheck:f.elements.botcheck.checked,subject:`Poptávka z webu: ${v('prog')} (${typ})`,from_name:'Web BTP',email:v('mail'),replyto:v('mail'),zprava:text})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.success)throw 0;
      box.innerHTML=`<div class="thanks" tabindex="-1"><h3>Děkujeme, poptávka je odeslaná.</h3><p>Ozveme se ti na <b>${esc(v('mail'))}</b>, obvykle do jednoho pracovního dne.</p><ol class="next"><li><b>Ozveme se ti</b><span>Domluvíme termín úvodní konzultace.</span></li><li><b>Úvodní konzultace</b><span>Probereme, kde jsi teď a čeho chceš dosáhnout.</span></li><li><b>Návrh spolupráce</b><span>Doporučíme program nebo služby, které ti dávají smysl.</span></li></ol></div>`;
      box.firstElementChild.focus();
    }catch{
      err.innerHTML='Odeslání se nepovedlo. Zkus to prosím znovu, nebo nám napiš na <a href="mailto:'+BTP.email+'">'+BTP.email+'</a>.';
      btn.disabled=false;btn.textContent='Odeslat nezávaznou poptávku';
    }
  });
});

/* staré odkazy na #kempy a #objednavka */
if(PAGE==='home'&&/^#(kempy|objednavka|balicky)$/.test(location.hash))location.replace({'#kempy':'kempy.html','#objednavka':'kontakt.html','#balicky':'programy.html'}[location.hash]);
