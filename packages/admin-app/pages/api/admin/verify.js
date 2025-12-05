
import jwt from 'jsonwebtoken';

export default function handler(req,res){
 const header=req.headers.authorization||'';
 if(!header.startsWith('Bearer ')) return res.json({ok:false});
 const token = header.split(' ')[1];

 try{
  jwt.verify(token, process.env.JWT_SECRET);
  return res.json({ok:true});
 }catch(e){
  return res.json({ok:false});
 }
}
