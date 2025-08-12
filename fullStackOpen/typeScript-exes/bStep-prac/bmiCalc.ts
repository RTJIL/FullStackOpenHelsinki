export const bmiCalc = (heigh: number, mass: number): string => {
  if (require.main === module) {
    if (process.argv.length < 4 && !heigh && !mass)
      throw new Error('⛔ Define args');
    if (process.argv.length > 4) throw new Error('⛔ To much args');
  }

  const heighInMeters = heigh / 100;
  const bmi = mass / (heighInMeters * heighInMeters);
  if (bmi < 25) return 'Normal range';
  if (bmi <= 29) return 'Overweight';
  if (bmi >= 30) return 'Obese';

  throw new Error('⛔ Malformatted parameters');
};

if (require.main === module) {
  try {
    console.log(bmiCalc(Number(process.argv[2]), Number(process.argv[3])));
  } catch (err) {
    console.error(err);
  }
}
