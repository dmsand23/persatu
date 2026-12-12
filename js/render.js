PT.kosong=()=>'<p class="kosong">KLUB SEDANG TIDAK BERKOMPETISI</p>';
PT.side=m=>m.home===PT.CLUB?"home":"away";
PT.stats=s=>{const o={},g=i=>o[i]||(o[i]={laga:0,gol:0,kuning:0,merah:0,cs:0});
  s.matches.filter(m=>m.hs!=null).forEach(m=>{
    const sd=PT.side(m),L=(m.lineup||{})[sd]||{},ga=sd==="home"?m.as:m.hs;
    (L.start||[]).forEach(p=>{if(!p.pid)return;g(p.pid).laga++;if(ga===0&&p.pos==="GK")g(p.pid).cs++});
    (L.subs||[]).forEach(p=>{if(p.pid&&p.masuk)g(p.pid).laga++});
    (m.events||[]).forEach(e=>{if(e.team===sd&&e.pid&&["gol","kuning","merah"].includes(e.type))g(e.pid)[e.type]++})});
  return o};
PT.web=u=>{u=String(u||"").trim();return u?(/^https?:\/\//i.test(u)?u:"https://"+u):""};
PT.klasemen=r=>`<table class="tbl kl"><tr><th>#</th><th>Klub</th><th>Mn.</th><th>M</th><th>S</th><th>K</th><th>MG</th><th>KG</th><th>MG–KG</th><th>Poin</th></tr>${
  r.map((x,i)=>{const c=PT.kc[x.tim]||{},L=c.logo,w=x.tim===PT.CLUB?"":PT.web(c.website);return `<tr${x.tim===PT.CLUB?' class="us"':""}><td>${i+1}</td><td class="kn"><div>${L?`<img src="${L}" alt="">`:""}<span>${w?`<a href="${w}" target="_blank" rel="noopener" style="color:inherit">${x.tim}</a>`:x.tim}</span></div></td><td>${x.m}</td><td>${x.mn}</td><td>${x.s}</td><td>${x.k}</td><td>${x.gm}</td><td>${x.gk}</td><td>${x.gm}–${x.gk}</td><td><b>${x.poin}</b></td></tr>`}).join("")}</table>`;
PT.klasemenSemua=s=>PT.kl(s).map(t=>`${t.nama?`<h3 class="kt">${t.nama}</h3>`:""}${PT.klasemen(t.baris)}`).join("")||'<p class="note">Belum ada data.</p>';
PT.tglh=d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
PT.matchList=(ms,sid,link)=>ms.length?ms.map(m=>{
  const lo=n=>{const L=(PT.kc[n]||{}).logo;return L?`<img class="ml" src="${L}" alt="">`:""},
  main=m.hs!=null,home=PT.side(m)==="home",rd=PT.ronde(m),
  st=!main?["JADWAL","j"]:m.hs===m.as?["SERI","d"]:((home?m.hs>m.as:m.as>m.hs)?["MENANG","w"]:["KALAH","l"]),
  sk=main?`<span class="sk"><b>${m.hs}</b><i>:</i><b>${m.as}</b></span>`:`<span class="sk vs"><b>VS</b><small>${m.time||""}</small></span>`,
  t=`<div class="mc-h"><span>${PT.tglh(m.date)}${rd?" · "+rd:""}</span><em>${st[0]}</em></div>
  <div class="mc-t"><span class="tn">${lo(m.home)}<span>${m.home}</span></span>${sk}<span class="tn r"><span>${m.away}</span>${lo(m.away)}</span></div>
  <div class="mc-f"><span>${m.venue||""}</span>${link?"<b>Detail →</b>":""}</div>`;
  return link?`<a class="match ${st[1]}" href="${PT.murl(m,sid)}">${t}</a>`:`<div class="match ${st[1]}">${t}</div>`}).join(""):'<p class="note">Belum ada data.</p>';
PT.beritaList=l=>l.map(b=>`<article class="box">${b.gambar?`<img class="bi" src="${b.gambar}" alt="">`:""}<h3>${b.judul}</h3><small>${PT.tgl(b.tanggal)}</small><p>${b.ringkas}</p>${b.link?`<a href="${b.link}" target="_blank" rel="noopener">Baca selengkapnya</a>`:""}</article>`).join("");
PT.nm=n=>{n=String(n||"");const i=n.indexOf(" ");return i<0?n:n.slice(0,i)+"<br>"+n.slice(i+1)};
PT.pfoto=p=>p.foto?`<img src="${p.foto}" alt="" draggable="false" onerror="this.onerror=null;this.src='/assets/logo.png';this.className='pfb'">`:`<img class="pfb" src="/assets/logo.png" alt="" draggable="false">`;
PT.players=(s,sid)=>{const order=["GK","DF","MF","FW"];
  return order.map(k=>{const l=s.pemain.filter(p=>p.pos===k).sort(PT.byNo);
    return l.length?`<h2 class="ph">${PT.POS[k]}</h2><div class="pgrid">${l.map(p=>`<a class="pcard" href="${PT.purl(p,sid,s.pemain)}"><span class="pph">${PT.pfoto(p)}</span><span class="pno">${p.no}</span><span class="pnm">${PT.nm(p.nama)}</span></a>`).join("")}</div>`:""}).join("")};
PT.statsView=(el,s)=>{const st=PT.stats(s),
  T={"Penampilan + gol":[["laga","Laga"],["gol","Gol"]],"Gol":[["gol","Gol"],["laga","Laga"]],"Clean sheet":[["cs","Clean sheet"],["laga","Laga"]],"Kartu":[["kuning","Kuning"],["merah","Merah"]]};
  let tab="Penampilan + gol",key="laga",dir=-1;
  const draw=()=>{const cols=T[tab];
    let rows=s.pemain.map(p=>({p,...{laga:0,gol:0,kuning:0,merah:0,cs:0},...(st[p.id]||{})}));
    if(tab==="Clean sheet")rows=rows.filter(r=>r.p.pos==="GK");
    rows.sort((a,b)=>dir*(a[key]-b[key])||a.p.nama.localeCompare(b.p.nama));
    el.innerHTML=`<div class="tabs">${Object.keys(T).map(t=>`<button data-t="${t}" class="${t===tab?"on":""}">${t}</button>`).join("")}</div>
    <table class="tbl"><tr><th>Pemain</th>${cols.map(c=>`<th><button class="sort" data-k="${c[0]}">${c[1]}${key===c[0]?(dir<0?" ▼":" ▲"):""}</button></th>`).join("")}</tr>${
    rows.map(r=>`<tr><td><a href="${PT.purl(r.p,s.id,s.pemain)}">${r.p.no}. ${r.p.nama}</a></td>${cols.map(c=>`<td>${r[c[0]]}</td>`).join("")}</tr>`).join("")}</table>`;
    el.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{tab=b.dataset.t;key=T[tab][0][0];dir=-1;draw()});
    el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{dir=key===b.dataset.k?-dir:-1;key=b.dataset.k;draw()})};
  draw()};
