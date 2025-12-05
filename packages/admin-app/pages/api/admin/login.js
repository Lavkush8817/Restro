
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export default function handler(req,res){
 const {email,pass}=req.body;

 if(email!==process.env.ADMIN_EMAIL)
  return res.status(400).json({error:'Invalid credentials'});

 if(pass!==process.env.ADMIN_PASSWORD)
  return res.status(400).json({error:'Invalid credentials'});

 const token = jwt.sign({role:'admin',email}, process.env.JWT_SECRET, {expiresIn:'2h'});
 res.json({token});
}
