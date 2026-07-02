import { Router } from 'express';
import { processAndSaveReport } from '../controllers/weatherController';

const router = Router();

// Route for handling unstructured text ingestion
router.post('/parse-text', processAndSaveReport);

export default router;