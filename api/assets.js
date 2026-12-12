// Daftar file gambar di folder assets (untuk pemilih gambar di admin)
const fs=require("fs"),path=require("path");
module.exports=(req,res)=>{
  try{
    const l=fs.readdirSync(path.join(process.cwd(),"assets")).filter(n=>/\.(png|jpe?g|webp|gif|svg)$/i.test(n)).sort();
    res.setHeader("Cache-Control","no-store");
    res.status(200).json({files:l});
  }catch(e){res.status(500).json({error:String(e.message)})}
};
