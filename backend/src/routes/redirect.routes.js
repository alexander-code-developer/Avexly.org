import { Router } from 'express';
import { handleRedirect } from '../controllers/redirect.controller.js';

const router = Router();

router.get('/:chipId', handleRedirect); // montado en /r

export default router;