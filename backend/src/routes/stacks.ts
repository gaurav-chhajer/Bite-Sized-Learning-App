import { Express } from "express";
import { listStacks } from "../services/stackService";

export const registerStackRoutes = (app: Express) => {
  app.get("/stacks", (_req, res) => {
    const items = listStacks();
    res.json({ items });
  });
};


