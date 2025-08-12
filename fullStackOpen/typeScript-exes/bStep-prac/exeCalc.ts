export interface CalcRes {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calcExercises = (target: number, dailyH: number[]): CalcRes => {
  if (require.main === module && process.argv.length < 4)
    throw new Error('⛔ Provide target on first place and at least one day');

  if (!target || !dailyH) throw new Error('⛔ parameters missing');

  if (dailyH.every((el) => !isNaN(Number(el)))) {
    const average =
      dailyH.reduce((accumulator, current) => accumulator + current, 0) /
      dailyH.length;

    return {
      periodLength: dailyH.length,
      trainingDays: dailyH.filter((dh) => dh > 0).length,
      success: target === average,
      rating: Math.min(5, Math.floor((average / target) * 5)),
      ratingDescription: 'not too bad but could be better',
      target,
      average,
    };
  } else throw new Error('⛔ Some of var is not a number');
};

if (require.main === module) {
  try {
    console.log(
      calcExercises(Number(process.argv[2]), process.argv.slice(3).map(Number))
    );
  } catch (err: unknown) {
    if (err instanceof Error) console.error(err.message);
  }
}
