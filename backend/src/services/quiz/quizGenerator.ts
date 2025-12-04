import { ClipId } from "../../models/domain";

export interface GeneratedQuizQuestion {
  id: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
}

export interface GeneratedQuiz {
  clipId: ClipId;
  questions: GeneratedQuizQuestion[];
}

export const generateQuizForClip = async (
  clipId: ClipId
): Promise<GeneratedQuiz> => {
  // TODO: Plug in real AI provider (e.g., OpenAI) using the clip transcript.
  // - Fetch transcript for clipId
  // - Call AI model to generate questions
  // - Persist questions in QuizQuestions table / collection

  return {
    clipId,
    questions: [
      {
        id: "q1",
        prompt: "What is the primary topic of this clip?",
        choices: ["Python loops", "CSS grids", "Database indexing", "React hooks"],
        correctIndex: 0,
      },
    ],
  };
};


