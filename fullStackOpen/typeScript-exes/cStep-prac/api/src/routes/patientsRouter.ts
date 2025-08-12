import { NextFunction, Request, Router, Response } from 'express';
import { RestrictedPatient } from '../types';
import patientsService from '../services/patientsService';
// import { toNewPatient } from '../utils/utils';

import z from 'zod';
import { Patient, NewPatient } from '../types';
import { NewPatientSchema } from '../utils/utils';

const router = Router();

router.get('/', (_req, res: Response<RestrictedPatient[]>) => {
  res.json(patientsService.getAllPatients());
});

const newDiaryParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    console.log(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.post('/', newDiaryParser, (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>)=> {
  const addedEntry = patientsService.addPatient(req.body);
  res.json(addedEntry);
});

router.use(errorMiddleware);

/* router.post('/', (req, res) => {
  try {
    const newPatient = toNewPatient(req.body); //
    const addedPatient = patientsService.addPatient(newPatient); //
    
    res.json(addedPatient);
  } catch (error) {
    if (error instanceof Error) res.json({ error: error.message });
  }
}); */

export default router;
