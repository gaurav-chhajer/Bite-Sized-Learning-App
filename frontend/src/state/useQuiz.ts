
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';

export const useQuiz = () =>
  useMutation({
    mutationFn: async (clipId: string) => {
      const { data } = await axios.post(`${API_BASE_URL}/quiz/request`, { clipId });
      return data;
    },
    meta: { todo: 'Display quiz modal with AI questions' }
  });
