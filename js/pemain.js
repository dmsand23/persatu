(async()=>{const m=await PT.meta(),s=await PT.season(m.aktif),a=$("#app");
  if(s.arsip.pemain){a.innerHTML=PT.kosong();return}
  a.innerHTML=`<h1>Pemain · ${s.id}</h1>${PT.players(s,s.id)}<p class="note">Data pemain per ${PT.tgl(s.pemainPer)}</p>`})();
