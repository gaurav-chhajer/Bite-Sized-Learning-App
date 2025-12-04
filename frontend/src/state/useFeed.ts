
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { VideoClip } from './types';

export const useFeed = () =>
  useQuery<VideoClip[]>({
    queryKey: ['feed'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_BASE_URL}/feed`);
      return data.items;
    },
    staleTime: 30_000,
    retry: 1
  });
