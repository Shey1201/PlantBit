import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plant, PlantType, TimelineEntry } from '../types';
import { v4 as uuidv4 } from 'uuid';
import 'react-native-get-random-values';

interface PlantState {
  plants: Plant[];
  addPlant: (nickname: string, type: PlantType) => void;
  waterPlant: (id: string) => void;
  addTimelineEntry: (plantId: string, entry: Omit<TimelineEntry, 'id'>) => void;
  deletePlant: (id: string) => void;
  clearAllData: () => void;
}

export const usePlantStore = create<PlantState>()(
  persist(
    (set, get) => ({
      plants: [],
      addPlant: (nickname, type) => {
        const newPlant: Plant = {
          id: uuidv4(),
          nickname,
          type,
          created: Date.now(),
          lastInteraction: Date.now(),
          timeline: [],
        };
        set((state) => ({ plants: [...state.plants, newPlant] }));
      },
      waterPlant: (id) => {
        set((state) => ({
          plants: state.plants.map((plant) =>
            plant.id === id ? { ...plant, lastInteraction: Date.now() } : plant
          ),
        }));
      },
      addTimelineEntry: (plantId, entry) => {
        set((state) => ({
          plants: state.plants.map((plant) => {
            if (plant.id === plantId) {
              const newEntry: TimelineEntry = { ...entry, id: uuidv4() };
              return {
                ...plant,
                timeline: [newEntry, ...plant.timeline],
                lastInteraction: Date.now(), // Adding a photo also counts as interaction
              };
            }
            return plant;
          }),
        }));
      },
      deletePlant: (id) => {
        set((state) => ({
          plants: state.plants.filter((p) => p.id !== id),
        }));
      },
      clearAllData: () => {
        set({ plants: [] });
      },
    }),
    {
      name: 'plant-bit-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
