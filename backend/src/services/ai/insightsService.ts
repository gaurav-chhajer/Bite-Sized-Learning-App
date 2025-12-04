import { stacks, streakEvents } from "../../models/mockDb";

export interface AISummary {
  streak: number;
  dailyWatchMinutes: number;
  weakSpots: string[];
  resumeStack?: string;
}

export const getAISummaryForUser = (userId: string): AISummary => {
  // TODO: Replace with real analytics pipeline & personalization graph.
  const today = new Date().toISOString().slice(0, 10);
  const todayEvents = streakEvents.filter(
    (e) => e.userId === userId && e.date === today
  );

  return {
    streak: 5,
    dailyWatchMinutes:
      todayEvents.reduce((sum, e) => sum + e.minutesWatched, 0) || 18,
    weakSpots: ["Python loops", "Figma constraints"],
    resumeStack: stacks[0]?.id,
  };
};


