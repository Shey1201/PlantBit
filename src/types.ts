export type PlantType = 'Leaf' | 'Flower' | 'Succulent';

export type PlantStatus = 'Happy' | 'Quiet' | 'Thirsty';

export interface TimelineEntry {
  id: string;
  date: number; // Timestamp
  photoUri: string;
  note?: string;
  weather?: string;
  tag?: string;
}

export interface Plant {
  id: string;
  nickname: string;
  type: PlantType;
  created: number;
  lastInteraction: number;
  timeline: TimelineEntry[];
}
