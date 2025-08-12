import express from 'express';
import { bmiCalc } from './bmiCalc';
import { calcExercises } from './exeCalc';

const app = express();

app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack');
});

app.get('/bmi', (req, res) => {
  const { height, weight } = req.query;
  try {
    const bmiRes = bmiCalc(Number(height), Number(weight));
    res.json({ weight, height, bmiRes });
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.json({ error: error.message });
    }
  }
});

app.post('/exercises', (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { target, daily_exes } = req.body;

  console.log(target, daily_exes);

  try {
    const calcExercisesRes = calcExercises(
      Number(target),
      daily_exes as number[]
    );
    res.json(calcExercisesRes);
  } catch (error: unknown) {
    if (error instanceof Error) res.json({ error: error.message });
  }
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
