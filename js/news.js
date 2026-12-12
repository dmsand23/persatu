(async()=>{const a=$("#app"),{on,l}=await PT.beritaData();
  if(location.pathname.split("/").filter(Boolean).length<2){
    a.innerHTML="<h1>Berita</h1>"+(!on||!l.length?'<p class="note">Belum ada berita.</p>':PT.beritaList(l,l));return}
  const sl=PT.slugUrl(),b=on&&l.find(x=>PT.bslug(x,l)===sl),
  crumb='<p class="crumb"><a href="/">Beranda</a> / <a href="/news">Berita</a> / <b>Detail</b></p>';
  if(!b){a.innerHTML=crumb+"<p>Berita tidak ditemukan.</p>";return}
  document.title=b.judul+" · Persatu Tuban";
  a.innerHTML=crumb+`<article class="box news">${b.gambar?`<img class="bi" src="${PT.esc(b.gambar)}" alt="">`:""}<h1>${PT.esc(b.judul)}</h1><small>${PT.wkt(b)}</small><div class="isi">${PT.fmt(b.isi||b.ringkas)}</div>${b.link?`<p><a href="${PT.esc(b.link)}" target="_blank" rel="noopener">Sumber ↗</a></p>`:""}</article>`})();
