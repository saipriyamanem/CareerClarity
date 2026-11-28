import { findUserById, getCareerById, updateUser } from '../config/store.js';
export async function submitAssessment(req,res){
  const {careerId,skills={}}=req.body; const career=await getCareerById(careerId);
  if(!career) return res.status(404).json({message:'Career not found'});
  const total=career.requiredSkills.length; let strong=0,learning=0,missing=0; const normalized={};
  career.requiredSkills.forEach(skill=>{const level=skills[skill]||'not_familiar'; normalized[skill]=level; if(level==='confident')strong++; else if(level==='learning')learning++; else missing++;});
  const readiness=total?Math.round(((strong+learning*0.5)/total)*100):0; const current=await findUserById(req.user._id); let badges=[...(current.badges||[])];
  let xp=(current.xp||0)+50; if(readiness>=70&&!badges.includes('Career Explorer'))badges.push('Career Explorer'); if(readiness>=90&&!badges.includes('Career Ready'))badges.push('Career Ready');
  const progress=career.requiredSkills.map(skill=>({skill,status:normalized[skill]==='confident'?'completed':normalized[skill]==='learning'?'learning':'not_started',updatedAt:new Date().toISOString()}));
  const updated=await updateUser(req.user._id,{selectedCareer:career._id,skills:normalized,readiness,xp,badges,progress});
  res.json({career,readiness,strong,learning,missing,skills:normalized,xp,badges});
}
export async function getProgress(req,res){const user=await findUserById(req.user._id);res.json({user:{readiness:user.readiness,xp:user.xp,badges:user.badges,selectedCareer:user.selectedCareer,progress:user.progress}});}
export async function updateMission(req,res){
  const {skill,status}=req.body; const user=await findUserById(req.user._id); const progress=[...(user.progress||[])]; const index=progress.findIndex(p=>p.skill===skill);
  if(index<0)return res.status(404).json({message:'Skill is not in your current roadmap'}); const wasCompleted=progress[index].status==='completed'; progress[index]={...progress[index],status,updatedAt:new Date().toISOString()}; let xp=user.xp||0; if(status==='completed'&&!wasCompleted)xp+=25; let badges=[...(user.badges||[])]; if(xp>=100&&!badges.includes('100 XP'))badges.push('100 XP'); await updateUser(user._id,{progress,xp,badges}); res.json({xp,badges,progress});
}
