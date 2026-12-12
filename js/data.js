const $=s=>document.querySelector(s);
const PT={
  CLUB:"Persatu Tuban",
  POS:{GK:"Penjaga Gawang",DF:"Belakang",MF:"Tengah",FW:"Depan"},
  async j(p){const r=await fetch(p[0]==="/"?p:"/"+p);if(!r.ok)throw new Error("Gagal memuat "+p);return r.json()},
  // ambil dari database (api/db.js); kalau belum ada / belum terhubung, pakai file JSON bawaan
  async get(k,f){const ls=window.localStorage;let bust=0;
    if(!this.nocache){try{bust=+ls.getItem("ptbust")||0;const c=JSON.parse(ls.getItem("ptc:"+k)||"null");if(c&&c.t>bust&&Date.now()-c.t<60000)return c.v}catch(e){}}
    const q=this._q=this._q||{};
    return q[k]||(q[k]=(async()=>{try{const r=await fetch("/api/db?k="+k,{cache:"no-store"});if(r.ok){const d=await r.json();if(d){try{ls.setItem("ptc:"+k,JSON.stringify({t:Date.now(),v:d}))}catch(e){}return d}}}catch(e){}return this.j(f)})().finally(()=>{delete q[k]}))},
  meta(){return this._m||(this._m=this.get("musim","data/musim.json").then(m=>{this.aktif=m.aktif;return m}))},
  season(id){const n=id.replace("/","-");this._s=this._s||{};return this._s[id]||(this._s[id]=this.get("s-"+n,"data/musim/"+n+".json"))},
  async all(){const m=await this.meta();return Promise.all(m.musim.map(s=>this.season(s)))},
  kc:{"Persatu Tuban":{logo:"/assets/logo.png"}},
  async klub(){if(!this._k){let k={};try{k=await this.get("klub","data/klub.json")}catch(e){}this._k={"Persatu Tuban":{logo:"/assets/logo.png"},...k};this.kc=this._k}return this._k},
  // ---- URL rapi: /players/indra-tanaya , /matches/09-01-2026-persatu-tuban-bumi-wali-fc ----
  slug:t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),
  kode(n){const w=String(n||"").toLowerCase().replace(/[^a-z0-9 ]/g,"").split(/\s+/).filter(Boolean);if(!w.length)return"x";
    const k=w.length>=4?w.slice(0,4).map(x=>x[0]):w.length===3?[w[0].slice(0,2),w[1][0],w[2][0]]:w.length===2?[w[0].slice(0,2),w[1].slice(0,2)]:[w[0].slice(0,4)];return k.join("")},
  pslug(p,list){const b=this.slug(p.nama)||p.id,d=(list||[]).filter(x=>this.slug(x.nama)===b);return d.length>1?b+"-"+this.slug(p.no):b},
  mslug(m){return m.date.split("-").reverse().join("-")+"-"+this.slug(m.home)+"-"+this.slug(m.away)},
  mslug0(m){return m.date.split("-").reverse().join("-")+"-"+this.kode(m.home)+"-"+this.kode(m.away)}, // format lama (singkatan), hanya untuk link lama
  purl(p,sid,list){return"/players/"+this.pslug(p,list)+(sid&&this.aktif&&sid!==this.aktif?"?s="+encodeURIComponent(sid):"")},
  murl(m,sid){return"/matches/"+this.mslug(m)+(sid&&this.aktif&&sid!==this.aktif?"?s="+encodeURIComponent(sid):"")},
  // cari data dari URL (musim dari ?s= dulu, lalu musim aktif, lalu musim lain)
  async cari(fn){const m=await this.meta(),o=[this.q("s"),m.aktif,...m.musim].filter((x,i,a)=>x&&a.indexOf(x)===i);
    for(const id of o){const s=await this.season(id),r=fn(s);if(r)return{s,r}}return null},
  slugUrl:()=>decodeURIComponent(location.pathname.split("/").filter(Boolean).pop()||""),
  byNo:(a,b)=>{const x=String(a.no??""),y=String(b.no??""),nx=/^\d+$/.test(x),ny=/^\d+$/.test(y);return nx&&ny?x-y:nx?-1:ny?1:x.localeCompare(y)},
  ronde:m=>m.ronde&&m.ronde.v?m.ronde.j+" "+m.ronde.v:"",
  kl:s=>{const k=s.klasemen||[];return k.length&&k[0].baris?k:(k.length?[{nama:"",baris:k}]:[])},
  q:k=>new URLSearchParams(location.search).get(k),
  tgl:d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}),
  usia(d){const b=new Date(d),n=new Date();let a=n.getFullYear()-b.getFullYear();
    if(n<new Date(n.getFullYear(),b.getMonth(),b.getDate()))a--;return a}
};
