// Načte kempy z databáze (spravují se v aplikaci BTP) a pak spustí site.js.
// Když databáze neodpoví, zůstane záložní seznam z kempy.js.
(()=>{
  const URL_='https://eolksaupsjylbwylwqnr.supabase.co/rest/v1/btp_camps?select=id,datum,typ,misto,vek,cena,kapacita,prihlaseno,stav,program,info&order=datum';
  const KEY='sb_publishable_aupmwbmNCBP40mw3KvKnog_Q-HVvMpq'; // veřejný klíč, práva hlídá databáze
  const spust=()=>{
    const s=document.createElement('script');s.src='site.js?v=85';
    s.onload=()=>{const el=location.hash&&document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()};
    document.body.append(s);
  };
  const stop=new AbortController(),casovac=setTimeout(()=>stop.abort(),4000);
  fetch(URL_,{headers:{apikey:KEY},cache:'no-store',signal:stop.signal})
    .then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
    .then(rows=>{window.KEMPY=rows.map(k=>{const[y,m,d]=k.datum.split('-').map(Number);return{...k,datum:`${d}. ${m}. ${y}`}});window.PRIHLASENI={}})
    .catch(()=>{})
    .finally(()=>{clearTimeout(casovac);spust()});
})();
