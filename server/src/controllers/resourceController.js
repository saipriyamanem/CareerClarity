import { listResources } from '../config/store.js';
export async function listResourcesController(req,res){ const skills=(req.query.skills||'').split(',').map(s=>s.trim()).filter(Boolean); res.json({resources:await listResources(skills)}); }
