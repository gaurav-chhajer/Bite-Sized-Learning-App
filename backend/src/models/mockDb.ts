import { Stack, StreakEvent, Topic, User, VideoClip } from "./domain";

// In-memory mock data to keep the backend self-contained.
// TODO: Replace this with a real database or ORM models (e.g., Prisma + PostgreSQL).

export const users: User[] = [
  {
    id: "user-1",
    handle: "learner1",
    displayName: "Spark Learner",
  },
];

export const topics: Topic[] = [
  { id: "topic-python", label: "Python" },
  { id: "topic-design", label: "Design" },
];

export const clips: VideoClip[] = [
  {
    id: "clip-1",
    title: "Master Python Loops in 60s",
    creatorHandle: "codeflow",
    hashtags: ["Python", "Loops", "Beginner"],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    durationSeconds: 60,
    stackId: "stack-python",
    topicIds: ["topic-python"],
  },
  {
    id: "clip-2",
    title: "Design Principles: Contrast & Rhythm",
    creatorHandle: "designsensei",
    hashtags: ["Design", "UI", "SparkTips"],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    durationSeconds: 75,
    stackId: "stack-design",
    topicIds: ["topic-design"],
  },
];

export const stacks: Stack[] = [
  {
    id: "stack-python",
    title: "Python Speedrun",
    creatorHandle: "codeflow",
    description: "Go from zero to productive Python in under an hour.",
    topicIds: ["topic-python"],
    clipIds: ["clip-1"],
    lockedClipCount: 3,
  },
  {
    id: "stack-design",
    title: "Design in 10 Clips",
    creatorHandle: "designsensei",
    description: "Core UI design principles in a tight micro-course.",
    topicIds: ["topic-design"],
    clipIds: ["clip-2"],
    lockedClipCount: 1,
  },
];

export const streakEvents: StreakEvent[] = [
  {
    id: "streak-1",
    userId: "user-1",
    date: new Date().toISOString().slice(0, 10),
    minutesWatched: 18,
  },
];


