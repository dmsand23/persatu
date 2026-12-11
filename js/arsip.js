(async()=>{await PT.klub();const m=await PT.meta(),all=await PT.all(),a=$("#app"),has=s=>Object.values(s.arsip).some(Boolean);
  const list=all.filter(has);
  if(!list.length){a.innerHTML="<h1>Arsip</h1><p>Belum ada musim yang diarsipkan.</p>";return}
  let cur=list[0].id;
  const draw=()=>{const s=list.find(x=>x.id===cur),A=s.arsip;
    a.innerHTML=`<h1>Arsip</h1><div class="tabs">${list.map(x=>`<button data-s="${x.id}" class="${x.id===cur?"on":""}">${x.id}</button>`).join("")}</div>
    ${A.klasemen?`<h2>Klasemen</h2>${PT.klasemenSemua(s)}`:""}
    ${A.jadwal?`<h2>Jadwal &amp; Hasil</h2>${PT.matchList(s.matches.slice().sort((x,y)=>y.date.localeCompare(x.date)),s.id,A.pertandingan)}`:""}
    ${A.pemain?`<h2>Pemain</h2>${PT.players(s,s.id)}<p class="note">Data pemain per ${PT.tgl(s.pemainPer)}</p>`:""}
    ${A.statistik?`<h2>Statistik</h2><div id="sv"></div>`:""}`;
    a.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{cur=b.dataset.s;draw()});
    if(A.statistik)PT.statsView($("#sv"),s)};
  draw()})();
