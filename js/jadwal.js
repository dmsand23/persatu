(async()=>{await PT.klub();const m=await PT.meta(),s=await PT.season(m.aktif),A=s.arsip,a=$("#app"),tabs=[];
  if(!A.klasemen)tabs.push(["klasemen","Klasemen"]);
  if(!A.jadwal){if(s.matches.some(x=>x.hs==null))tabs.push(["jadwal","Jadwal"]);tabs.push(["hasil","Hasil"])}
  if(!tabs.length){a.innerHTML=PT.kosong();return}
  let cur=tabs[0][0];
  const draw=()=>{const ms=s.matches,link=!A.pertandingan;
    const sec=(j,n)=>`<h2 class="sec">${j}<small>${n} laga</small></h2>`,
      jd=ms.filter(x=>x.hs==null).sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time)),hs=ms.filter(x=>x.hs!=null).sort((x,y)=>y.date.localeCompare(x.date)),
      body=cur==="klasemen"?PT.klasemenSemua(s):cur==="jadwal"
      ?sec("Jadwal",jd.length)+PT.matchList(jd,s.id,link)
      :sec("Hasil",hs.length)+PT.matchList(hs,s.id,link);
    a.innerHTML=`<h1>Jadwal · ${s.id}</h1><div class="tabs">${tabs.map(t=>`<button data-t="${t[0]}" class="${t[0]===cur?"on":""}">${t[1]}</button>`).join("")}</div>${body}`;
    a.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{cur=b.dataset.t;draw()})};
  draw()})();
