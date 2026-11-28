import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail, findUserById, updateUser } from '../config/store.js';

function tokenFor(id){ return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:'7d'}); }
function safe(u){ return {id:u._id,name:u.name,email:u.email,college:u.college,year:u.year,selectedCareer:u.selectedCareer,readiness:u.readiness,xp:u.xp,badges:u.badges,skills:u.skills || {},progress:u.progress || []}; }
function isValidEmail(value){
  if(typeof value!=='string') return false;
  const email=value.trim();
  if(email.length>254 || email.includes(' ') || email.includes('..')) return false;
  const parts=email.split('@');
  if(parts.length!==2) return false;
  const [local,domain]=parts;
  if(!local || local.length>64 || !domain) return false;
  const labels=domain.split('.');
  if(labels.length<2 || !/^[A-Za-z]{2,}$/.test(labels.at(-1))) return false;
  const labelPattern=/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
  if(!labels.every(label=>labelPattern.test(label))) return false;
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) && !local.startsWith('.') && !local.endsWith('.');
}
function isStrongPassword(value){
  return typeof value==='string' && value.length>=8 && value.length<=72 &&
    /[a-z]/.test(value) && /[A-Z]/.test(value) && /\d/.test(value) &&
    /[^A-Za-z0-9\s]/.test(value) && !/\s/.test(value);
}
function isValidName(value){
  return typeof value==='string' && value.trim().length>=2 && value.trim().length<=60 &&
    /[A-Za-z]/.test(value) && !/[<>\u0000-\u001F]/.test(value);
}

export async function register(req,res){
  const name=typeof req.body?.name==='string'?req.body.name.trim():'';
  const email=typeof req.body?.email==='string'?req.body.email.trim().toLowerCase():'';
  const {password,college='',year=''}=req.body||{};
  if(!name||!email||!password) return res.status(400).json({message:'Name, email and password are required.'});
  if(!isValidName(name)) return res.status(400).json({message:'Enter a valid full name (2–60 characters).'});
  if(!isValidEmail(email)) return res.status(400).json({message:'Enter a valid email address, such as name@gmail.com.'});
  if(!isStrongPassword(password)) return res.status(400).json({message:'Password must be 8–72 characters and include uppercase, lowercase, a number and a special character. Do not use spaces.'});
  if(typeof college!=='string' || college.length>100 || typeof year!=='string' || year.length>30) return res.status(400).json({message:'College or year details are too long.'});
  if(await findUserByEmail(email)) return res.status(409).json({message:'An account with this email already exists.'});
  const passwordHash=await bcrypt.hash(password,12);
  const user=await createUser({name,email,passwordHash,college:college.trim(),year:year.trim()});
  res.status(201).json({token:tokenFor(user._id),user:safe(user)});
}
export async function login(req,res){
  const email=typeof req.body?.email==='string'?req.body.email.trim().toLowerCase():'';
  const password=typeof req.body?.password==='string'?req.body.password:'';
  if(!isValidEmail(email)) return res.status(400).json({message:'Enter a valid email address.'});
  if(!password) return res.status(400).json({message:'Enter your password.'});
  const user=await findUserByEmail(email);
  if(!user||!(await bcrypt.compare(password,user.passwordHash))) return res.status(401).json({message:'Invalid email or password.'});
  const hydrated=await findUserById(user._id); res.json({token:tokenFor(user._id),user:safe(hydrated||user)});
}
export async function me(req,res){res.json({user:safe(req.user)});}
export async function updateProfile(req,res){
  const {name,college,year}=req.body; const patch={};
  if(name!==undefined){if(!isValidName(name)) return res.status(400).json({message:'Enter a valid full name (2–60 characters).'});patch.name=name.trim();}
  if(college!==undefined){if(typeof college!=='string'||college.length>100)return res.status(400).json({message:'College name must be 100 characters or fewer.'});patch.college=college.trim();}
  if(year!==undefined){if(typeof year!=='string'||year.length>30)return res.status(400).json({message:'Year must be 30 characters or fewer.'});patch.year=year.trim();}
  const updated=await updateUser(req.user._id,patch); const hydrated=await findUserById(req.user._id);
  res.json({user:safe(hydrated||updated)});
}
