import { Request, Response } from 'express';
import { Habit } from '../entities/Habit.js';
import { habitIdCounter, habits } from '../models/habits.js';
import { pets } from '../models/pets.js';
import { computePetStage } from '../utils/petStage.js';
import { CreateHabitSchema } from '../validators/habits.js';

// POST habits
export function createHabit(req: Request, res: Response): void {
  const petId = Number(req.params.petId);

  // Check pet
  const pet = pets.find((p) => p.id === petId);
  if (!pet) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  // Block if cooked
  const stageInfo = computePetStage(pet);
  if (stageInfo.stage === 'cooked') {
    res.status(400).json({
      message: 'This pet has been cooked. Adopt a new one.',
    });
    return;
  }

  // Validate body
  const result = CreateHabitSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  const newHabit: Habit = {
    id: habitIdCounter.value++,
    petId,
    name: result.data.name,
    category: result.data.category,
    targetFrequency: result.data.targetFrequency,
    statBoost: result.data.statBoost,
  };

  habits.push(newHabit);

  res.status(201).json(newHabit);
}

// GET habits
export function getHabitsForPet(req: Request, res: Response): void {
  const petId = Number(req.params.petId);

  const pet = pets.find((p) => p.id === petId);
  if (!pet) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  const petHabits = habits.filter((h) => h.petId === petId);

  res.status(200).json(petHabits);
}
