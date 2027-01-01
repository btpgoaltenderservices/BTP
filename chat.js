// Chat na webu. Zprávy jdou do aplikace BTP (sekce „Chat z webu“). Načítá ho site.js.
(()=>{
  const API='https://eolksaupsjylbwylwqnr.supabase.co/rest/v1/rpc/',KEY='sb_publishable_aupmwbmNCBP40mw3KvKnog_Q-HVvMpq';
  const FOTO={'Josef':'josef.jpg?v=6','Vojtěch':'vojta.jpg?v=6','Jakub':'jakub.jpg?v=6'};
  const en=typeof LANG!=='undefined'&&LANG!=='cs'; // němčina zatím používá anglický chat
  const T=en?{fresh:'New chat',sure:'Start a new chat? This conversation will disappear from this device.',open:'Message us',close:'Close',online:'We are online',later:'We will reply to your e-mail',hi:'Hi! Ask us anything about camps or training.',name:'Your name',mail:'Your e-mail',text:'Write a message…',send:'Send',err:'The message was not sent. Try again, or e-mail us.',
      legal:'We use your details only to reply. Please do not send health information. Under 18, write together with a parent.',gdpr:'Privacy policy',reply:'Replies appear here. If you leave, we can also answer by e-mail.',write:'Write to us',pick:'Quick answers:',more:'Anything else? Pick a question or write to us below.'}
    :{fresh:'Nový chat',sure:'Začít nový chat? Tahle konverzace z tohoto zařízení zmizí.',open:'Napiš nám',close:'Zavřít',online:'Jsme online',later:'Odpovíme ti na e-mail',hi:'Ahoj! Zeptej se nás na cokoli ke kempům a tréninkům.',name:'Jméno',mail:'E-mail',text:'Napiš zprávu…',send:'Odeslat',err:'Zpráva se neodeslala. Zkus to znovu, nebo nám napiš e-mail.',
      legal:'Údaje použijeme jen k odpovědi. Zdravotní údaje sem nepiš. Do 18 let piš spolu s rodičem.',gdpr:'Ochrana údajů',reply:'Odpověď se ukáže tady. Když odejdeš, můžeme odepsat i na e-mail.',write:'Napsat zprávu týmu',pick:'Rychlé odpovědi:',more:'Ještě něco? Vyber otázku, nebo nám napiš níže.'};
  // rychlé odpovědi: počítají se z dat webu (ceny, kempy, programy), nic se neodesílá
  const tr=t=>en&&typeof EN!=='undefined'&&EN[t]||t;
  const dnes=new Date();dnes.setHours(0,0,0,0);
  const QA=typeof BTP==='undefined'?[]:[
    [en?'How much does training cost?':'Kolik stojí trénink?',()=>[BTP.sluzbyInfo.filter(x=>x.ceny.length).map(x=>tr(x.nazev)+': '+odCena(x)).join('\n'),'sluzby.html',en?'All services and prices':'Všechny služby a ceny']],
    [en?'When is the next camp?':'Kdy je další kemp?',()=>{const k=BTP.kempy.filter(k=>{const[d,m,y]=k.datum.split('.').map(x=>parseInt(x,10));return new Date(y,m-1,d)>=dnes&&k.stav!=='obsazeno'})[0];
      return k?[(en?'Next camp: ':'Nejbližší kemp: ')+k.datum+', '+k.misto+'\n'+kc(k.cena)+(k.volno!=null?(en?' · places left: ':' · volná místa: ')+k.volno+(en?' of ':' z ')+k.kapacita:''),'kempy.html',en?'Details and sign-up':'Detail a přihláška']
        :[en?'No camp is open for sign-up right now. Leave us your contact and we will let you know about new dates.':'Teď nemáme vypsaný volný kemp. Nech nám kontakt a dáme ti vědět o nových termínech.','kontakt.html?p=Kemp',en?'Let me know about new dates':'Chci vědět o nových termínech']}],
    [en?'What programs do you offer?':'Jaké máte programy?',()=>[AKT.map(p=>'BTP '+p.id+': '+kc(p.cena)+(en?' / month':' / měsíc')).join('\n')+(BTP.programyOd?(en?'\nStarting ':'\nSpouštíme od ')+(en?BTP.programyOd.replace(/^\S+/,m=>({ledna:"January",února:"February",března:"March",dubna:"April",května:"May",června:"June",července:"July",srpna:"August",září:"September",října:"October",listopadu:"November",prosince:"December"})[m]||m):BTP.programyOd)+'.':''),'programy.html',en?'What each program includes':'Co programy obsahují']],
    [en?'Where do you train?':'Kde trénujete?',()=>[BTP.sluzbyInfo.filter(x=>x.misto).map(x=>tr(x.nazev)+': '+tr(x.misto)).join('\n'),'sluzby.html',en?'Services':'Služby']],
    [en?'How do I sign up?':'Jak se přihlásit?',()=>[en?'For a camp, sign up at the date on the Camps page. For training or a program, send us an enquiry and we will usually reply within one working day.':'Na kemp se přihlásíš u termínu na stránce Kempy. Na trénink nebo program nám pošli nezávaznou poptávku, ozveme se obvykle do jednoho pracovního dne.','kontakt.html',en?'Send an enquiry':'Poslat poptávku']],
    [en?'How do I pay?':'Jak se platí?',()=>[en?'In advance by invoice, due within 7 days of issue and no later than the start of the training or camp.':'Předem na fakturu se splatností 7 dní od vystavení, nejpozději do začátku tréninku nebo kempu.','podminky.html',en?'Terms and conditions':'Obchodní podmínky']]
  ];
  let qa=[],psat=false; // otázky a odpovědi jen v tomto okně; psat = formulář rozbalený
  const store={get:k=>{try{return localStorage.getItem(k)||''}catch{return ''}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}}};
  let token=store.get('chat'),open=false,msgs=[],online=false,agent='',shown='';
  const rpc=async(f,body)=>{const r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw new Error(r.status);return r.json()};

  const css=document.createElement('style');
  css.textContent=`#chat{position:fixed;right:16px;bottom:16px;z-index:15;font:15px/1.45 Barlow,system-ui,sans-serif;color:#0d0d0d}
#chat *{box-sizing:border-box}#chat [hidden]{display:none!important}
#chat button{font:inherit;cursor:pointer}
#chat .o{position:relative;background:#0d0d0d;color:#fff;border:1px solid #c9961f;border-radius:999px;padding:12px 20px;font-weight:700;box-shadow:0 6px 24px rgba(0,0,0,.25)}
#chat .dot{position:absolute;top:-2px;right:-2px;width:13px;height:13px;border-radius:50%;background:#d22;border:2px solid #fff}
#chat .w{display:flex;flex-direction:column;width:min(360px,calc(100vw - 24px));height:min(540px,calc(100dvh - 120px));background:#fff;border:1px solid #e2ded5;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.3)}
#chat .h{display:flex;gap:10px;align-items:center;background:#0d0d0d;color:#fff;padding:12px 14px}
#chat .av{width:42px;height:42px;border-radius:50%;object-fit:cover;background:#c9961f;color:#0d0d0d;display:grid;place-items:center;font-weight:800;flex:none}
#chat .h b{display:block}#chat .h small{color:#b3ab9b}#chat .h .on::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#2fbf5b;margin-right:6px}
#chat .nc{margin-left:auto;background:none;border:1px solid #3a3528;border-radius:999px;color:#fff;font-size:12px;padding:4px 10px;flex:none}#chat .nc:not([hidden])+.x{margin-left:0}
#chat .x{margin-left:auto;background:none;border:0;color:#fff;font-size:26px;line-height:1;padding:4px 8px}
#chat .m{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f7f7f7}
#chat .b{max-width:85%;padding:9px 13px;border-radius:14px;background:#fff;border:1px solid #e2ded5;white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start}
#chat .b.me{align-self:flex-end;background:#0d0d0d;color:#fff;border-color:#0d0d0d}
#chat .b small{display:block;color:#8a6410;font-weight:700}
#chat .n{color:#55524b;font-size:13px;text-align:center}
#chat .qs{display:flex;flex-wrap:wrap;gap:6px}
#chat .q{background:#fff;border:1px solid #c9961f;color:#0d0d0d;border-radius:999px;padding:6px 12px;font-size:14px;text-align:left}
#chat .q:hover{background:#c9961f}
#chat .wr{margin:10px 12px 12px;background:#c9961f;border:0;border-radius:10px;padding:11px;font-weight:700;color:#0d0d0d}
#chat .b a{color:#8a6410;font-weight:700}
#chat form{display:grid;grid-template-columns:1fr;gap:8px;margin:0;padding:10px 12px 12px;background:#fff;border:0;border-top:1px solid #e2ded5;border-radius:0;box-shadow:none}
#chat input,#chat textarea{width:100%;font:16px Barlow,system-ui,sans-serif;padding:9px 11px;border:1px solid #cfcabd;border-radius:10px;background:#fff;color:#0d0d0d;resize:none}
#chat form button{background:#c9961f;border:0;border-radius:10px;padding:10px;font-weight:700;color:#0d0d0d}
#chat .l{font-size:12px;color:#55524b;margin:0}#chat .l a{color:#8a6410}#chat .e{color:#b00;font-size:13px;margin:0}
@media(max-width:900px){body.has-bar~#chat{bottom:84px}}`;
  document.head.append(css);

  const box=document.createElement('div');box.id='chat';
  box.innerHTML=`<button type="button" class="o">${T.open}<span class="dot" hidden></span></button>
  <div class="w" role="dialog" aria-label="Chat" hidden>
    <div class="h"><span class="av-w"></span><div><b></b><small></small></div><button type="button" class="nc" hidden>${T.fresh}</button><button type="button" class="x" aria-label="${T.close}">×</button></div>
    <div class="m" aria-live="polite"></div>
    <button type="button" class="wr">${T.write}</button>
    <form novalidate>
      <input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-999em">
      <input name="name" placeholder="${T.name}" aria-label="${T.name}" autocomplete="name" maxlength="80">
      <input name="mail" type="email" placeholder="${T.mail}" aria-label="${T.mail}" autocomplete="email" maxlength="120">
      <textarea name="text" rows="2" placeholder="${T.text}" aria-label="${T.text}" maxlength="1000"></textarea>
      <p class="e" role="alert" hidden></p>
      <button type="submit">${T.send}</button>
      <p class="l">${T.legal} <a href="ochrana-udaju.html">${T.gdpr}</a></p>
    </form>
  </div>`;
  document.documentElement.append(box); // mimo body, ať se zprávy nepřekládají
  const $=s=>box.querySelector(s),f=$('form'),el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls;if(txt!=null)e.textContent=txt;return e};
  const lastId=()=>msgs.filter(m=>m.team).reduce((a,m)=>Math.max(a,m.id),0);

  function draw(){
    // kdo má konverzaci právě otevřenou, jinak kdo odpověděl naposled
    const reply=[...msgs].reverse().find(m=>m.team),last=agent?{author:agent}:reply,foto=last?FOTO[last.author]:'logo.png';
    const av=foto?Object.assign(el('img','av'),{src:foto,alt:''}):el('span','av',last.author.slice(0,1));
    $('.av-w').replaceChildren(av);
    $('.h b').textContent=last?last.author:'Between The Pipes';
    const s=$('.h small');s.textContent=online||agent?(agent?'Online':T.online):T.later;s.className=online||agent?'on':'';
    f.elements.name.hidden=f.elements.mail.hidden=!!token;
    const ukaz=!!token||psat||!QA.length;f.hidden=!ukaz;$('.wr').hidden=ukaz;
    $('.nc').hidden=!token;
    const sig=JSON.stringify(msgs.map(m=>m.id))+qa.length+!!token;
    if(sig!==shown||!msgs.length){
      shown=sig;const list=$('.m');
      const qaB=qa.flatMap(([q,[t,href,lab]])=>{const a=el('div','b',t+'\n');a.append(Object.assign(el('a','',lab+' →'),{href}));return[el('div','b me',q),a]});
      const chips=!token&&QA.length?[el('div','n',qa.length?T.more:T.pick),Object.assign(el('div','qs'),{}),]:[];
      if(chips.length)chips[1].append(...QA.filter(([q])=>!qa.some(x=>x[0]===q)).map(([q,fn])=>{const b=el('button','q',q);b.type='button';b.onclick=()=>{qa.push([q,fn()]);draw();const m=$('.m'),c=m.querySelectorAll('.b.me');m.scrollTop=c[c.length-1].offsetTop-m.offsetTop-8};return b}));
      list.replaceChildren(el('div','b',T.hi),...qaB,...chips,...msgs.map(m=>{const b=el('div',m.team?'b':'b me');if(m.team)b.append(el('small','',m.author));b.append(document.createTextNode(m.text));return b}),...(msgs.length&&!msgs[msgs.length-1].team?[el('div','n',T.reply)]:[]));
      list.scrollTop=list.scrollHeight;
    }
    if(open)store.set('chatSeen',String(lastId()));
    $('.dot').hidden=open||lastId()<=+store.get('chatSeen');
  }
  function reset(){token='';msgs=[];store.set('chat','');store.set('chatSeen','')}
  async function load(){
    try{
      const r=await rpc('btp_chat_get',{p_token:token});
      online=r.online;msgs=r.msgs;agent=r.agent||'';
      // konverzaci tým smazal, nebo se v ní 24 hodin nic nedělo: začíná se nanovo (v aplikaci zůstává)
      const posledni=msgs[msgs.length-1];
      if(token&&(!r.found||posledni&&Date.now()-Date.parse(posledni.at)>864e5))reset();
    }catch{}
    draw();
  }
  let timer;
  const plan=()=>{clearTimeout(timer);timer=setTimeout(async()=>{if(!document.hidden&&(open||token))await load();plan()},open?5000:60000)};
  const toggle=v=>{open=v;$('.w').hidden=!v;$('.o').hidden=v;if(v){draw();load();(f.hidden?$('.wr'):f.elements[token?'text':'name']).focus()}else draw();plan()};
  $('.wr').onclick=()=>{psat=true;draw();f.elements.name.focus()};
  $('.o').onclick=()=>toggle(true);$('.x').onclick=()=>toggle(false);
  $('.nc').onclick=()=>{if(confirm(T.sure)){reset();draw();f.elements.name.focus()}};
  box.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
  f.elements.text.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&matchMedia('(pointer:fine)').matches){e.preventDefault();f.requestSubmit()}});
  f.addEventListener('input',()=>$('.e').hidden=true);
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const btn=f.querySelector('button'),v=n=>f.elements[n].value.trim();
    if(btn.disabled||v('hp'))return;
    const missing=!token&&!v('name')?'name':!token&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('mail'))?'mail':!v('text')?'text':'';
    if(missing){f.elements[missing].focus();return}
    btn.disabled=true;
    try{
      const nova=!token;
      token=await rpc('btp_chat_send',{p:{token,name:v('name'),mail:v('mail'),text:v('text')}});
      store.set('chat',token);
      // záložní upozornění e-mailem na novou konverzaci
      if(nova&&typeof FORM_URL!=='undefined')fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3_KEY,subject:`Nová zpráva v chatu: ${v('name')}`,from_name:'Web BTP',email:v('mail'),replyto:v('mail'),zprava:`${v('text')}\n\nOdpověz v aplikaci BTP v sekci „Chat z webu“.\nE-mail: ${v('mail')}`})}).catch(()=>{});
      f.elements.text.value='';await load();
    }catch{$('.e').textContent=T.err;$('.e').hidden=false}
    finally{btn.disabled=false}
  });
  draw();if(token)load();plan();
})();
