import diagnosesData from '../data/diagnoses';
import { Diagnose } from '../types';

const diagnoses: Diagnose[] = diagnosesData;

const getAllDiagnoses = (): Diagnose[] => diagnoses;

export default {
  getAllDiagnoses,
};
