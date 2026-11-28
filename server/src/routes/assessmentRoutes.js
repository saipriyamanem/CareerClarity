import {Router} from 'express'; import {submitAssessment,getProgress,updateMission} from '../controllers/assessmentController.js'; import {protect} from '../middleware/auth.js';
const r=Router(); r.post('/',protect,submitAssessment); r.get('/progress',protect,getProgress); r.patch('/progress',protect,updateMission); export default r;
