import { Express, Request, Response } from "express";
import { ClipId, StackId, TopicId } from "../models/domain";
import { clips, stacks } from "../models/mockDb";

interface UpsertStackPayload {
  id?: StackId;
  title: string;
  description?: string;
  topicIds: TopicId[];
  clipIds: ClipId[];
}

interface CreateClipPayload {
  title: string;
  topicIds: TopicId[];
  durationSec: number;
  url?: string;
}

export const registerCreatorRoutes = (app: Express) => {
  // List stacks for a creator.
  app.get("/creator/stacks", (req: Request, res: Response) => {
    const { creatorId } = req.query as { creatorId?: string };

    // TODO: Replace query param with real auth (derive creator from session / token).
    const filteredStacks = creatorId
      ? stacks.filter((s) => s.creatorHandle === creatorId)
      : stacks;

    res.json({ items: filteredStacks });
  });

  // Create or update a stack in the mock DB.
  app.post("/creator/stacks", (req: Request, res: Response) => {
    const payload = req.body as UpsertStackPayload;

    if (!payload.title || !Array.isArray(payload.topicIds) || !Array.isArray(payload.clipIds)) {
      return res.status(400).json({
        error: "title, topicIds, and clipIds are required",
      });
    }

    // TODO: Use real persistence layer (e.g., Prisma + PostgreSQL) and creator ownership checks.
    let stack = stacks.find((s) => s.id === payload.id);

    if (!stack) {
      const newId: StackId = payload.id ?? `stack-${stacks.length + 1}`;
      stack = {
        id: newId,
        title: payload.title,
        creatorHandle: "creator-demo", // TODO: derive from authenticated creator.
        description: payload.description,
        topicIds: payload.topicIds,
        clipIds: payload.clipIds,
        lockedClipCount: 0,
      };
      stacks.push(stack);
    } else {
      stack.title = payload.title;
      stack.description = payload.description;
      stack.topicIds = payload.topicIds;
      stack.clipIds = payload.clipIds;
    }

    res.status(201).json(stack);
  });

  // Upload metadata for a clip (video upload is assumed external or via separate service).
  app.post("/creator/clips", (req: Request, res: Response) => {
    const payload = req.body as CreateClipPayload;

    if (!payload.title || !Array.isArray(payload.topicIds) || !payload.durationSec) {
      return res.status(400).json({
        error: "title, topicIds, and durationSec are required",
      });
    }

    // TODO: Wire to actual upload pipeline, storage, and transcription service.
    const newId: ClipId = `clip-${clips.length + 1}`;
    const newClip = {
      id: newId,
      title: payload.title,
      creatorHandle: "creator-demo", // TODO: derive from authenticated creator.
      hashtags: [],
      thumbnailUrl: "",
      durationSeconds: payload.durationSec,
      topicIds: payload.topicIds,
      url: payload.url,
    };

    clips.push(newClip);

    res.status(201).json(newClip);
  });
};
