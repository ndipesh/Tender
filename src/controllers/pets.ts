import { Request, Response } from 'express';
import { Pet } from '../entities/Pet.js';
import { petIdCounter, pets } from '../models/pets.js';
import { computePetStage } from '../utils/petStage.js';
import { CreatePetSchema, UpdatePetSchema } from '../validators/pets.js';

export function createPet(req: Request, res: Response): void {
  const result = CreatePetSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  const newPet: Pet = {
    id: petIdCounter.value++,
    name: result.data.name,
    species: result.data.species,
    happiness: 50,
    hunger: 50,
    energy: 50,
    lastFedAt: new Date(),
  };

  pets.push(newPet);

  const stageInfo = computePetStage(newPet);

  res.status(201).json({
    ...newPet,
    ...stageInfo,
  });
}

export function getAllPets(req: Request, res: Response): void {
  const petsWithStage = pets.map((pet) => ({
    ...pet,
    ...computePetStage(pet),
  }));

  res.status(200).json(petsWithStage);
}

export function getPetById(req: Request, res: Response): void {
  const petId = Number(req.params.petId);

  const pet = pets.find((p) => p.id === petId);

  if (!pet) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  const stageInfo = computePetStage(pet);

  res.status(200).json({
    ...pet,
    ...stageInfo,
  });
}

export function updatePet(req: Request, res: Response): void {
  const petId = Number(req.params.petId);

  const pet = pets.find((p) => p.id === petId);

  if (!pet) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  const result = UpdatePetSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ errors: result.error });
    return;
  }

  pet.name = result.data.name;

  const stageInfo = computePetStage(pet);

  res.status(200).json({
    ...pet,
    ...stageInfo,
  });
}

export function deletePet(req: Request, res: Response): void {
  const petId = Number(req.params.petId);

  const index = pets.findIndex((p) => p.id === petId);

  if (index === -1) {
    res.status(404).json({ message: 'Pet not found' });
    return;
  }

  pets.splice(index, 1);

  res.status(204).send();
}
