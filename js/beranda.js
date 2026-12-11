(async()=>{const d=await PT.get("berita","data/berita.json"),a=$("#app");
  const l=(d.berita||[]).filter(b=>b.tampil!==false);
  if(d.tampil===false||!l.length){a.innerHTML="";return}
  a.innerHTML="<h1>Berita</h1>"+l.map(b=>`<article class="box">${b.gambar?`<img class="bi" src="${b.gambar}" alt="">`:""}<h3>${b.judul}</h3><small>${PT.tgl(b.tanggal)}</small><p>${b.ringkas}</p>${b.link?`<a href="${b.link}" target="_blank" rel="noopener">Baca selengkapnya</a>`:""}</article>`).join("")})();
