import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";

import { registerFeedRoutes } from "./routes/feed";
import { registerStackRoutes } from "./routes/stacks";
import { registerAIRoutes } from "./routes/ai";
import { registerQuizRoutes } from "./routes/quiz";
import { registerCreatorRoutes } from "./routes/creator";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.send("Spark backend is running 🚀");
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "spark-backend" });
});

registerFeedRoutes(app);
registerStackRoutes(app);
registerAIRoutes(app);
registerQuizRoutes(app);
registerCreatorRoutes(app);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Spark backend listening on http://localhost:${PORT}`);
});


