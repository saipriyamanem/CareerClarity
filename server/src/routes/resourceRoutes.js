import {Router} from 'express';
import {listResourcesController} from '../controllers/resourceController.js';
const r=Router(); r.get('/',listResourcesController); export default r;
