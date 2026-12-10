(async()=>{const m=await PT.meta(),s=await PT.season(m.aktif),a=$("#app");
  if(s.arsip.statistik){a.innerHTML=PT.kosong();return}
  a.innerHTML=`<h1>Statistik · ${s.id}</h1><div id="sv"></div>`;PT.statsView($("#sv"),s)})();
