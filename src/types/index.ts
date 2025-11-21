export type MoodType = 'happy' | 'excited' | 'peaceful' | 'neutral' | 'anxious' | 'frustrated' | 'sad';
export interface Entry {
  id: number;
  title: string;
  content: string;
  mood: string;
  date: string;
  updatedAt?: string;
}
export interface User {
  email: string;
  provider?: string;
}
// Analytics related types
export interface PieChartDataItem {
  name: string;
  value: number;
  emoji: string;
}
export interface LineChartDataItem {
  date: string;
  moodScore: number;
  mood: string;
}
export interface MoodStatistics {
  totalEntries: number;
  mostFrequentMood: MoodType | null;
  averageScore: string;
}
export interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: LineChartDataItem;
  }>;
}