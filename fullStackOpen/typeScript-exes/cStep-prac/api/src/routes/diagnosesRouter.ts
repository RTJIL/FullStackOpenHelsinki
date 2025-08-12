import { Router } from 'express';
import diagnosesService from '../services/diagnosesService';
import { Response } from 'express';
import { Diagnose } from '../types';

const router = Router();

router.get('/', (_req, res: Response<Diagnose[]>) =>
  res.json(diagnosesService.getAllDiagnoses())
);

export default router;
