
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';

export interface AISummary {
  streak: number;
  dailyWatchMinutes: number;
  weakSpots: string[];
  resumeStack?: string;
}

export const useAIInsights = () =>
  useQuery<AISummary>({
    queryKey: ['ai-insights'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_BASE_URL}/ai/insights`);
      return data;
    }
  });
