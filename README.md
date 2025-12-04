# Spark: The Micro-Learning Network

Spark merges TikTok-style vertical discovery with Udemy-like structured stacks. This mono-repo ships starter code for the web app, backend services, mobile app, and documentation.

## Structure
- `frontend/`: React + Vite + Tailwind experience for feed, stacks, AI dashboard, creator studio, and onboarding.
- `backend/`: Node.js + Express service layer with modular domain services, AI stubs, and PostgreSQL-ready models.
- `mobile/`: React Native Expo starter mirroring key learner and creator flows.
- `docs/`: Product and architecture references.

## Quickstart
```bash
cd spark/frontend && npm install && npm run dev
cd ../backend && npm install && npm run dev
cd ../mobile && npm install && npm run start
```

Copy `.env.example` files in each package to `.env` and populate secrets such as `OPENAI_API_KEY`, `DATABASE_URL`, etc.

## Extending Spark
- Drop new AI providers via the strategy interfaces in `backend/src/services/quiz/quizGenerator.ts`.
- Add screens by composing layout primitives in `frontend/src/components/ui` and `mobile/src/components`.
- Hook real data stores by replacing the mock repositories declared in `backend/src/models`.

## Roadmap Ideas
- Real-time co-learning rooms with WebSockets.
- Creator payout dashboard w/ retention-weighted rewards.
- Advanced streak mechanics with seasonal ladders.
