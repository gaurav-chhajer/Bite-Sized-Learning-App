## Spark Backend (`spark/backend`)

This package is a **Node + Express + TypeScript** service that backs the Spark web client.  
It exposes JSON APIs for the learning feed, stacks, creator studio, quizzes, and AI insights.

### Folder structure

- **`src/server.ts`**
  - Boots the Express app on port **4000**.
  - Wires middleware (CORS, JSON parsing, logging) and registers all route modules.
- **`src/models/`**
  - `domain.ts` – core TypeScript types:
    - `User`, `VideoClip`, `Stack`, `QuizQuestion`, `Topic`, `StreakEvent` and related ID aliases.
    - `VideoClip` includes `durationSeconds`, optional `topicIds`, and optional `url` for uploaded clips.
    - `Stack` includes `description?`, `topicIds?`, `clipIds`, and `lockedClipCount`.
  - `mockDb.ts` – in‑memory arrays for `users`, `topics`, `clips`, `stacks`, and `streakEvents`.
    - **TODO:** Replace with a real DB / ORM (e.g., PostgreSQL + Prisma) in production.
- **`src/services/`**
  - `feedService.ts` – returns the learner feed.
  - `stackService.ts` – maps stacks + clips into the `StackSummary` shape expected by the frontend.
  - `ai/insightsService.ts` – builds an `AISummary` object from streak events and stacks.
  - `quiz/quizGenerator.ts` – AI stub for generating quiz questions from a clip.
- **`src/routes/`**
  - `feed.ts` – `/feed` routes.
  - `stacks.ts` – `/stacks` routes.
  - `ai.ts` – `/ai/insights` route.
  - `quiz.ts` – `/quiz/request` route.
  - `creator.ts` – `/creator/*` APIs for creator stacks and clips.

---

## HTTP API

All responses are JSON. Base URL (in dev): `http://localhost:4000`.

### Feed

- **GET `/feed`**
  - **Description**: Returns the vertical learning feed.
  - **Request**: no body.
  - **Response**:
    ```json
    {
      "items": [
        {
          "id": "clip-1",
          "title": "Master Python Loops in 60s",
          "creatorHandle": "codeflow",
          "hashtags": ["Python", "Loops", "Beginner"],
          "thumbnailUrl": "https://…",
          "durationSeconds": 60,
          "stackId": "stack-python",
          "topicIds": ["topic-python"],
          "url": "https://… (optional)"
        }
      ]
    }
    ```
  - **Used by**: frontend `useFeed` hook.

### Stacks

- **GET `/stacks`**
  - **Description**: Lists all stacks in the system, summarized for the stack screen.
  - **Request**: no body.
  - **Response** (shape matches frontend `StackSummary`):
    ```json
    {
      "items": [
        {
          "id": "stack-python",
          "title": "Python Speedrun",
          "creator": "codeflow",
          "progress": 0.4,
          "clips": 12,
          "locked": 3
        }
      ]
    }
    ```
  - **Used by**: frontend `useStacks` hook.

### AI Dashboard

- **GET `/ai/insights`**
  - **Description**: Returns AI‑driven learning insights for the current user.
  - **Request**: no body (user is currently hardcoded).
  - **Response**:
    ```json
    {
      "streak": 5,
      "dailyWatchMinutes": 18,
      "weakSpots": ["Python loops", "Figma constraints"],
      "resumeStack": "stack-python"
    }
    ```
  - **Used by**: frontend `useAIInsights` hook.
  - **TODO:** Replace the hardcoded `user-1` with real auth/session integration.

### Quiz (AI stub)

- **POST `/quiz/request`**
  - **Description**: Requests an auto‑generated quiz for a specific clip.
  - **Request body**:
    ```json
    {
      "clipId": "clip-1"
    }
    ```
  - **Response**:
    ```json
    {
      "clipId": "clip-1",
      "questions": [
        {
          "id": "q1",
          "prompt": "What is the primary topic of this clip?",
          "choices": [
            "Python loops",
            "CSS grids",
            "Database indexing",
            "React hooks"
          ],
          "correctIndex": 0
        }
      ]
    }
    ```
  - **Used by**: frontend `useQuiz` mutation (currently just triggers the request).
  - **TODO:** Persist generated quiz questions + attempts for grading and analytics.

