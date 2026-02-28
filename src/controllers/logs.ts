import { Request, Response } from 'express';
import { Log } from '../entities/Log.js';
import { habits } from '../models/habits.js';
import { logIdCounter, logs } from '../models/logs.js';
import { pets } from '../models/pets.js';
import { CreateLogSchema } from '../validators/logs.js';

// POSTogs
export function createLog(req: Request, res: Response): void {
  const petId = Number(req.params.petId);
  const habitId = Number(req.params.habitId);

  // Check pet
  const pet = pets.find((p) => p.id === petId);
  if (!pet) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  // Check habit found or not found
  const habit = habits.find((h) => h.id === habitId && h.petId === petId);
  if (!habit) {
    res.status(404).json({ message: 'Habit not found for this pet' });
    return;
  }

  // Validate body
  const result = CreateLogSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  const newLog: Log = {
    id: logIdCounter.value++,
    petId,
    habitId,
    note: result.data.note,
    createdAt: new Date(),
  };

  logs.push(newLog);

  //  Update pet stats
  if (habit.statBoost === 'happiness') {
    pet.happiness += 5;
  } else if (habit.statBoost === 'energy') {
    pet.energy += 5;
  } else if (habit.statBoost === 'hunger') {
    pet.hunger -= 5;
  }

  res.status(201).json(newLog);
}
