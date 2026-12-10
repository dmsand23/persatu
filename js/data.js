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
  q:k=>new URLSearchParams(location.search).get(k),
  tgl:d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),
  usia(d){const b=new Date(d),n=new Date();let a=n.getFullYear()-b.getFullYear();
    if(n<new Date(n.getFullYear(),b.getMonth(),b.getDate()))a--;return a}
};
