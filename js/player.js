(async()=>{await PT.klub();const m=await PT.meta(),a=$("#app");let s,p;
  if(PT.q("id")){s=await PT.season(PT.q("s")||m.aktif);p=s.pemain.find(x=>x.id===PT.q("id"));if(p)history.replaceState(null,"",PT.purl(p,s.id,s.pemain))}
  else{const sl=PT.slugUrl(),h=await PT.cari(z=>z.pemain.find(x=>PT.pslug(x,z.pemain)===sl));if(h){s=h.s;p=h.r}}
  if(!p){a.innerHTML="<p>Pemain tidak ditemukan.</p>";return}
  const sum=l=>l.reduce((t,x)=>({laga:t.laga+x.laga,gol:t.gol+x.gol,kuning:t.kuning+x.kuning,merah:t.merah+x.merah}),{laga:0,gol:0,kuning:0,merah:0});
  const one=x=>({laga:0,gol:0,kuning:0,merah:0,...(x||{})});
  const now=one(PT.stats(s)[p.id]),all=sum((await PT.all()).map(z=>one(PT.stats(z)[p.id])));
  const row=(t,x)=>`<tr><td>${t}</td><td>${x.laga}</td><td>${x.gol}</td><td>${x.kuning}</td><td>${x.merah}</td></tr>`;
  const dd=s.pemain.slice().sort(PT.byNo).map(x=>`<a href="${PT.purl(x,s.id,s.pemain)}" class="${x.id===p.id?"on":""}"><b>${x.no}</b><span>${x.nama}</span></a>`).join("");
  a.innerHTML=`<div class="pdet"><div class="ptop"><div class="phero">${PT.pfoto(p)}</div>
  <button class="pnb" id="pnb" type="button" aria-label="Pilih pemain"><span>${p.no}</span><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></button><div class="pdd" id="pdd" hidden>${dd}</div>
  <div class="pinfo"><small>${PT.POS[p.pos]||""}</small><h1>${PT.nm(p.nama)}</h1></div></div>
  <div class="box"><h3>Profil Pemain</h3><dl><dt>Nama lengkap</dt><dd>${p.lengkap||p.nama}</dd>${p.tempat?`<dt>Tempat lahir</dt><dd>${p.tempat}</dd>`:""}${p.lahir?`<dt>Tanggal lahir</dt><dd>${PT.tgl(p.lahir)}</dd><dt>Usia</dt><dd>${PT.usia(p.lahir)} tahun</dd>`:""}
  ${p.tinggi?`<dt>Tinggi badan</dt><dd>${p.tinggi} cm</dd>`:""}${p.berat?`<dt>Berat badan</dt><dd>${p.berat} kg</dd>`:""}</dl></div>
  <div class="box"><h3>Statistik</h3><table class="tbl"><tr><th></th><th>Laga</th><th>Gol</th><th>Kuning</th><th>Merah</th></tr>${row("Musim "+s.id,now)}${row("Semua musim",all)}</table></div></div>`;
  const nb=$("#pnb"),dl=$("#pdd");
  nb.onclick=e=>{e.stopPropagation();dl.hidden=!dl.hidden;nb.classList.toggle("open",!dl.hidden);const on=dl.querySelector(".on");if(!dl.hidden&&on)dl.scrollTop=on.offsetTop};
  document.addEventListener("click",()=>{dl.hidden=true;nb.classList.remove("open")})})();
