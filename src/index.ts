import 'dotenv/config';
import express, { Express } from 'express';
import { createHabit, getHabitsForPet } from './controllers/habits.js';
import { createLog } from './controllers/logs.js';
import { createPet, deletePet, getAllPets, getPetById, updatePet } from './controllers/pets.js';
const app: Express = express();

app.use(express.json());

// --- Your routes will go below this line ---
app.post('/pets', createPet);
app.get('/pets', getAllPets);
app.get('/pets/:petId', getPetById);
app.put('/pets/:petId', updatePet);
app.delete('/pets/:petId', deletePet);
app.post('/pets/:petId/habits', createHabit);
app.get('/pets/:petId/habits', getHabitsForPet);
app.post('/pets/:petId/habits/:habitId/logs', createLog);
// --- Your routes will go above this line ---

const PORT = process.env.PORT;

if (!PORT) {
  throw new Error('PORT is not defined in .env file');
}

app.listen(PORT, () => {
  console.log(`Tender listening on http://localhost:${PORT}`);
});
