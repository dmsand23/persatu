const U=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,
T=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN,
TIPE=/^image\/(png|jpeg|webp|gif)$/;
const cmd=async a=>{const r=await fetch(U,{method:"POST",headers:{Authorization:"Bearer "+T},body:JSON.stringify(a)});
  if(!r.ok)throw new Error("Database menolak file (error "+r.status+"). Coba foto yang lebih kecil.");return (await r.json()).result};
module.exports=async(req,res)=>{
  try{
    if(req.method==="GET"){
      let f=req.query.f||"";try{f=decodeURIComponent(f)}catch(e){}
      if(!U||!f||f.length>150)return res.status(404).end();
      const v=await cmd(["GET","pt:img:"+f]);
      if(!v)return res.status(404).end();
      const o=JSON.parse(v);
      res.setHeader("Content-Type",o.t);res.setHeader("Cache-Control","public, max-age=300");
      return res.status(200).send(Buffer.from(o.d,"base64"))}
    if(req.method==="POST"){
      const pw=process.env.ADMIN_PASSWORD;
      if(!pw||req.headers["x-admin"]!==pw)return res.status(401).json({error:"Password salah"});
      if(!U)return res.status(500).json({error:"database belum terhubung"});
      const{f,t,d}=req.body||{};
      if(!f||f.length>150||/[\/\\]/.test(f)||!TIPE.test(t||"")||typeof d!=="string"||d.length>1500000)
        return res.status(400).json({error:"File tidak valid atau terlalu besar"});
      await cmd(["SET","pt:img:"+f,JSON.stringify({t,d})]);
      return res.status(200).json({ok:1})}
    res.status(405).end();
  }catch(e){res.status(500).json({error:String(e.message)})}
};
