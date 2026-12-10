PT.kosong=()=>'<p class="kosong">KLUB SEDANG TIDAK BERKOMPETISI</p>';
PT.side=m=>m.home===PT.CLUB?"home":"away";
PT.stats=s=>{const o={},g=i=>o[i]||(o[i]={laga:0,gol:0,kuning:0,merah:0,cs:0});
  s.matches.filter(m=>m.hs!=null).forEach(m=>{
    const sd=PT.side(m),L=(m.lineup||{})[sd]||{},ga=sd==="home"?m.as:m.hs;
    (L.start||[]).forEach(p=>{if(!p.pid)return;g(p.pid).laga++;if(ga===0&&p.pos==="GK")g(p.pid).cs++});
    (L.subs||[]).forEach(p=>{if(p.pid&&p.masuk)g(p.pid).laga++});
    (m.events||[]).forEach(e=>{if(e.team===sd&&e.pid&&["gol","kuning","merah"].includes(e.type))g(e.pid)[e.type]++})});
  return o};
PT.klasemen=r=>`<table class="tbl"><tr><th>#</th><th>Tim</th><th>M</th><th>M</th><th>S</th><th>K</th><th>GM</th><th>GK</th><th>Poin</th></tr>${
  r.map((x,i)=>`<tr${x.tim===PT.CLUB?' style="font-weight:700;background:#fff7d6"':""}><td>${i+1}</td><td>${x.tim}</td><td>${x.m}</td><td>${x.mn}</td><td>${x.s}</td><td>${x.k}</td><td>${x.gm}</td><td>${x.gk}</td><td>${x.poin}</td></tr>`).join("")}</table>`;
PT.matchList=(ms,sid,link)=>ms.length?ms.map(m=>{
  const sk=m.hs==null?m.time:`${m.hs} - ${m.as}`,
  t=`<span>${m.home}</span><span class="sk">${sk}</span><span>${m.away}</span><small>${PT.tgl(m.date)} · ${m.venue}</small>`;
  return link?`<a class="match" href="match.html?s=${encodeURIComponent(sid)}&id=${m.id}">${t}</a>`:`<div class="match">${t}</div>`}).join(""):'<p class="note">Belum ada data.</p>';
PT.players=(s,sid)=>{const order=["GK","DF","MF","FW"];
  return order.map(k=>{const l=s.pemain.filter(p=>p.pos===k).sort((a,b)=>a.no-b.no);
    return l.length?`<h2>${PT.POS[k]}</h2><div class="grid">${l.map(p=>`<a class="card" href="player.html?id=${p.id}&s=${encodeURIComponent(sid)}"><div class="foto">${p.foto?`<img src="${p.foto}" alt="" onerror="this.remove()">`:""}</div><p><span class="no">${p.no}</span>${p.nama}</p></a>`).join("")}</div>`:""}).join("")};
PT.statsView=(el,s)=>{const st=PT.stats(s),
  T={"Penampilan + gol":[["laga","Laga"],["gol","Gol"]],"Gol":[["gol","Gol"],["laga","Laga"]],"Clean sheet":[["cs","Clean sheet"],["laga","Laga"]],"Kartu":[["kuning","Kuning"],["merah","Merah"]]};
  let tab="Penampilan + gol",key="laga",dir=-1;
  const draw=()=>{const cols=T[tab];
    let rows=s.pemain.map(p=>({p,...{laga:0,gol:0,kuning:0,merah:0,cs:0},...(st[p.id]||{})}));
    if(tab==="Clean sheet")rows=rows.filter(r=>r.p.pos==="GK");
    rows.sort((a,b)=>dir*(a[key]-b[key])||a.p.nama.localeCompare(b.p.nama));
    el.innerHTML=`<div class="tabs">${Object.keys(T).map(t=>`<button data-t="${t}" class="${t===tab?"on":""}">${t}</button>`).join("")}</div>
    <table class="tbl"><tr><th>Pemain</th>${cols.map(c=>`<th><button class="sort" data-k="${c[0]}">${c[1]}${key===c[0]?(dir<0?" ▼":" ▲"):""}</button></th>`).join("")}</tr>${
    rows.map(r=>`<tr><td><a href="player.html?id=${r.p.id}&s=${encodeURIComponent(s.id)}">${r.p.no}. ${r.p.nama}</a></td>${cols.map(c=>`<td>${r[c[0]]}</td>`).join("")}</tr>`).join("")}</table>`;
    el.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{tab=b.dataset.t;key=T[tab][0][0];dir=-1;draw()});
    el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{dir=key===b.dataset.k?-dir:-1;key=b.dataset.k;draw()})};
  draw()};
