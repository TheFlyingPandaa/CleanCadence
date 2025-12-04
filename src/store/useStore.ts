import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Room, Task } from '../models/types';
import { addDays, startOfDay } from 'date-fns';

interface StoreState {
  rooms: Room[];
  tasks: Task[];
  isLoading: boolean;

  // Room actions
  addRoom: (room: Omit<Room, 'id' | 'createdAt'>) => void;
  updateRoom: (id: string, updates: Partial<Room>) => void;
  deleteRoom: (id: string) => void;

  // Task actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'nextDueAt' | 'lastCompletedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;

  // Persistence
  loadData: () => Promise<void>;
  saveData: () => Promise<void>;
  resetData: () => Promise<void>;
  initializeSeedData: () => void;
}

const STORAGE_KEY = '@CleanCadence:data';

// Default rooms
const defaultRooms: Room[] = [
  {
    id: '1',
    name: 'Bathroom',
    icon: '🚿',
    color: '#3b82f6',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Kitchen',
    icon: '🍳',
    color: '#10b981',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Bedroom',
    icon: '🛏️',
    color: '#8b5cf6',
    createdAt: new Date(),
  },
  {
    id: '4',
    name: 'Living Room',
    icon: '🛋️',
    color: '#f59e0b',
    createdAt: new Date(),
  },
];

// Sample seed tasks
const seedTasks: Omit<Task, 'id' | 'createdAt'>[] = [
  {
    roomId: '1',
    title: 'Clean toilet',
    description: 'Scrub and disinfect',
    cadenceDays: 7,
    lastCompletedAt: null,
    nextDueAt: startOfDay(new Date()),
  },
  {
    roomId: '1',
    title: 'Descale shower head',
    cadenceDays: 30,
    lastCompletedAt: null,
    nextDueAt: startOfDay(addDays(new Date(), 2)),
  },
  {
    roomId: '1',
    title: 'Wash bath mats',
    cadenceDays: 14,
    lastCompletedAt: null,
    nextDueAt: startOfDay(addDays(new Date(), 1)),
  },
  {
    roomId: '2',
    title: 'Clean microwave',
    cadenceDays: 7,
    lastCompletedAt: null,
    nextDueAt: startOfDay(new Date()),
  },
  {
    roomId: '2',
    title: 'Defrost freezer',
    cadenceDays: 30,
    lastCompletedAt: null,
    nextDueAt: startOfDay(addDays(new Date(), 5)),
  },
  {
    roomId: '2',
    title: 'Clean oven',
    cadenceDays: 30,
    lastCompletedAt: null,
    nextDueAt: startOfDay(addDays(new Date(), 10)),
  },
  {
    roomId: '3',
    title: 'Wash bedsheets',
    cadenceDays: 7,
    lastCompletedAt: null,
    nextDueAt: startOfDay(new Date()),
  },
  {
    roomId: '3',
    title: 'Flip mattress',
    cadenceDays: 90,
    lastCompletedAt: null,
    nextDueAt: startOfDay(addDays(new Date(), 30)),
  },
  {
    roomId: '3',
    title: 'Dust surfaces',
    cadenceDays: 7,
    lastCompletedAt: null,
    nextDueAt: startOfDay(addDays(new Date(), -1)),
  },
];

export const useStore = create<StoreState>((set, get) => ({
  rooms: [],
  tasks: [],
  isLoading: true,

  addRoom: (room) => {
    const newRoom: Room = {
      ...room,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    set((state) => ({ rooms: [...state.rooms, newRoom] }));
    get().saveData();
  },

  updateRoom: (id, updates) => {
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === id ? { ...room, ...updates } : room
      ),
    }));
    get().saveData();
  },

  deleteRoom: (id) => {
    set((state) => ({
      rooms: state.rooms.filter((room) => room.id !== id),
      tasks: state.tasks.filter((task) => task.roomId !== id),
    }));
    get().saveData();
  },

  addTask: (task) => {
    const now = startOfDay(new Date());
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date(),
      lastCompletedAt: null,
      nextDueAt: now,
    };
    set((state) => ({ tasks: [...state.tasks, newTask] }));
    get().saveData();
  },

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    }));
    get().saveData();
  },

  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
    get().saveData();
  },

  completeTask: (id) => {
    set((state) => ({
      tasks: state.tasks.map((task) => {
        if (task.id === id) {
          const now = new Date();
          const nextDueAt = startOfDay(addDays(now, task.cadenceDays));
          return {
            ...task,
            lastCompletedAt: now,
            nextDueAt,
          };
        }
        return task;
      }),
    }));
    get().saveData();
  },

  loadData: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Convert date strings back to Date objects
        const rooms = parsed.rooms.map((room: any) => ({
          ...room,
          createdAt: new Date(room.createdAt),
        }));
        const tasks = parsed.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          lastCompletedAt: task.lastCompletedAt ? new Date(task.lastCompletedAt) : null,
          nextDueAt: new Date(task.nextDueAt),
        }));
        set({ rooms, tasks, isLoading: false });
      } else {
        // Initialize with seed data if no data exists
        get().initializeSeedData();
      }
    } catch (error) {
      console.error('Error loading data:', error);
      get().initializeSeedData();
    }
  },

  saveData: async () => {
    try {
      const { rooms, tasks } = get();
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ rooms, tasks })
      );
    } catch (error) {
      console.error('Error saving data:', error);
    }
  },

  resetData: async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      get().initializeSeedData();
    } catch (error) {
      console.error('Error resetting data:', error);
    }
  },

  initializeSeedData: () => {
    const tasks: Task[] = seedTasks.map((task, index) => ({
      ...task,
      id: `task-${index + 1}`,
      createdAt: new Date(),
    }));
    set({ rooms: defaultRooms, tasks, isLoading: false });
    get().saveData();
  },
}));
