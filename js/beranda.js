(async()=>{const a=$("#app"),{on,l}=await PT.beritaData();
  if(!on||!l.length){a.innerHTML="";return}
  a.innerHTML="<h1>Berita</h1>"+PT.beritaList(l.slice(0,5),l)+(l.length>5?'<p><a href="/news">Lihat semua berita →</a></p>':"")})();
