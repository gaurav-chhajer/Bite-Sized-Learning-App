export type TopicId = string;
export type UserId = string;
export type ClipId = string;
export type StackId = string;
export type QuizId = string;

export interface User {
  id: UserId;
  handle: string;
  displayName: string;
}

export interface VideoClip {
  id: ClipId;
  title: string;
  creatorHandle: string;
  hashtags: string[];
  thumbnailUrl: string;
  durationSeconds: number;
  stackId?: StackId;
  topicIds?: TopicId[];
  url?: string;
}

export interface Stack {
  id: StackId;
  title: string;
  creatorHandle: string;
  description?: string;
  topicIds?: TopicId[];
  clipIds: ClipId[];
  lockedClipCount: number;
}

export interface QuizQuestion {
  id: string;
  quizId: QuizId;
  prompt: string;
  choices: string[];
  correctIndex: number;
}

export interface Topic {
  id: TopicId;
  label: string;
}

export interface StreakEvent {
  id: string;
  userId: UserId;
  date: string; // ISO date
  minutesWatched: number;
}


