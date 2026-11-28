import {Router} from 'express'; import {listCareers,getCareer} from '../controllers/careerController.js';
const r=Router(); r.get('/',listCareers); r.get('/:slug',getCareer); export default r;
