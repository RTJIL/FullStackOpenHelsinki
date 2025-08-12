import z from 'zod';
import { NewPatientSchema } from './utils/utils';

export type Diagnose = {
  code: string;
  name: string;
  latin?: string;
};

/* export type Patient = {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: Gender;
  occupation: string;
}; */


export type Patient = {
  id: string;
} & NewPatient;


export enum Gender {
  Male = 'male',
  Female = 'female',
  Other = 'other',
} //



// export type NewPatient = Omit<Patient, 'id'>;
export type NewPatient = z.infer<typeof NewPatientSchema>;
export type RestrictedPatient = Omit<Patient, 'ssn'>; 
