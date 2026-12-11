const U=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,
T=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN,
OK=/^(berita|musim|klub|s-\d{4}-\d{4})$/;
const cmd=async a=>{const r=await fetch(U,{method:"POST",headers:{Authorization:"Bearer "+T},body:JSON.stringify(a)});
  if(!r.ok)throw new Error("Database error "+r.status);return (await r.json()).result};
module.exports=async(req,res)=>{
  res.setHeader("Cache-Control","no-store");
  try{
    if(req.method==="GET"){
      const k=req.query.k;
      if(!U||!OK.test(k||""))return res.status(404).end();
      const v=await cmd(["GET","pt:"+k]);
      if(!v)return res.status(404).end();
      res.setHeader("Content-Type","application/json");return res.status(200).send(v)}
    if(req.method==="POST"){
      const pw=process.env.ADMIN_PASSWORD;
      if(!pw||req.headers["x-admin"]!==pw)return res.status(401).json({error:"unauthorized"});
      const{k,v}=req.body||{};
      if(k==="ping")return res.status(200).json({ok:1});
      if(!U)return res.status(500).json({error:"database belum terhubung"});
      if(!OK.test(k||""))return res.status(400).json({error:"kunci tidak valid"});
      await cmd(["SET","pt:"+k,JSON.stringify(v)]);return res.status(200).json({ok:1})}
    res.status(405).end();
  }catch(e){res.status(500).json({error:String(e.message)})}
};
