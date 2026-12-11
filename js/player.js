(async()=>{const m=await PT.meta(),sid=PT.q("s")||m.aktif,s=await PT.season(sid),p=s.pemain.find(x=>x.id===PT.q("id")),a=$("#app");
  if(!p){a.innerHTML="<p>Pemain tidak ditemukan.</p>";return}
  const sum=l=>l.reduce((t,x)=>({laga:t.laga+x.laga,gol:t.gol+x.gol,kuning:t.kuning+x.kuning,merah:t.merah+x.merah}),{laga:0,gol:0,kuning:0,merah:0});
  const one=x=>({laga:0,gol:0,kuning:0,merah:0,...(x||{})});
  const now=one(PT.stats(s)[p.id]),all=sum((await PT.all()).map(z=>one(PT.stats(z)[p.id])));
  const row=(t,x)=>`<tr><td>${t}</td><td>${x.laga}</td><td>${x.gol}</td><td>${x.kuning}</td><td>${x.merah}</td></tr>`;
  a.innerHTML=`<div class="hero"><div class="foto">${p.foto?`<img src="${p.foto}" alt="" onerror="this.remove()">`:""}</div><h1><span class="no">${p.no}</span>${p.nama}</h1></div>
  <div class="box"><h3>Profil Pemain</h3><dl><dt>Nama lengkap</dt><dd>${p.lengkap||p.nama}</dd>${p.tempat?`<dt>Tempat lahir</dt><dd>${p.tempat}</dd>`:""}
  ${p.lahir?`<dt>Tanggal lahir</dt><dd>${PT.tgl(p.lahir)}</dd><dt>Usia</dt><dd>${PT.usia(p.lahir)} tahun</dd>`:""}
  ${p.tinggi?`<dt>Tinggi badan</dt><dd>${p.tinggi} cm</dd>`:""}${p.berat?`<dt>Berat badan</dt><dd>${p.berat} kg</dd>`:""}</dl></div>
  <div class="box"><h3>Statistik</h3><table class="tbl"><tr><th></th><th>Laga</th><th>Gol</th><th>Kuning</th><th>Merah</th></tr>${row("Musim "+s.id,now)}${row("Semua musim",all)}</table></div>`})();
