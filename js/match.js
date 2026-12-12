(async()=>{
await PT.klub();
const a=$("#app");let s,m;
if(PT.q("id")){const m0=await PT.meta();s=await PT.season(PT.q("s")||m0.aktif);m=s.matches.find(x=>String(x.id)===PT.q("id"));if(m)history.replaceState(null,"",PT.murl(m,s.id))}
else{const sl=PT.slugUrl(),h=await PT.cari(z=>z.matches.find(x=>PT.mslug(x)===sl||PT.mslug0(x)===sl));if(h){s=h.s;m=h.r}}
if(!m){a.innerHTML="<p>Pertandingan tidak ditemukan.</p>";return}
const cu=PT.murl(m,s.id);if(location.pathname!==cu.split("?")[0])history.replaceState(null,"",cu);
document.title=m.home+" vs "+m.away+" · Persatu Tuban";
const E=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),
played=m.hs!=null,us=PT.side(m),R=Object.fromEntries(s.pemain.map(p=>[p.id,p])),
ev=(m.events||[]).slice().sort((x,y)=>x.min-y.min),
POSN={GK:"Penjaga Gawang",DF:"Belakang",MF:"Gelandang",FW:"Penyerang"},nm={home:m.home,away:m.away},
ini=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase(),
lg=n=>{const L=(PT.kc[n]||{}).logo;return L?`<img class="lgi" src="${E(L)}" alt="">`:`<div class="lg"><span>${E(ini(n))}</span></div>`},
ic={gol:"⚽",kuning:'<i class="cd y"></i>',merah:'<i class="cd r"></i>',ganti:"⇄"},
tm=t=>`<div class="tm">${lg(nm[t])}<b>${E(nm[t])}</b></div>`,
win=played?(m.hs===m.as?["SERI","d"]:((us==="home"?m.hs>m.as:m.as>m.hs)?["MENANG","w"]:["KALAH","l"])):null,
gl=t=>ev.filter(e=>e.type==="gol"&&e.team===t).map(e=>`<div><b>${e.min}'</b> ${E(e.nama)}</div>`).join(""),
cd=(n,t)=>({y:ev.some(e=>e.team===t&&e.type==="kuning"&&e.nama===n),r:ev.some(e=>e.team===t&&e.type==="merah"&&e.nama===n)}),
pl=(x,t,st)=>{const c=cd(x.nama,t);return `<div class="pl"${st?` style="${st}"`:""}><div class="av">${x.foto?`<img src="${E(x.foto)}" alt="" onerror="this.remove()">`:""}<span>${x.no??""}</span></div>${c.y?'<i class="cd y"></i>':""}${c.r?'<i class="cd r"></i>':""}${x.kapten?'<u class="cap">C</u>':""}${x.no!=null?`<em>${x.no}</em>`:""}<b>${E(x.nama)}</b></div>`},
lu=(t,rev)=>{const L=(m.lineup||{})[t]||{};if(!(L.start||[]).length&&!(L.subs||[]).length)return"";
  const S=(L.start||[]).map(x=>{const r=x.pid&&R[x.pid];return{...x,pos:x.pos||(r?r.pos:""),foto:r?r.foto:""}}),G=["GK","DF","MF","FW"],
  fm=(m.formasi||{})[t],F=fm?fm.split("-").map(Number):null,out=S.filter(x=>x.pos!=="GK"),rest=S.filter(x=>!G.includes(x.pos));let rows;const lat=x=>{const c=x.sub||"";return /^(RWB|RB|RM|RW)$/.test(c)?0:/^R/.test(c)?1:/^(LWB|LB|LM|LW)$/.test(c)?4:/^L/.test(c)?3:2},lr=x=>-lat(x),dpt=x=>{const c=x.sub||"";return x.pos==="FW"?(c==="SS"?0:/CF/.test(c)?1:2):/DM/.test(c)?0:/CM/.test(c)?1:/AM/.test(c)?3:/^[RL]M$/.test(c)?2:1.5},srt=l=>l.slice().sort((a,b)=>lr(a)-lr(b));
  if(F&&!rest.length&&F.reduce((a,b)=>a+b,0)===out.length){const o=G.slice(1).flatMap(g=>out.filter(x=>x.pos===g).sort((a,b)=>g==="DF"?0:dpt(a)-dpt(b)));let i=0;const mid=F.length-2;
    rows=[[POSN.GK,S.filter(x=>x.pos==="GK")]].concat(F.map(n=>{const l=o.slice(i,i+=n),c=k=>l.filter(x=>x.pos===k).length,ps=["DF","MF","FW"].sort((a,b)=>c(b)-c(a))[0],all=v=>l.length&&l.every(x=>(x.sub||"").includes(v));return[ps==="DF"?"Belakang":ps==="FW"?"Penyerang":all("DM")?"Gelandang Bertahan":all("AM")?"Gelandang Serang":"Gelandang",srt(l)]}))}
  else{rows=G.map(g=>[POSN[g],srt(S.filter(x=>x.pos===g))]);if(rest.length)rows.push(["Susunan pemain",rest])}
  const XM=[12,31,50,69,88],fw=x=>({RWB:1,LWB:1,RB:.4,LB:.4,SW:-1,RDM:-1,DM:-1,LDM:-1,RM:.3,LM:.3,RAM:1,AM:1,LAM:1,SS:-1,RCF:.5,CF:.5,LCF:.5,RST:.5,ST:.5,LST:.5})[x.sub]||0,dy=x=>Math.round((rev?-1:1)*fw(x)*16),
  row=(l,rv,t)=>{const ab=l.length>1&&l.every(x=>x.sub)&&new Set(l.map(lat)).size===l.length;
    return ab?`<div class="pp pz">${l.map(x=>pl(x,t,`left:${XM[rv?4-lat(x):lat(x)]}%;transform:translate(-50%,${dy(x)}px)`)).join("")}</div>`:`<div class="pp">${l.map(x=>pl(x,t,dy(x)?`transform:translateY(${dy(x)}px)`:"")).join("")}</div>`};
  const rr=rows.filter(r=>r[1].length);if(rev&&!rest.length)rr.reverse();if(!rev&&!rest.length)rr.forEach(r=>r[1]=r[1].slice().reverse());
  const CO={GK:[50,91],SW:[50,82],CB:[50,76],RCB:[67,76],LCB:[33,76],RB:[88,74],LB:[12,74],RWB:[88,62],LWB:[12,62],DM:[50,60],RDM:[67,60],LDM:[33,60],CM:[50,46],RCM:[67,46],LCM:[33,46],RM:[88,44],LM:[12,44],AM:[50,31],RAM:[67,31],LAM:[33,31],SS:[50,24],RW:[88,22],LW:[12,22],CF:[50,11],RCF:[67,11],LCF:[33,11],ST:[50,11],RST:[67,11],LST:[33,11]},
  cm=!rest.length&&S.length>1&&S.every(x=>x.pos==="GK"||CO[x.sub]),cc=x=>x.pos==="GK"?"GK":x.sub,
  pf=()=>{const gr={};S.forEach(x=>(gr[cc(x)]=gr[cc(x)]||[]).push(x));return `<div class="pfi">${S.map(x=>{const g=gr[cc(x)],k=g.length,i=g.indexOf(x),b=CO[cc(x)]||CO.CM;let X=b[0]+(k>1?(i-(k-1)/2)*24:0),Y=b[1];if(!rev){X=100-X;Y=100-Y}return pl(x,t,`left:${X}%;top:${Y}%`)}).join("")}</div>`};
  const co=(m.pelatih||{})[t];
  return `<div class="lu"><div class="lu-h"><b>${E(nm[t])}</b>${fm?`<small>${E(fm)}</small>`:""}${co?`<span>Pelatih : ${E(co)}</span>`:""}</div>
  <div class="pitch">${cm?pf():rr.map(([n,l])=>`<div class="pr">${row(l,rev,t)}</div>`).join("")}</div>
  ${(L.subs||[]).length?`<div class="bench"><h4>Cadangan</h4><div class="bn">${L.subs.map(x=>{const g=ev.find(e=>e.type==="ganti"&&e.team===t&&e.masuk===x.nama);return `<div><s>${x.no??""}</s><span>${E(x.nama)}</span>${g?`<small>▲ ${g.min}'</small>`:""}</div>`}).join("")}</div></div>`:""}</div>`};
let h=0,w=0;
const tl=ev.map(e=>{let sc="";if(e.type==="gol"){e.team==="home"?h++:w++;sc=`<span>${h}:${w}</span>`}
  const left=e.team==="home",t=e.type==="ganti"?`${E(e.masuk)}<small>${left?"◄":"►"} ${E(e.keluar||"")}</small>`:E(e.nama)+(e.assist?`<small>assist ${E(e.assist)}</small>`:""),
  cell=`<div class="ev">${left?`<div>${t}</div>${ic[e.type]}`:`${ic[e.type]}<div>${t}</div>`}</div>`;
  return `<div class="tr"><div class="l">${left?cell:""}</div><div class="c"><b>${e.min}'</b>${sc}</div><div class="r">${left?"":cell}</div></div>`}).join(""),
sec=(t,s2)=>`<h2 class="sec">${t}<small>${s2||""}</small></h2>`,
hasLU=lu("home")||lu("away"),
stt=(m.statistik||[]).map(z=>{const tot=(z.h+z.a)||0,p=tot?Math.round(z.h/tot*100):50;return `<div><div class="stl"><b>${z.h}</b><span>${E(z.n)}</span><b>${z.a}</b></div><div class="bar2"><i style="width:${p}%"></i><u></u></div></div>`}).join(""),
pf=Object.entries(m.perangkat||{});
a.innerHTML=`<p class="crumb"><a href="/">Beranda</a> / <a href="/fixtures">Jadwal</a> / <b>Detail pertandingan</b></p>
<section class="mh"><div class="mh-top"><b>${E(m.kompetisi||"Musim "+s.id)}${PT.ronde(m)?" · "+E(PT.ronde(m)):""}</b><span>${PT.tgl(m.date)} · ${E(m.time)} WIB<br>${E(m.venue)}</span></div>
<div class="mh-score">${tm("home")}<div class="sc">${played?`<span>${m.hs}</span><i>:</i><span>${m.as}</span>`:'<span class="vs">VS</span>'}${win?`<em class="${win[1]}">${win[0]}</em>`:`<em>${E(m.time)} WIB</em>`}</div>${tm("away")}</div>
${m.report?`<div class="mh-foot"><a href="${E(m.report)}" target="_blank" rel="noopener">Lihat match report ↗</a></div>`:""}</section>
${played&&ev.some(e=>e.type==="gol")?`<div class="goals"><div>${gl("home")}</div><div class="r">${gl("away")}</div></div>`:""}
${hasLU?sec("Lineup","Starting XI")+lu("home")+lu("away",1):""}
${ev.length?sec("Linimasa pertandingan")+`<div class="tl2"><div class="tl2-h"><div><b>${E(m.home)}</b></div><div></div><div><b>${E(m.away)}</b></div></div>${tl}</div>`:""}
${stt?sec("Statistik","Kiri "+E(m.home))+`<div class="stt">${stt}</div>`:""}
${pf.length?sec("Perangkat pertandingan")+`<div class="kv">${pf.map(([k,v])=>`<div><span>${E(k)}</span><b>${E(v)}</b></div>`).join("")}</div>`:""}`})();
