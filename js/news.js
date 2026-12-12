(async()=>{const d=await PT.get("berita","data/berita.json"),a=$("#app");
  const l=(d.berita||[]).filter(b=>b.tampil!==false).sort((x,y)=>(y.tanggal||"").localeCompare(x.tanggal||""));
  a.innerHTML="<h1>Berita</h1>"+(d.tampil===false||!l.length?'<p class="note">Belum ada berita.</p>':PT.beritaList(l))})();
