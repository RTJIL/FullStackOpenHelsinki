import { NewPatient, Patient, RestrictedPatient } from '../types';
import patientsData from '../data/patients';
import { v4 as uuidv4 } from 'uuid';

const patients: Patient[] = patientsData;

export default {
  getAllPatients: (): RestrictedPatient[] => {
    return patients.map(({ ssn: _ssn, ...rest }) => rest);
  },

  addPatient: (patient: NewPatient): Patient => {
    const newPatient = { id: uuidv4(), ...patient };

    patientsData.push(newPatient);
    return newPatient;
  }, //
};
