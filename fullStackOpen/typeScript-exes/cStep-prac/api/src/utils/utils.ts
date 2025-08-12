import { NewPatient, Gender } from '../types';
import z from 'zod';

export const NewPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.string(),
  ssn: z.string(),
  gender: z.enum(Gender),
  occupation: z.string()
});

export const toNewPatient = (object: unknown): NewPatient => {
  return NewPatientSchema.parse(object);
};

/* export const toNewPatient = (object: unknown): NewPatient => {
  if (!object || typeof object !== 'object')
    throw new Error('⛔ Incorrect or missing data');

  const requiredKeys: (keyof NewPatient)[] = [
    'name',
    'dateOfBirth',
    'ssn',
    'gender',
    'occupation',
  ];

  for (const key of requiredKeys) {
    if (!(key in object)) {
      throw new Error(`⛔ Missing required field: ${key}`);
    }
  }

  const obj = object as Record<keyof NewPatient, string>;

  const newPatient: NewPatient = {
    name: z.string().parse(obj.name),
    dateOfBirth: z.iso.date().parse(obj.dateOfBirth),
    ssn: z.string().parse(obj.ssn), 
    gender: z.enum(Gender).parse(obj.gender),
    occupation: z.string().parse(obj.occupation),
  };

  return newPatient;
};  */

/* export const toNewPatient = (object: unknown): NewPatient => {
  if (!object || typeof object !== 'object')
    throw new Error('⛔ Incorrect or missing data');

  const requiredKeys: (keyof NewPatient)[] = [
    'name',
    'dateOfBirth',
    'ssn',
    'gender',
    'occupation',
  ];

  for (const key of requiredKeys) {
    if (!(key in object)) {
      throw new Error(`⛔ Missing required field: ${key}`);
    }
  }

  const obj = object as Record<keyof NewPatient, unknown>;

  const newPatient: NewPatient = {
    name: parseName(obj.name),
    dateOfBirth: parseDate(obj.dateOfBirth),
    ssn: parseSsn(obj.ssn),
    gender: parseGender(obj.gender),
    occupation: parseOccupation(obj.occupation),
  };

  return newPatient;
}; //

const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
}; //

const parseName = (name: unknown): string => {
  if (!isString(name)) {
    throw new Error('⛔ Incorrect or missing NAME');
  }

  return name;
}; //

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
}; //

const parseDate = (date: unknown): string => {
  if (!isString(date) || !isDate(date)) {
    throw new Error('⛔ Incorrect or missing DATE: ' + date);
  }
  return date;
};

const parseSsn = (ssn: unknown): string => {
  if (!isString(ssn))
    throw new Error('⛔ Incorrect or missing SSN');
  return ssn;
};

const isGender = (param: string): param is Gender => {
  return Object.values(Gender)
    .map((g) => g.toString())
    .includes(param);
}; //

const parseGender = (gender: unknown): Gender => {
  if (!isString(gender) || !isGender(gender))
    throw new Error('⛔ Incorrect or missing GENDER');

  return gender;
};

const parseOccupation = (occupation: unknown): string => {
  if (!isString(occupation)) throw new Error('⛔ Incorrect or missing OCCUPATION');
  return occupation;
};
 */
