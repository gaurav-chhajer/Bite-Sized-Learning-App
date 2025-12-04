# Spark Product Architecture

## Experience Goals
- **Learners**: scroll vertical clips, auto-add to stacks, unlock gated lessons through micro-quizzes, and monitor streaks in the AI dashboard.
- **Creators**: upload/record 30?90s clips, auto-caption + tag, bundle into stacks, and earn rewards tied to learner quiz performance.

## System Overview
1. **Clients** (web + mobile) built with React/React Native, featuring dark OLED palettes with neon accents.
2. **Backend Services** modularized by domain (auth, feed, creator, quiz AI, analytics) behind an Express API.
3. **Data Layer** modeled for Users, VideoClips, Stacks, QuizQuestions, Topics, Rewards, and StreakEvents (see `backend/src/models`).
4. **AI Layer** exposes stubs for quiz generation, TL;DR summaries, and personalized curriculum suggestions. Real models plug in via provider interfaces.

## Key Flows
- **Feed**: ranking combines streak recency, topic affinity, and creator freshness; TL;DR summary generated when a learner skips a clip.
- **Stack Progression**: each stack contains 10?15 clips; locked clips unlock once the associated quiz passes.
- **Creator Rewards**: analytics engine batches daily to compute retention-weighted payouts (quiz pass rate * completion time) with 20% platform fee.

## Tech Choices
- React + Tailwind (web), React Native (mobile), Node/Express (backend), PostgreSQL, WebSockets, OpenAI-compatible AI endpoints.
- Environment-driven configuration via `.env` and typed config helpers.

## Future Enhancements
- Serverless ingestion for video uploads.
- Multi-model experimentation harness for quiz difficulty tuning.
- Advanced personalization graphs combining collaborative filtering + semantic embeddings.
