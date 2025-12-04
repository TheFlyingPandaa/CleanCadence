export interface Room {
  id: string;
  name: string;
  icon: string; // emoji or icon name
  color: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  roomId: string;
  title: string;
  description?: string;
  cadenceDays: number; // repeat every X days
  lastCompletedAt: Date | null;
  nextDueAt: Date;
  createdAt: Date;
}

export interface CadencePreset {
  label: string;
  days: number;
}

export const CADENCE_PRESETS: CadencePreset[] = [
  { label: 'Daily', days: 1 },
  { label: 'Every 3 days', days: 3 },
  { label: 'Weekly', days: 7 },
  { label: 'Bi-weekly', days: 14 },
  { label: 'Monthly', days: 30 },
];
