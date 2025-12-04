
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { StackSummary } from './types';

export const useStacks = () =>
  useQuery<StackSummary[]>({
    queryKey: ['stacks'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_BASE_URL}/stacks`);
      return data.items;
    }
  });
