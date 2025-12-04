
import { StackSummary, VideoClip } from './types';

export const mockFeed: VideoClip[] = [
  {
    id: 'clip-1',
    title: 'Master Python Loops in 60s',
    creator: 'codeflow',
    hashtags: ['Python', 'Loops', 'Beginner'],
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'clip-2',
    title: 'Design Principles: Contrast & Rhythm',
    creator: 'designsensei',
    hashtags: ['Design', 'UI', 'SparkTips'],
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80'
  }
];

export const mockStacks: StackSummary[] = [
  {
    id: 'stack-python',
    title: 'Python Speedrun',
    creator: 'codeflow',
    progress: 0.4,
    clips: 12,
    locked: 3
  },
  {
    id: 'stack-design',
    title: 'Design in 10 Clips',
    creator: 'designsensei',
    progress: 0.7,
    clips: 10,
    locked: 1
  }
];
