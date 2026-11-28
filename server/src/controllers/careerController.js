import { listCareers as getCareers, getCareerBySlug } from '../config/store.js';
export async function listCareers(req,res){ res.json({careers:await getCareers((req.query.q||'').trim())}); }
export async function getCareer(req,res){ const career=await getCareerBySlug(req.params.slug); if(!career) return res.status(404).json({message:'Career not found'}); res.json({career}); }
