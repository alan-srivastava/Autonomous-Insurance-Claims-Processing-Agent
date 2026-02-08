import { Router } from 'express';
import { processClaim } from '../controllers/claims.controller';
import { upload } from '../middleware/upload.middleware';

const router = Router();

// POST /api/claims/process - Process FNOL PDF upload
router.post('/process', upload.single('pdf'), processClaim);

export default router;

