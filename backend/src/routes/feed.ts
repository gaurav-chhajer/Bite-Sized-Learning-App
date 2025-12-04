import { Express } from "express";
import { getFeedForUser } from "../services/feedService";

export const registerFeedRoutes = (app: Express) => {
  app.get("/feed", (_req, res) => {
    const items = getFeedForUser();
    res.json({ items });
  });
};


