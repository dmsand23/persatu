(async()=>{const d=await PT.get("berita","data/berita.json"),a=$("#app");
  const l=(d.berita||[]).filter(b=>b.tampil!==false).sort((x,y)=>(y.tanggal||"").localeCompare(x.tanggal||""));
  if(d.tampil===false||!l.length){a.innerHTML="";return}
  a.innerHTML="<h1>Berita</h1>"+PT.beritaList(l.slice(0,3))+(l.length>3?'<p><a href="/news">Lihat semua berita →</a></p>':"")})();
