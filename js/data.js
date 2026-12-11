const $=s=>document.querySelector(s);
const PT={
  CLUB:"Persatu Tuban",
  POS:{GK:"Penjaga Gawang",DF:"Belakang",MF:"Tengah",FW:"Depan"},
  async j(p){const r=await fetch(p);if(!r.ok)throw new Error("Gagal memuat "+p);return r.json()},
  // ambil dari database (api/db.js); kalau belum ada / belum terhubung, pakai file JSON bawaan
  async get(k,f){try{const r=await fetch("/api/db?k="+k,{cache:"no-store"});if(r.ok){const d=await r.json();if(d)return d}}catch(e){}return this.j(f)},
  meta(){return this._m||(this._m=this.get("musim","data/musim.json"))},
  season(id){const n=id.replace("/","-");this._s=this._s||{};return this._s[id]||(this._s[id]=this.get("s-"+n,"data/musim/"+n+".json"))},
  async all(){const m=await this.meta();return Promise.all(m.musim.map(s=>this.season(s)))},
  kc:{"Persatu Tuban":{logo:"/assets/logo.png"}},
  async klub(){if(!this._k){let k={};try{k=await this.get("klub","data/klub.json")}catch(e){}this._k={"Persatu Tuban":{logo:"/assets/logo.png"},...k};this.kc=this._k}return this._k},
  byNo:(a,b)=>{const x=String(a.no??""),y=String(b.no??""),nx=/^\d+$/.test(x),ny=/^\d+$/.test(y);return nx&&ny?x-y:nx?-1:ny?1:x.localeCompare(y)},
  ronde:m=>m.ronde&&m.ronde.v?m.ronde.j+" "+m.ronde.v:"",
  kl:s=>{const k=s.klasemen||[];return k.length&&k[0].baris?k:(k.length?[{nama:"",baris:k}]:[])},
  q:k=>new URLSearchParams(location.search).get(k),
  tgl:d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}),
  usia(d){const b=new Date(d),n=new Date();let a=n.getFullYear()-b.getFullYear();
    if(n<new Date(n.getFullYear(),b.getMonth(),b.getDate()))a--;return a}
};
