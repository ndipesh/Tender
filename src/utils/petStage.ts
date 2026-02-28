import { differenceInMilliseconds } from 'date-fns';
import { Pet } from '../entities/Pet.js';
import { NEGLECT_THRESHOLD_MS } from './config.js';

export type PetStage = {
  stage: 'egg' | 'baby' | 'teen' | 'adult' | 'cooked';
  emoji: '🥚' | '🐣' | '🐥' | '🐓' | '🍗';
};

export function computePetStage(pet: Pet): PetStage {
  const timeSinceLastFed = differenceInMilliseconds(new Date(), pet.lastFedAt);

  if (timeSinceLastFed > NEGLECT_THRESHOLD_MS) {
    return { stage: 'cooked', emoji: '🍗' };
  }

  const average = (pet.happiness + pet.energy + (100 - pet.hunger)) / 3;

  if (average > 85) return { stage: 'adult', emoji: '🐓' };
  if (average > 65) return { stage: 'teen', emoji: '🐥' };
  if (average > 45) return { stage: 'baby', emoji: '🐣' };
  if (average > 25) return { stage: 'egg', emoji: '🥚' };

  return { stage: 'cooked', emoji: '🍗' };
}
