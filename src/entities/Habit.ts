export type Habit = {
  id: number;
  petId: number;
  name: string;
  category: 'fitness' | 'nutrition' | 'study' | 'hygiene' | 'other';
  targetFrequency: number;
  statBoost: 'happiness' | 'energy' | 'hunger';
};
