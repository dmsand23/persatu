(()=>{
  const ic=document.createElement("link");ic.rel="icon";ic.href="/assets/logo.png";document.head.appendChild(ic);
  const f=document.createElement("link");f.rel="stylesheet";
  f.href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap";document.head.appendChild(f);
  const nav=[["index","Beranda"],["jadwal","Jadwal"],["pemain","Pemain"],["statistik","Statistik"],["sejarah","Sejarah"],["arsip","Arsip"],["tentang","Tentang"]];
  const alias={match:"jadwal",player:"pemain"};
  let cur=(location.pathname.split("/").pop()||"index").replace(".html","")||"index";cur=alias[cur]||cur;
  const grp='<span>PERSATU TUBAN</span><span>##</span><span>LASKAR RONGGOLAWE</span><span>##</span><span>17 OKTOBER 1975</span><span>##</span>'.repeat(4);
  $("#shell").innerHTML=`<header><div class="bar"><img src="assets/logo.png" alt="Logo Persatu Tuban" onerror="this.remove()">
  <nav class="nav">${nav.map(n=>`<a href="${n[0]==="index"?"/":"/"+n[0]}" class="${n[0]===cur?"on":""}">${n[1]}</a>`).join("")}</nav></div>
  <div class="ticker" aria-hidden="true"><div class="trk">${grp}${grp}</div></div></header>`;
  document.body.insertAdjacentHTML("beforeend",'<footer>Situs penggemar tidak resmi · Persatu Tuban</footer>');
})();
