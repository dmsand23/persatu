(()=>{
  document.documentElement.classList.add("fx");
  document.addEventListener("load",e=>{if(e.target.tagName==="IMG")e.target.classList.add("ok")},true);
  const ic=document.createElement("link");ic.rel="icon";ic.href="/assets/favicon.png";document.head.appendChild(ic);
  const f=document.createElement("link");f.rel="stylesheet";
  f.href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap";document.head.appendChild(f);
  const nav=[["index","Beranda"],["news","Berita"],["fixtures","Jadwal"],["players","Pemain"],["stats","Statistik"],["history","Sejarah"],["archive","Arsip"],["about","Tentang"]];
  const alias={match:"fixtures",matches:"fixtures",player:"players",pertandingan:"fixtures",jadwal:"fixtures",pemain:"players",statistik:"stats",sejarah:"history",arsip:"archive",tentang:"about",berita:"news"};
  let cur=(location.pathname.split("/")[1]||"index").replace(".html","")||"index";cur=alias[cur]||cur;
  const star='<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z"/></svg>';
  const grp=["PERSATU TUBAN","LASKAR RONGGOLAWE","17 OKTOBER 1975"].map(t=>`<span>${t}</span>${star}`).join("").repeat(4);
  $("#shell").innerHTML=`<header><div class="bar"><a class="brand" href="/"><img src="/assets/logo.png" alt="Logo Persatu Tuban" onerror="this.remove()"><span class="wm"><b>PERSATU<i>.</i></b><small>TUBAN</small></span></a>
  <nav class="nav">${nav.map(n=>`<a href="${n[0]==="index"?"/":"/"+n[0]}" class="${n[0]===cur?"on":""}">${n[1]}</a>`).join("")}</nav></div>
  <div class="ticker" aria-hidden="true"><div class="trk">${grp}${grp}</div></div></header>`;
  document.body.insertAdjacentHTML("beforeend",'<footer>Situs penggemar tidak resmi · Persatu Tuban</footer>');
  document.addEventListener("contextmenu",e=>{if(e.target.tagName==="IMG")e.preventDefault()});
  document.addEventListener("dragstart",e=>{if(e.target.tagName==="IMG")e.preventDefault()});
  // placeholder saat memuat (semua halaman publik) + pesan jika gagal
  const app=document.getElementById("app");
  if(app&&!app.children.length&&!app.textContent.trim()){
    app.innerHTML='<div class="ld" role="status" aria-label="Memuat"><i></i><i></i><i></i><i></i><p>Memuat…</p></div>';
    const gagal=()=>{if(app.querySelector(".ld"))app.innerHTML='<div class="ld"><p>Gagal memuat data. Periksa koneksi, lalu coba lagi.</p><p><button onclick="location.reload()">Muat ulang</button></p></div>'};
    const mo=new MutationObserver(()=>{if(!app.querySelector(".ld")){mo.disconnect();app.classList.add("fadein");setTimeout(()=>app.classList.remove("fadein"),500)}});mo.observe(app,{childList:true});
    addEventListener("unhandledrejection",gagal);addEventListener("error",gagal);setTimeout(gagal,20000);
  }
})();
