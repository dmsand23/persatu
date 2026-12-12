(async()=>{
const app=$("#app"),E=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),
f=i=>$("#"+i).value,T=()=>$("#tb"),
inp=(i,l,t="text",v="")=>`<label>${l}<input id="${i}" type="${t}" value="${E(v)}"></label>`;
PT.nocache=true;
let pw=sessionStorage.getItem("pw")||"";
const fotoF=(i,l,v="")=>`<label>${l}<input id="${i}" type="text" value="${E(v)}" placeholder="Tempel link gambar, atau pilih dari folder assets di bawah"></label><div class="ap" data-for="${i}" style="border:2px dashed #b9c1d0;padding:.8rem;margin:.3rem 0 .6rem;text-align:center;color:#5b6479;font-size:.85rem">Seret file dari folder <b>assets</b> ke sini<br><button type="button" class="btn s" data-pick="1" style="margin-top:.5rem">Pilih dari daftar assets</button></div>${v?`<img class="pv" src="${E(v)}" alt="">`:""}`;
const post=async(k,v)=>{const r=await fetch("/api/db",{method:"POST",headers:{"content-type":"application/json","x-admin":pw},body:JSON.stringify({k,v})});
  if(r.status===401)throw new Error("Password salah");
  if(!r.ok)throw new Error("Gagal ("+r.status+"). Cek koneksi database di Vercel.");
  if(k!=="ping")try{localStorage.setItem("ptbust",Date.now())}catch(e){}};
const toast=(t,bad)=>{const m=$("#msg");if(m){m.textContent=t;m.style.color=bad?"#b00020":"#0a7a2f";m.style.fontWeight=700}};
const login=()=>{app.innerHTML='<h1>Admin</h1><div class="box"><input id="pw" type="password" placeholder="Password admin"><button class="btn" id="go">Masuk</button><p id="err" class="note"></p></div>';
  $("#go").onclick=async()=>{pw=f("pw");try{await post("ping",1);sessionStorage.setItem("pw",pw);start()}catch(e){$("#err").textContent=e.message}}};

async function start(){
const meta=await PT.meta(),B=await PT.get("berita","data/berita.json");B.berita=B.berita||[];let K={};try{K=await PT.get("klub","data/klub.json")}catch(e){}
const setF=(id,n)=>{$("#"+id).value="/assets/"+encodeURIComponent(n);toast("Dipilih: /assets/"+n+" (klik tombol simpan/tambah untuk menerapkan)")},
zone=e=>e.target.closest?e.target.closest(".ap"):null,
pick=async b=>{const box=b.closest(".ap");let l=box.querySelector(".al");if(l){l.remove();return}
  l=document.createElement("div");l.className="al";l.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:.5rem;margin-top:.6rem;max-height:260px;overflow:auto";l.textContent="Memuat...";box.appendChild(l);
  try{const r=await fetch("/api/assets",{cache:"no-store"});if(!r.ok)throw 0;const j=await r.json();
    l.innerHTML=j.files.length?j.files.map(n=>`<button type="button" data-set="${E(n)}" data-for="${box.dataset.for}" style="background:#fff;border:1px solid #d5dae5;padding:.3rem;cursor:pointer;font-size:.7rem;color:#5b6479;overflow:hidden"><img src="/assets/${encodeURIComponent(n)}" alt="" style="width:100%;height:70px;object-fit:contain;display:block;background:#eee">${E(n)}</button>`).join(""):"Folder assets masih kosong"}
  catch(x){l.textContent="Daftar tidak bisa dimuat. Seret file ke kotak di atas saja."}};
app.addEventListener("click",e=>{const b=e.target.closest("[data-pick],[data-set]");if(!b)return;if(b.dataset.pick!==undefined)pick(b);else setF(b.dataset.for,b.dataset.set)});
app.addEventListener("dragover",e=>{e.preventDefault();const z=zone(e);if(z)z.style.background="#eef5ee"});
app.addEventListener("dragleave",e=>{const z=zone(e);if(z)z.style.background=""});
app.addEventListener("drop",async e=>{e.preventDefault();const z=zone(e);if(!z)return;z.style.background="";const fl=e.dataTransfer.files[0];if(!fl)return;
  if(!/\.(png|jpe?g|webp|gif|svg)$/i.test(fl.name))return toast("Format harus PNG, JPG, WEBP, GIF, atau SVG",1);
  setF(z.dataset.for,fl.name);
  try{const r=await fetch("/assets/"+encodeURIComponent(fl.name),{method:"HEAD",cache:"no-store"});if(!r.ok)toast("File "+fl.name+" belum ada di folder assets situs. Upload dulu ke GitHub, tunggu deploy selesai.",1)}catch(x){}});
let sid=meta.aktif,S=await PT.season(sid),tab="Berita",ed=null,EV=[];
const BL=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],op=new Set(),
bindOp=()=>T().querySelectorAll("details[data-o]").forEach(d=>d.ontoggle=()=>{d.open?op.add(d.dataset.o):op.delete(d.dataset.o)});
document.head.insertAdjacentHTML("beforeend","<style>details.ar{border:1px solid var(--garis);background:#fff;margin:.4rem 0}details.ar>summary{cursor:pointer;padding:.6rem .8rem;font-weight:700;list-style:none}details.ar>summary::-webkit-details-marker{display:none}details.ar>summary::before{content:'▸ ';display:inline-block;width:1.1em}details.ar[open]>summary::before{content:'▾ '}details.ar>summary small{font-weight:400;color:#5b6479}details.ar2{margin:.3rem .6rem .6rem;background:#f7f8fb}details.ar .box{margin:.4rem .6rem}</style>");
const sk=()=>"s-"+sid.replace("/","-"),sv=async(k,v)=>{try{await post(k,v);toast("Tersimpan ✓")}catch(e){toast(e.message,1)}};
const today=()=>new Date().toISOString().slice(0,10);

const V={
Berita(){const b0=ed!==null?B.berita[ed]:{};
  const item=({b,i})=>`<div class="box"><b>${E(b.judul)}</b> <small>${b.tanggal||""}${b.jam?" "+E(b.jam):""}${b.tampil===false?" · disembunyikan":""}</small><br><button class="btn s" data-a="ed" data-i="${i}">Edit</button> <button class="btn s" data-a="tog" data-i="${i}">${b.tampil===false?"Tampilkan":"Sembunyikan"}</button> <button class="btn s" data-a="del" data-i="${i}">Hapus</button></div>`,
  arsipB=()=>{const g={};B.berita.forEach((b,i)=>{const t=b.tanggal||"",y=t.slice(0,4)||"Tanpa tanggal",m=t.slice(5,7)||"00";((g[y]=g[y]||{})[m]=g[y][m]||[]).push({b,i})});
    return Object.keys(g).sort().reverse().map(y=>{const ms=Object.keys(g[y]).sort().reverse(),n=ms.reduce((t,m)=>t+g[y][m].length,0);
      return `<details class="ar" data-o="${y}" ${op.has(y)?"open":""}><summary>${E(y)} <small>(${n} berita)</small></summary>${ms.map(m=>`<details class="ar ar2" data-o="${y}-${m}" ${op.has(y+"-"+m)?"open":""}><summary>${BL[+m-1]||"Tanpa bulan"} <small>(${g[y][m].length})</small></summary>${g[y][m].sort((a,c)=>((c.b.tanggal||"")+(c.b.jam||"")).localeCompare((a.b.tanggal||"")+(a.b.jam||""))).map(item).join("")}</details>`).join("")}</details>`}).join("")||'<p class="note">Belum ada berita.</p>'};
  T().innerHTML=`${ed!==null?"":`<label><input type="checkbox" id="bt" ${B.tampil!==false?"checked":""}> Tampilkan berita di Beranda (5 terbaru otomatis)</label>`}
  <div class="box"><h3>${ed!==null?"Edit":"Tambah"} berita</h3>${inp("bj","Judul","text",b0.judul||"")}${inp("bd","Tanggal","date",b0.tanggal||today())}${inp("bw","Jam publikasi (opsional, boleh dikosongkan)","time",b0.jam||"")}
  <label>Ringkasan (singkat, tampil di daftar berita &amp; Beranda)<textarea id="br">${E(b0.ringkas||"")}</textarea></label>
  <label>Isi berita (tampil saat berita dibuka)<textarea id="bi" style="min-height:16rem">${E(b0.isi||"")}</textarea></label>
  <p class="note" style="margin-top:0">Penulisan: &lt;b&gt;teks&lt;/b&gt; atau '''teks''' = <b>tebal</b> · &lt;i&gt;teks&lt;/i&gt; atau ''teks'' = <i>miring</i> · awal baris <b>#</b> = judul bagian · <b>##</b> = daftar nomor · <b>*</b> = daftar titik · baris kosong = paragraf baru.</p>
  ${inp("bl","Link sumber (opsional)","text",b0.link||"")}${fotoF("bg","Gambar (opsional)",b0.gambar||"")}<button class="btn" id="ba">${ed!==null?"Update":"Tambah"}</button>${ed!==null?' <button class="btn s" id="bc">Batal</button>':""}</div>
  ${ed!==null?"":`<h3>Arsip berita</h3>${arsipB()}<button class="btn" id="sv">Simpan berita</button>`}`;
  bindOp();
  if(ed===null){$("#bt").onchange=e=>B.tampil=e.target.checked;$("#sv").onclick=()=>sv("berita",B)}
  $("#ba").onclick=()=>{if(!f("bj").trim())return toast("Judul wajib diisi",1);
    const was=ed!==null,o={...(was?B.berita[ed]:{}),judul:f("bj").trim(),tanggal:f("bd"),jam:f("bw"),ringkas:PT.zw(f("br")),isi:PT.zw(f("bi")),link:f("bl"),gambar:f("bg"),tampil:was?B.berita[ed].tampil!==false:true};
    was?B.berita[ed]=o:B.berita.unshift(o);
    op.add(f("bd").slice(0,4));op.add(f("bd").slice(0,4)+"-"+f("bd").slice(5,7));ed=null;draw();
    toast(was?"Berita diperbarui. Tekan 'Simpan berita' agar tampil di situs.":"Berita ditambahkan. Tekan 'Simpan berita' agar tampil di situs.")};
  T().onclick=e=>{const d=e.target.dataset,i=+d.i;
    if(e.target.id==="bc"){ed=null;draw();return}
    if(d.a==="ed"){ed=i;draw();window.scrollTo(0,0);return}
    if(d.a==="tog"){B.berita[i].tampil=B.berita[i].tampil===false;draw()}
    if(d.a==="del"&&confirm("Hapus berita ini?")){B.berita.splice(i,1);draw()}}},

Klub(){const names=Object.keys(K),ND="Belum ada daerah",kd=n=>(K[n].daerah||"").trim(),g={};
  names.forEach(n=>{(g[kd(n)||ND]=g[kd(n)||ND]||[]).push(n)});
  const ds=Object.keys(g).sort((a,b)=>a===ND?1:b===ND?-1:a.localeCompare(b,"id")),
  item=n=>`<div class="box row"><span>${K[n].logo?`<img class="pv" style="display:inline;vertical-align:middle;margin:0 .5rem 0 0" src="${E(K[n].logo)}" alt="">`:""}${E(n)}${K[n].website?` <small>· ${E(K[n].website)}</small>`:""}</span><span><button class="btn s" data-a="ed" data-n="${E(n)}">Edit</button> <button class="btn s" data-a="del" data-n="${E(n)}">Hapus</button></span></div>`,
  arsipK=ds.map(d=>`<details class="ar" data-o="k:${E(d)}" ${op.has("k:"+d)?"open":""}><summary>${E(d)} <small>(${g[d].length} klub)</small></summary>${g[d].sort((a,b)=>a.localeCompare(b,"id")).map(item).join("")}</details>`).join("")||'<p class="note">Belum ada klub.</p>',
  E0=ed?K[ed]||{}:{};
  T().innerHTML=`<div class="box"><h3>${ed?"Edit":"Tambah"} klub</h3>${inp("kn","Nama klub","text",ed||"")}${inp("kd","Daerah (untuk pengelompokan, contoh: Tuban)","text",E0.daerah||"")}${inp("kw","Website klub (opsional, contoh: https://namaklub.com)","text",E0.website||"")}${fotoF("kl","Logo",E0.logo)}<button class="btn" id="ka">${ed?"Update":"Tambah"}</button>${ed?' <button class="btn s" id="kc">Batal</button>':""}</div>
  <p class="note">Logo dipakai di klasemen, jadwal, dan halaman pertandingan. Logo Persatu Tuban otomatis memakai assets/logo.png. Di klasemen, klik nama klub akan membuka website klub (jika diisi).</p>
  ${arsipK}
  <button class="btn" id="sv">Simpan klub</button>`;
  bindOp();
  $("#ka").onclick=()=>{const n=f("kn").trim();if(!n)return toast("Nama klub wajib diisi",1);if(ed&&ed!==n)delete K[ed];K[n]={logo:f("kl"),daerah:f("kd").trim(),website:f("kw").trim()};op.add("k:"+(f("kd").trim()||ND));ed=null;draw()};
  T().onclick=e=>{const d=e.target.dataset;if(d.a==="ed"){ed=d.n;op.add("k:"+(kd(ed)||ND));draw();window.scrollTo(0,0)}if(d.a==="del"&&confirm("Hapus klub ini?")){delete K[d.n];draw()}if(e.target.id==="kc"){ed=null;draw()}};
  $("#sv").onclick=()=>sv("klub",K)},

Pemain(){const P=S.pemain,p=ed!==null?P[ed]:{};
  T().innerHTML=`<div class="box"><h3>${ed!==null?"Edit":"Tambah"} pemain</h3>
  <label>No punggung (angka, atau inisial jika nomor belum pasti, misal AB)<input id="pn" type="text" maxlength="4" value="${E(p.no)}"></label>${inp("pm","Nama panggilan (tampil di daftar)","text",p.nama)}${inp("pl","Nama lengkap","text",p.lengkap)}
  <label>Posisi<select id="pp">${Object.entries(PT.POS).map(([k,v])=>`<option value="${k}" ${p.pos===k?"selected":""}>${v}</option>`).join("")}</select></label>
  ${fotoF("pf","Foto",p.foto)}${inp("pt","Tempat lahir (opsional)","text",p.tempat)}${inp("pb","Tanggal lahir (opsional)","date",p.lahir)}${inp("ph","Tinggi cm (opsional)","number",p.tinggi)}${inp("pwb","Berat kg (opsional)","number",p.berat)}
  <button class="btn" id="pa">${ed!==null?"Update":"Tambah"}</button>${ed!==null?' <button class="btn s" id="pc">Batal</button>':""}</div>
  ${ed!==null?"":`${inp("pr","Data pemain per","date",S.pemainPer)}
  ${P.map((x,i)=>({x,i})).sort((a,b)=>PT.byNo(a.x,b.x)).map(({x,i})=>`<div class="box"><b>${x.no}</b> ${E(x.nama)} <small>${PT.POS[x.pos]}</small> <button class="btn s" data-a="ed" data-i="${i}">Edit</button> <button class="btn s" data-a="del" data-i="${i}">Hapus</button></div>`).join("")}
  <button class="btn" id="sv">Simpan pemain</button>`}`;
  $("#pa").onclick=()=>{if(!f("pm")||!f("pn").trim())return toast("No punggung dan nama wajib diisi",1);
    const o={id:p.id||"p"+Date.now().toString(36),no:/^\d+$/.test(f("pn").trim())?+f("pn"):f("pn").trim().toUpperCase(),nama:f("pm"),lengkap:f("pl")||f("pm"),pos:f("pp"),foto:f("pf"),tempat:f("pt"),lahir:f("pb")};
    if(f("ph"))o.tinggi=+f("ph");if(f("pwb"))o.berat=+f("pwb");
    const was=ed!==null;ed!==null?P[ed]=o:P.push(o);ed=null;draw();toast(was?"Pemain diperbarui. Tekan 'Simpan pemain' agar tampil di situs.":"Pemain ditambahkan. Tekan 'Simpan pemain' agar tampil di situs.")};
  T().onclick=e=>{const d=e.target.dataset;if(d.a==="ed"){ed=+d.i;draw();window.scrollTo(0,0)}if(d.a==="del"&&confirm("Hapus pemain ini?")){P.splice(+d.i,1);draw()}if(e.target.id==="pc"){ed=null;draw()}};
  if(ed===null)$("#sv").onclick=()=>{S.pemainPer=f("pr");sv(sk(),S)}},

Jadwal(){
  if(ed===null){
    T().innerHTML=`<button class="btn" data-a="new">+ Tambah pertandingan</button>${S.matches.map((m,i)=>({m,i})).sort((a,b)=>b.m.date.localeCompare(a.m.date)).map(({m,i})=>`<div class="box">${m.date} · ${E(m.home)} ${m.hs==null?"vs":m.hs+" - "+m.as} ${E(m.away)}<br><button class="btn s" data-a="ed" data-i="${i}">Edit / isi hasil</button> <button class="btn s" data-a="del" data-i="${i}">Hapus</button></div>`).join("")}<br><button class="btn" id="sv">Simpan jadwal</button>`;
    T().onclick=e=>{const d=e.target.dataset;
      if(d.a==="new"){ed=-1;EV=[];draw()}
      if(d.a==="ed"){ed=+d.i;const m=S.matches[ed];EV=(m.events||[]).map(x=>({...x,team:x.team===(m.home===PT.CLUB?"home":"away")?"kita":"lawan"}));draw()}
      if(d.a==="del"&&confirm("Hapus pertandingan ini?")){S.matches.splice(+d.i,1);draw()}};
    $("#sv").onclick=()=>sv(sk(),S);return}
  const m=ed>=0?S.matches[ed]:{},us=m.home?m.home===PT.CLUB:true,sd=us?"home":"away",od=us?"away":"home",
  R=S.pemain.slice().sort(PT.byNo),ro=R.map(p=>`<option value="${p.id}">${p.no} ${E(p.nama)}</option>`).join(""),
  L=m.lineup||{},mine=L[sd]||{},th=L[od]||{},ids=a=>(a||[]).map(x=>x.pid),
  lines=a=>(a||[]).map(x=>`${x.pos?x.pos+" ":""}${x.no??""} ${x.nama}`.trim()).join("\n"),PL=m.pelatih||{},FM=m.formasi||{},FL=["4-4-2","4-3-3","4-2-3-1","4-1-4-1","4-5-1","4-4-1-1","4-3-2-1","3-5-2","3-4-3","3-4-1-2","5-3-2","5-4-1"],fo=v=>`<option value="">— belum dipilih —</option>${(v&&!FL.includes(v)?[v].concat(FL):FL).map(z=>`<option ${z===v?"selected":""}>${z}</option>`).join("")}<option value="__manual">Manual (ketik sendiri)…</option>`,fmi=i=>`<input id="${i}" placeholder="Ketik formasi, mis. 4-1-2-1-2" style="display:none">`,SUBP={GK:[],DF:[["RWB","Bek sayap kanan"],["RB","Bek kanan"],["RCB","Bek tengah kanan"],["CB","Bek tengah"],["SW","Sweeper"],["LCB","Bek tengah kiri"],["LB","Bek kiri"],["LWB","Bek sayap kiri"]],MF:[["RDM","Gel. bertahan kanan"],["DM","Gelandang bertahan"],["LDM","Gel. bertahan kiri"],["RM","Gelandang kanan"],["RCM","Gel. tengah kanan"],["CM","Gelandang tengah"],["LCM","Gel. tengah kiri"],["LM","Gelandang kiri"],["RAM","Gel. serang kanan"],["AM","Gelandang serang"],["LAM","Gel. serang kiri"]],FW:[["RW","Winger kanan"],["SS","Second striker"],["RCF","Centre forward kanan"],["CF","Centre forward"],["LCF","Centre forward kiri"],["RST","Striker kanan"],["ST","Striker"],["LST","Striker kiri"],["LW","Winger kiri"]]},
  ORD=["RWB","RB","RCB","SW","CB","LCB","LB","LWB","RDM","DM","LDM","RM","RCM","CM","LCM","LM","RAM","AM","LAM","SS","RW","RCF","RST","CF","ST","LCF","LST","LW"],PR={GK:0,DF:1,MF:2,FW:3},
  ski=x=>(PR[x.pos]??9)*100+(ORD.indexOf(x.sub)<0?99:ORD.indexOf(x.sub)),
  ordr=a=>a.map((x,i)=>[x,i]).sort((p,q)=>ski(p[0])-ski(q[0])||p[1]-q[1]).map(z=>z[0]),
  so=(ps,v)=>(SUBP[ps]||[]).length?`<option value="">— sub posisi —</option>`+SUBP[ps].map(([k,l])=>`<option value="${k}" ${k===v?"selected":""}>${k} · ${l}</option>`).join(""):`<option value="">—</option>`,
  rp=v=>`<option value="">— pilih pemain —</option>`+R.map(p=>`<option value="${p.id}" ${p.id===v?"selected":""}>${p.no} ${E(p.nama)}</option>`).join(""),
  sr=(i,x)=>{const pp=R.find(z=>z.id===x.pid)||{},ps=x.pos||pp.pos||"GK";return `<div class="row" data-sr style="flex-wrap:wrap;border-top:1px solid var(--garis);padding-top:.5rem"><b style="width:1.6rem">${i+1}</b><select data-f="p" style="flex:1;min-width:11rem">${rp(x.pid)}</select><select data-f="pos">${Object.keys(PT.POS).map(k=>`<option value="${k}" ${k===ps?"selected":""}>${k}</option>`).join("")}</select><select data-f="sub" style="min-width:9rem">${so(ps,x.sub)}</select><label style="margin:0;white-space:nowrap"><input type="checkbox" data-f="k" style="width:auto;margin:0 .2rem 0 0" ${x.kapten?"checked":""}>Kapten</label></div>`},
  sb=x=>`<div class="row" data-sb style="margin-bottom:.3rem"><select data-f="p" style="flex:1;width:auto">${rp(x)}</select><button class="btn s" data-x type="button">x</button></div>`,
  stx=(m.statistik||[]).map(z=>`${z.n}: ${us?z.h:z.a}-${us?z.a:z.h}`).join("\n");
  T().innerHTML=`<div class="box"><h3>${ed>=0?"Edit":"Tambah"} pertandingan</h3>
  ${inp("md","Tanggal","date",m.date)}<label>Penanda laga<select id="rj">${["","Pekan","Hari pertandingan","Babak","Leg"].map(z=>`<option value="${z}" ${(m.ronde||{}).j===z?"selected":""}>${z||"— tidak ada —"}</option>`).join("")}</select></label>${inp("rv","Isi penanda (contoh: 12, atau Perempat final)","text",(m.ronde||{}).v)}${inp("mt","Jam kick off","time",m.time)}${inp("mv","Venue","text",m.venue)}<label>Nama lawan (logo diatur di tab Klub)<input id="ml" list="dl" value="${E(m.home?(us?m.away:m.home):"")}"></label>
  <label>Persatu Tuban main di<select id="mk"><option value="home" ${us?"selected":""}>Kandang</option><option value="away" ${!us?"selected":""}>Tandang</option></select></label>
  ${inp("mh","Skor tim kandang (kosongkan jika belum main)","number",m.hs)}${inp("ma","Skor tim tandang","number",m.as)}${inp("mr","Link match report (opsional)","text",m.report)}${inp("mkp","Nama kompetisi (opsional)","text",m.kompetisi)}${inp("mpl","Pelatih Persatu","text",PL[sd])}${inp("mpo","Pelatih lawan","text",PL[od])}
  <label>Perangkat pertandingan (satu per baris, contoh: Wasit: Nama)<textarea id="mp">${E(Object.entries(m.perangkat||{}).map(([k,v])=>k+": "+v).join("\n"))}</textarea></label></div>
  <div class="box"><h3>Statistik laga (opsional)</h3><label>Satu per baris: Nama: nilai Persatu-nilai lawan (contoh: Penguasaan bola: 55-45)<textarea id="mst">${E(stx)}</textarea></label></div>
  <div class="box"><h3>Kejadian</h3>
  <label>Jenis<select id="et"><option value="gol">Gol</option><option value="kuning">Kartu kuning</option><option value="merah">Kartu merah</option><option value="ganti">Pergantian</option></select></label>
  <label>Tim<select id="ek"><option value="kita">Persatu</option><option value="lawan">Lawan</option></select></label>
  ${inp("em","Menit","number")}<label>Pemain Persatu (yang masuk, jika pergantian)<select id="ep"><option value="">-</option>${ro}</select></label>
  ${inp("en","Nama pemain lawan (jika tim lawan)")}${inp("ex","Assist (gol) / pemain keluar (pergantian)")}
  <button class="btn s" id="ea">Tambah kejadian</button><div id="evl"></div></div>
  <div class="box"><h3>Line-up Persatu</h3><label>Formasi Persatu<select id="fp">${fo(FM[sd])}</select></label>${fmi("fpm")}<small>Urutan otomatis dari belakang, kanan → kiri (GK, bek, gelandang, penyerang) saat disimpan. Pilih 11 starter: pemain, posisi, dan sub posisi (otomatis mengikuti data pemain, bisa diubah untuk laga ini). Jumlah posisi harus cocok dengan formasi (contoh 4-3-3: 1 GK, 4 DF, 3 MF, 3 FW).</small>
  <button class="btn s" id="sord" type="button">Urutkan: belakang → depan, kanan → kiri</button><div id="lus">${Array.from({length:11},(_,i)=>sr(i,ordr(mine.start||[])[i]||{})).join("")}</div></div>
  <div class="box"><h3>Cadangan Persatu</h3><div id="subs">${(()=>{const e=(mine.subs||[]).map(x=>x.pid),n=Math.min(12,Math.max(5,e.length));return Array.from({length:n},(_,i)=>sb(e[i])).join("")})()}</div><button class="btn s" id="sba" type="button">+ Tambah cadangan</button> <small id="sbc"></small></div>
  <div class="box"><h3>Line-up lawan</h3><label>Formasi lawan<select id="fl">${fo(FM[od])}</select></label>${fmi("flm")}<label>Starter (satu per baris: no nama; boleh diawali posisi GK/DF/MF/FW, contoh: DF 5 Budi)<textarea id="ls">${E(lines(th.start))}</textarea></label><label>Cadangan<textarea id="lc">${E(lines(th.subs))}</textarea></label></div>
  <button class="btn" id="msv">Terapkan pertandingan</button> <button class="btn s" id="mc">Batal</button>`;
  const ic={gol:"⚽",kuning:"🟨",merah:"🟥",ganti:"🔁"},
  evl=()=>{$("#evl").innerHTML=EV.map((e,i)=>({e,i})).sort((a,b)=>a.e.min-b.e.min).map(({e,i})=>`<div>${e.min}' ${ic[e.type]} ${e.team==="kita"?"Persatu":"Lawan"}: ${E(e.nama||e.masuk)}${e.assist?" (assist "+E(e.assist)+")":""}${e.keluar?" (keluar "+E(e.keluar)+")":""} <button class="btn s" data-d="${i}">x</button></div>`).join("")||"<small>Belum ada</small>"};
  evl();
  $("#evl").onclick=e=>{if(e.target.dataset.d!=null){EV.splice(+e.target.dataset.d,1);evl()}};
  $("#ea").onclick=()=>{const t=f("et"),k=f("ek"),r=R.find(x=>x.id===f("ep"));
    if(f("em")==="")return toast("Isi menit",1);
    const nm=k==="kita"&&r?r.nama:f("en");if(!nm)return toast("Pilih / isi nama pemain",1);
    const e={min:+f("em"),type:t,team:k};if(k==="kita"&&r)e.pid=r.id;
    if(t==="ganti"){e.masuk=nm;e.keluar=f("ex")}else{e.nama=nm;if(t==="gol"&&f("ex"))e.assist=f("ex")}
    EV.push(e);evl();toast("")};
  $("#lus").onchange=e=>{const r=e.target.closest("[data-sr]");if(!r)return;const t=e.target.dataset.f,q=k=>r.querySelector(`[data-f=${k}]`);
    if(t==="p"){const p=R.find(z=>z.id===e.target.value);if(p)q("pos").value=p.pos}
    if(t==="p"||t==="pos")q("sub").innerHTML=so(q("pos").value,"")};
  const sbn=()=>{const n=document.querySelectorAll("[data-sb]").length;$("#sba").style.display=n>=12?"none":"";$("#sbc").textContent=n+" / 12"};sbn();
  $("#sba").onclick=()=>{if(document.querySelectorAll("[data-sb]").length<12)$("#subs").insertAdjacentHTML("beforeend",sb());sbn()};
  $("#subs").onclick=e=>{if(e.target.dataset.x!=null){e.target.closest("[data-sb]").remove();sbn()}};
  [["fp","fpm"],["fl","flm"]].forEach(([a,b])=>$("#"+a).onchange=()=>{$("#"+b).style.display=$("#"+a).value==="__manual"?"":"none"});
  $("#sord").onclick=()=>{const a=[...document.querySelectorAll("[data-sr]")].map(r=>{const q=k=>r.querySelector(`[data-f=${k}]`);return q("p").value?{pid:q("p").value,pos:q("pos").value,sub:q("sub").value,kapten:q("k").checked}:null}).filter(Boolean),b=ordr(a);$("#lus").innerHTML=Array.from({length:11},(_,i)=>sr(i,b[i]||{})).join("")};
  $("#mc").onclick=()=>{ed=null;draw()};
  $("#msv").onclick=()=>{if(!f("md")||!f("ml"))return toast("Tanggal dan lawan wajib diisi",1);
    const kand=f("mk")==="home",s=kand?"home":"away",o2=kand?"away":"home",lw=f("ml"),per={};
    f("mp").split("\n").forEach(l=>{const i=l.indexOf(":");if(i>0)per[l.slice(0,i).trim()]=l.slice(i+1).trim()});
    const ST0=[...document.querySelectorAll("[data-sr]")].map(r=>{const q=k=>r.querySelector(`[data-f=${k}]`),p=R.find(z=>z.id===q("p").value);if(!p)return null;const o={no:p.no,nama:p.nama,pid:p.id,pos:q("pos").value};if(q("sub").value)o.sub=q("sub").value;if(q("k").checked)o.kapten=true;return o}).filter(Boolean),
    ST=ordr(ST0),
    SB=[...document.querySelectorAll("[data-sb] select")].map(z=>R.find(p=>p.id===z.value)).filter(Boolean).map(p=>({no:p.no,nama:p.nama,pid:p.id,pos:p.pos,masuk:EV.some(e=>e.type==="ganti"&&e.team==="kita"&&e.pid===p.id)})),
    ln=t=>f(t).split("\n").map(x=>x.trim()).filter(Boolean).map(x=>{const y=x.match(/^(?:(GK|DF|MF|FW)\s+)?(?:(\d+)\s+)?(.+)$/i),o={nama:y[3]};if(y[2])o.no=+y[2];if(y[1])o.pos=y[1].toUpperCase();return o});
    const fv=i=>f(i)==="__manual"?f(i+"m").replace(/\s+/g,""):f(i),fmt=v=>!v||(/^[1-9](-[1-9]){1,5}$/.test(v)&&v.split("-").reduce((a,b)=>a+ +b,0)===10),fP=fv("fp"),fL=fv("fl"),
    chk=(a,fm,nmT)=>{if(!fm||!a.length)return"";if(a.length!==11)return nmT+": formasi "+fm+" butuh 11 starter (sekarang "+a.length+")";
      if(a.some(x=>!x.pos))return"";const F=fm.split("-").map(Number),n=k=>a.filter(x=>x.pos===k).length,lo=F[F.length-1],hi=lo+(F.length>3?F[F.length-2]:0);
      return n("DF")!==F[0]||n("FW")<lo||n("FW")>hi||n("GK")!==1?nmT+": formasi "+fm+" butuh 1 GK, "+F[0]+" DF, "+(lo===hi?lo:lo+"–"+hi)+" FW, sisanya MF (sekarang "+n("GK")+" GK, "+n("DF")+" DF, "+n("MF")+" MF, "+n("FW")+" FW)":""},
    ids2=ST.concat(SB).map(x=>x.pid),
    er=(!fmt(fP)||!fmt(fL)?"Format formasi salah: pisahkan dengan tanda -, jumlah harus 10 (mis. 4-1-2-1-2)":"")||(ST.length&&ST.length!==11?"Starter harus 11 pemain (sekarang "+ST.length+")":"")||(new Set(ids2).size!==ids2.length?"Ada pemain yang dipilih dua kali (starter/cadangan)":"")||(ST.filter(x=>x.kapten).length>1?"Kapten hanya boleh satu":"")||(ST.length&&ST.filter(x=>x.pos==="GK").length!==1?"Starter harus punya tepat 1 GK":"")||chk(ST,fP,"Persatu")||chk(ln("ls"),fL,"Lawan");
    if(er)return toast(er,1);
    const o={id:ed>=0?S.matches[ed].id:Math.max(0,...S.matches.map(x=>x.id))+1,date:f("md"),time:f("mt"),home:kand?PT.CLUB:lw,away:kand?lw:PT.CLUB,venue:f("mv"),
      hs:f("mh")===""?null:+f("mh"),as:f("ma")===""?null:+f("ma"),perangkat:per,
      events:EV.map(e=>({...e,team:e.team==="kita"?s:o2})),
      lineup:{[s]:{start:ST,subs:SB},[o2]:{start:ln("ls"),subs:ln("lc")}}};
    if(f("mr"))o.report=f("mr");if(f("mkp"))o.kompetisi=f("mkp");if(f("rj")&&f("rv"))o.ronde={j:f("rj"),v:f("rv")};
    const pel={};if(f("mpl"))pel[s]=f("mpl");if(f("mpo"))pel[o2]=f("mpo");if(Object.keys(pel).length)o.pelatih=pel;
    const frm={};if(fP)frm[s]=fP;if(fL)frm[o2]=fL;if(Object.keys(frm).length)o.formasi=frm;
    const stt=f("mst").split("\n").map(l=>{const i=l.lastIndexOf(":");if(i<1)return null;const v=l.slice(i+1).split("-").map(parseFloat);if(v.length<2||v.some(isNaN))return null;return{n:l.slice(0,i).trim(),h:kand?v[0]:v[1],a:kand?v[1]:v[0]}}).filter(Boolean);if(stt.length)o.statistik=stt;
    ed>=0?S.matches[ed]=o:S.matches.push(o);ed=null;draw();toast("Diterapkan. Tekan 'Simpan jadwal' agar tampil di situs.")}},

Klasemen(){const KL=PT.kl(S);S.klasemen=KL;
  T().innerHTML=`${KL.map((t,ti)=>`<div class="box" data-ti="${ti}"><label>Nama klasemen (opsional, contoh: Grup A / Putaran 1)<input data-n value="${E(t.nama)}"></label><div style="overflow-x:auto"><table class="tbl"><tr><th>Klub</th><th>M</th><th>S</th><th>K</th><th>MG</th><th>KG</th><th></th></tr>${t.baris.map((x,i)=>`<tr data-r="${i}"><td><input list="dl" value="${E(x.tim)}"></td>${["mn","s","k","gm","gk"].map(c=>`<td><input type="number" value="${x[c]}"></td>`).join("")}<td><button class="btn s" data-a="dr" data-bt="${ti}" data-i="${i}">x</button></td></tr>`).join("")}</table></div>
  <button class="btn s" data-a="at" data-bt="${ti}">+ Klub</button> <button class="btn s" data-a="dt" data-bt="${ti}">Hapus klasemen ini</button></div>`).join("")}
  <button class="btn s" id="kt">+ Tambah klasemen</button><p class="note">M = menang, S = seri, K = kalah, MG = memasukkan gol, KG = kemasukan gol. Main, MG–KG, dan poin dihitung otomatis.</p><button class="btn" id="sv">Hitung, urutkan &amp; simpan</button>`;
  const rd=()=>{S.klasemen=[...T().querySelectorAll("div.box[data-ti]")].map(b=>({nama:b.querySelector("[data-n]").value,baris:[...b.querySelectorAll("tr[data-r]")].map(r=>{const v=[...r.querySelectorAll("input")].map(i=>i.value),[mn,s,k,gm,gk]=v.slice(1).map(Number);return{tim:v[0],m:mn+s+k,mn,s,k,gm,gk,poin:mn*3+s}})}))};
  T().onclick=e=>{const d=e.target.dataset;
    if(d.a==="at"){rd();S.klasemen[+d.bt].baris.push({tim:"",m:0,mn:0,s:0,k:0,gm:0,gk:0,poin:0});draw()}
    if(d.a==="dr"){rd();S.klasemen[+d.bt].baris.splice(+d.i,1);draw()}
    if(d.a==="dt"&&confirm("Hapus klasemen ini?")){rd();S.klasemen.splice(+d.bt,1);draw()}
    if(e.target.id==="kt"){rd();S.klasemen.push({nama:"",baris:[]});draw()}};
  $("#sv").onclick=()=>{rd();S.klasemen.forEach(t=>t.baris.sort((a,b)=>b.poin-a.poin||(b.gm-b.gk)-(a.gm-a.gk)||b.gm-a.gm));draw();sv(sk(),S)}},

Arsip(){const N={klasemen:"Klasemen",jadwal:"Jadwal & Hasil",pertandingan:"Data pertandingan",pemain:"List pemain",statistik:"List statistik"};
  T().innerHTML=`<p>Centang bagian yang mau dipindahkan ke halaman Arsip musim ${sid}. Hilangkan centang untuk menampilkannya lagi.</p>${Object.keys(N).map(k=>`<label><input type="checkbox" data-k="${k}" ${S.arsip[k]?"checked":""}> ${N[k]}</label>`).join("")}<button class="btn" id="sv">Simpan</button>`;
  $("#sv").onclick=()=>{T().querySelectorAll("[data-k]").forEach(c=>S.arsip[c.dataset.k]=c.checked);sv(sk(),S)}},

Musim(){
  T().innerHTML=`<label>Musim yang tampil di situs<select id="ma2">${meta.musim.map(m=>`<option ${m===meta.aktif?"selected":""}>${m}</option>`).join("")}</select></label><button class="btn" id="sa">Simpan musim aktif</button>
  <div class="box"><h3>Buat musim baru</h3>${inp("nm","Contoh: 2026/2027")}<label><input type="checkbox" id="nc" checked> Salin daftar pemain dari musim ${sid}</label><button class="btn" id="nb">Buat</button></div>`;
  $("#sa").onclick=()=>{meta.aktif=f("ma2");sv("musim",meta)};
  $("#nb").onclick=async()=>{const id=f("nm").trim();
    if(!/^\d{4}\/\d{4}$/.test(id))return toast("Format harus seperti 2026/2027",1);
    if(meta.musim.includes(id))return toast("Musim itu sudah ada",1);
    const d={id,arsip:{klasemen:false,jadwal:false,pertandingan:false,pemain:false,statistik:false},pemainPer:today(),klasemen:[],pemain:$("#nc").checked?JSON.parse(JSON.stringify(S.pemain)):[],matches:[]};
    try{await post("s-"+id.replace("/","-"),d);meta.musim.unshift(id);await post("musim",meta);PT._s[id]=Promise.resolve(d);sid=id;S=d;draw();toast("Musim dibuat. Atur 'musim aktif' bila perlu.")}catch(e){toast(e.message,1)}}}
};

const draw=()=>{
  app.innerHTML=`<h1>Admin</h1><p id="msg" class="note"></p><div class="tabs">${Object.keys(V).map(t=>`<button class="${t===tab?"on":""}" data-tab="${t}">${t}</button>`).join("")}</div>
  ${["Pemain","Jadwal","Klasemen","Arsip"].includes(tab)?`<label>Musim<select id="ss">${meta.musim.map(m=>`<option ${m===sid?"selected":""}>${m}</option>`).join("")}</select></label>`:""}<datalist id="dl">${Object.keys(K).map(k=>`<option value="${E(k)}">`).join("")}</datalist><div id="tb"></div>`;
  app.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;ed=null;draw()});
  const ss=$("#ss");if(ss)ss.onchange=async()=>{sid=ss.value;S=await PT.season(sid);ed=null;draw()};
  V[tab]()};
draw()}

if(pw){try{await post("ping",1);start()}catch(e){login()}}else login();
})();
