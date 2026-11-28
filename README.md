# Career Clarity & Skill Gap Analyzer

A full-stack student career-guidance platform built around a simple journey: explore a career, assess your current skills, understand the gaps, and follow a focused learning roadmap.

## Highlights
- Career library with 34 role profiles, including a dedicated Data Analyst path.
- Guided career-match questionnaire.
- Skill self-assessment for a selected career.
- Readiness indicator calculated from self-reported skill levels.
- Skill-gap results, roadmap milestones, XP and progress tracking.
- Learning resources with free options and paid course options.
- Expanded Data Analytics resources: Excel, SQL, Statistics, Python, Pandas, Data Cleaning, Data Visualization, Power BI, Tableau and Data Modeling.
- JWT authentication and bcrypt password hashing.
- Local JSON storage by default; optional MongoDB mode.

## Technology stack
- Frontend: React 19, Vite, React Router, Lucide icons, CSS.
- Backend: Node.js, Express.
- Authentication: JWT + bcryptjs.
- Data: JSON files by default; optional MongoDB/Mongoose.

## Run locally
Use Node.js 20+ (recommended). Open two terminals.

### 1. Backend
```bash
cd server
npm install
npm run dev
```
Backend: http://localhost:5000
Health check: http://localhost:5000/api/health

### 2. Frontend
```bash
cd client
npm install
npm run dev
```
Frontend: http://localhost:5173

Register a new account to try the app. The included users.json is intentionally empty so no personal/demo account is distributed.

## Main user journey
Home → Register/Login → Career Explorer or Career Match → Career Details → Skill Assessment → Skill Gap Results → Roadmap → Learning Resources → Progress.

## Data Analytics example
The Data Analyst role highlights Excel, SQL and Power BI as core skills, supported by Statistics, Python, Pandas, Data Cleaning, Data Visualization and Communication. The resources page includes a featured starter path and links to free learning material and course options.

## Database options
The default mode is local JSON and works without MongoDB. For MongoDB, configure `server/.env` using the example file, set `DB_MODE=mongo`, provide `MONGO_URI`, and run `npm run seed` from the server folder.

## Important project note
The readiness score is based on a student's self-assessment; it is a guidance indicator, not a validated employability score. The current career-match and skill-gap logic is rule-based, not an AI model. Course links point to official learning resources or course catalogs and should be checked for current availability, pricing and regional access.
