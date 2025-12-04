import { Express } from "express";
import { getAISummaryForUser } from "../services/ai/insightsService";

export const registerAIRoutes = (app: Express) => {
  app.get("/ai/insights", (_req, res) => {
    // TODO: Replace hardcoded user id with auth middleware / session extraction.
    const userId = "user-1";
    const summary = getAISummaryForUser(userId);
    res.json(summary);
  });
};


