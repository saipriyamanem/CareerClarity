import jwt from 'jsonwebtoken';
import { findUserById } from '../config/store.js';
export async function protect(req,res,next){
  const h=req.headers.authorization||''; if(!h.startsWith('Bearer ')) return res.status(401).json({message:'Authentication required'});
  try{const {id}=jwt.verify(h.slice(7),process.env.JWT_SECRET); const user=await findUserById(id); if(!user)return res.status(401).json({message:'User not found'}); req.user=user; next();}catch{return res.status(401).json({message:'Invalid or expired token'});}
}
