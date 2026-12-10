(async()=>{const m0=await PT.meta(),sid=PT.q("s")||m0.aktif,s=await PT.season(sid),m=s.matches.find(x=>String(x.id)===PT.q("id")),a=$("#app");
  if(!m){a.innerHTML="<p>Pertandingan tidak ditemukan.</p>";return}
  const ic={gol:"⚽",kuning:"🟨",merah:"🟥",ganti:"🔁"},of=m.perangkat||{};
  const ev=(m.events||[]).slice().sort((x,y)=>x.min-y.min).map(e=>`<li class="${e.team}"><b>${e.min}'</b>${ic[e.type]||""} ${e.type==="ganti"?`${e.masuk} <small>(keluar: ${e.keluar})</small>`:e.nama}${e.assist?` <small>(assist: ${e.assist})</small>`:""}</li>`).join("");
  const lu=k=>{const L=(m.lineup||{})[k]||{},r=l=>(l||[]).map(p=>`<li>${p.no??""} ${p.nama}</li>`).join("");
    return `<div class="box"><h3>${m[k]}</h3><b>Susunan pemain</b><ul>${r(L.start)}</ul><b>Cadangan</b><ul>${r(L.subs)}</ul></div>`};
  a.innerHTML=`<p><a href="jadwal.html">‹ Jadwal</a></p><h1>${m.home} ${m.hs==null?"vs":m.hs+" - "+m.as} ${m.away}</h1>
  <dl><dt>Tanggal</dt><dd>${PT.tgl(m.date)}</dd><dt>Kick off</dt><dd>${m.time} WIB</dd><dt>Venue</dt><dd>${m.venue}</dd>
  ${Object.keys(of).length?`<dt>Perangkat pertandingan</dt><dd>${Object.entries(of).map(([k,v])=>`${k}: ${v}`).join("<br>")}</dd>`:""}
  ${m.report?`<dt>Match report</dt><dd><a href="${m.report}" target="_blank" rel="noopener">Buka laporan pertandingan</a></dd>`:""}</dl>
  ${ev?`<h2>Timeline</h2><ul class="tl">${ev}</ul>`:""}
  ${m.lineup?`<h2>Line-up</h2><div class="two">${lu("home")}${lu("away")}</div>`:""}`})();
