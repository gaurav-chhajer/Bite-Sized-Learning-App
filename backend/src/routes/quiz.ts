import { Express, Request, Response } from "express";
import { generateQuizForClip } from "../services/quiz/quizGenerator";

export const registerQuizRoutes = (app: Express) => {
  app.post("/quiz/request", async (req: Request, res: Response) => {
    const { clipId } = req.body as { clipId?: string };
    if (!clipId) {
      return res.status(400).json({ error: "clipId is required" });
    }

    // TODO: Persist quiz attempt + questions to database for grading and analytics.
    const quiz = await generateQuizForClip(clipId);
    res.json(quiz);
  });
};


