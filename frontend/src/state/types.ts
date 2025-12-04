
export interface VideoClip {
  id: string;
  title: string;
  creator: string;
  hashtags: string[];
  thumbnail: string;
}

export interface StackSummary {
  id: string;
  title: string;
  creator: string;
  progress: number;
  clips: number;
  locked: number;
}