### Creator APIs

- **GET `/creator/stacks?creatorId=codeflow`**
  - **Description**: Lists stacks for a given creator handle.
  - **Query params**:
    - `creatorId` – optional, filters by `Stack.creatorHandle` when provided.
  - **Response**:
    ```json
    {
      "items": [
        {
          "id": "stack-python",
          "title": "Python Speedrun",
          "creatorHandle": "codeflow",
          "description": "Go from zero to productive Python in under an hour.",
          "topicIds": ["topic-python"],
          "clipIds": ["clip-1"],
          "lockedClipCount": 3
        }
      ]
    }
    ```
  - **TODO:** Derive the creator from auth/session instead of a query param.

- **POST `/creator/stacks`**
  - **Description**: Creates or updates a stack in the mock DB.
  - **Request body**:
    ```json
    {
      "id": "stack-python",            // optional, for updates
      "title": "Python Speedrun",
      "description": "Optional description",
      "topicIds": ["topic-python"],
      "clipIds": ["clip-1", "clip-2"]
    }
    ```
  - **Response** (the upserted `Stack`):
    ```json
    {
      "id": "stack-python",
      "title": "Python Speedrun",
      "creatorHandle": "creator-demo",
      "description": "Optional description",
      "topicIds": ["topic-python"],
      "clipIds": ["clip-1", "clip-2"],
      "lockedClipCount": 0
    }
    ```
  - **Behavior**:
    - If `id` matches an existing stack, it is updated.
    - Otherwise, a new stack ID is generated (`stack-{n}`) and pushed into `mockDb.stacks`.
  - **TODOs**:
    - Enforce ownership (creator can only mutate their own stacks).
    - Persist via a real DB instead of the in‑memory arrays.

- **POST `/creator/clips`**
  - **Description**: Adds a new clip’s metadata to the mock DB.
  - **Request body**:
    ```json
    {
      "title": "New Spark Clip",
      "topicIds": ["topic-python"],
      "durationSec": 60,
      "url": "https://cdn.example.com/video.mp4"
    }
    ```
  - **Response**:
    ```json
    {
      "id": "clip-3",
      "title": "New Spark Clip",
      "creatorHandle": "creator-demo",
      "hashtags": [],
      "thumbnailUrl": "",
      "durationSeconds": 60,
      "topicIds": ["topic-python"],
      "url": "https://cdn.example.com/video.mp4"
    }
    ```
  - **Behavior**:
    - Generates an ID `clip-{n}` and appends the new clip to `mockDb.clips`.
  - **TODOs**:
    - Integrate with real upload + storage (S3/GCS), and generate a thumbnail.
    - Trigger transcription + quiz generation pipeline after upload.

---

## AI extension points

- **`services/quiz/quizGenerator.ts`**
  - Defines `generateQuizForClip(clipId)` returning a structured quiz.
  - **Intended flow**:
    1. Fetch clip transcript for the provided `clipId`.
    2. Call an AI provider (e.g., OpenAI, Anthropic) to generate questions.
    3. Store `QuizQuestion` records in a real DB for grading and analytics.
  - Currently returns a hard‑coded single question as a **stub**.

- **`services/ai/insightsService.ts`**
  - Produces the `AISummary` used by the AI Dashboard:
    - streak, daily watch minutes, weak spots, and `resumeStack`.
  - **Intended flow**:
    - Aggregate `StreakEvent` and quiz performance data per user.
    - Feed into personalization models to suggest stacks/topics and surface weak spots.
  - Currently computes values from mock streak events + stacks as a **stub**.

- **Transcript → Quiz pipeline**
  - A full implementation would connect:
    1. **Upload** via `/creator/clips` → store video + metadata.
    2. **Transcription service** (e.g., Whisper/OpenAI Speech) to produce a transcript.
    3. **Quiz generation** via `generateQuizForClip` against the transcript.
    4. **Quiz storage & delivery** through `/quiz/request` and future quiz/grade APIs.
  - This skeleton provides the surfaces (`creator` routes, quiz service) where those components will plug in.


