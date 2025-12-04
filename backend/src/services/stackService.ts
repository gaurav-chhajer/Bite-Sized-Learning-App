import { clips, stacks } from "../models/mockDb";

export const listStacks = () => {
  return stacks.map((stack) => {
    const stackClips = clips.filter((c) => c.stackId === stack.id);
    return {
      id: stack.id,
      title: stack.title,
      creator: stack.creatorHandle,
      progress: stackClips.length > 0 ? 0.4 : 0,
      clips: stackClips.length,
      locked: stack.lockedClipCount,
    };
  });
};


