# 🦊 Lingo — Interactive Language Learning Platform

Lingo is a full-stack language learning web application inspired by
Duolingo's interactive learning experience. It helps learners practice
Spanish through bite-sized lessons, interactive exercises, immediate
feedback and gamified progression.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)

## 🚀 Live Demo

| Resource | Link |
|----------|------|
| Live Application | [Launch Lingo](https://lingo-language-learning-two.vercel.app) |
| Backend API | [FastAPI Backend](https://lingo-language-learning-production-33395982.up.railway.app) |
| API Documentation | [Swagger UI](https://lingo-language-learning-production-33395982.up.railway.app/docs) |
| Source Code | [GitHub Repository](https://github.com/arjunsachdeva1/lingo-language-learning) |

## 📖 Project Overview

Lingo provides a structured learning experience where users progress
through Spanish lessons, earn XP, maintain daily streaks and unlock
achievements.

The application uses a seeded Spanish course and a default learner
account so reviewers can explore its functionality immediately without
creating an account.

## ✨ Features

### Interactive Learning Path

- Sequential lesson progression
- Locked, available and completed lessons
- Skill-level progress indicators
- Color-coded learning units
- Dynamic learner statistics
- Personalized learning recommendations

### Lesson Player

Five interactive exercise formats are supported.

| Exercise Type | Description |
|--------------|-------------|
| Multiple Choice | Select the correct translation |
| Translation | Construct answers using a word bank |
| Match Pairs | Match Spanish words with English translations |
| Fill in the Blank | Select the missing word |
| Type the Answer | Enter a Spanish translation manually |

### Gamification

- XP rewards for completed lessons
- Daily learning streaks
- Hearts deduction for incorrect answers
- Hearts refill functionality
- Daily XP goals
- Dynamic leaderboard
- Automatic achievement unlocking
- Lesson completion celebrations

### User Experience

- Responsive interface
- Animated lesson feedback
- Interactive lesson progress bar
- Original SVG fox mascot named Fio
- Confetti celebrations
- Spanish pronunciation using browser speech synthesis
- Spanish special character keyboard
- Exit confirmation and out-of-hearts modals

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js | Application routing and UI |
| Language | TypeScript | Type-safe frontend development |
| Styling | Tailwind CSS | Responsive styling |
| Backend | FastAPI | REST API development |
| Backend Language | Python | Application and business logic |
| Database | SQLite | Persistent relational storage |
| ORM | SQLAlchemy | Database models and queries |
| Validation | Pydantic | Request validation |
| Animations | Framer Motion | Interactive transitions |
| Icons | Lucide React | Interface icons |
| Celebrations | Canvas Confetti | Completion effects |
| Frontend Hosting | Vercel | Frontend deployment |
| Backend Hosting | Railway | API deployment |
| Version Control | Git and GitHub | Source code management |

## 🏗️ System Architecture

The application follows a client-server architecture with separate
frontend and backend deployments.

```mermaid
flowchart TD
    A[User Browser] --> B[Next.js Frontend]
    B --> C[API Client]
    C -->|HTTP Requests| D[FastAPI Backend]
    D --> E[Request Validation]
    E --> F[Business Logic]
    F --> G[SQLAlchemy ORM]
    G --> H[(SQLite Database)]
    H --> G
    G --> F
    F --> D
    D -->|JSON Responses| C
    C --> B
```

### Frontend

The frontend manages the user interface, navigation, exercise
interactions, animations and temporary lesson state.

A centralized API client in `frontend/lib/api.ts` handles communication
with the backend.

### Backend

FastAPI handles application logic, including:

- Exercise answer validation
- Lesson access control
- XP calculation
- Hearts management
- Streak calculation
- Achievement evaluation
- Progress persistence

### Database

SQLite stores course content and learner progress. SQLAlchemy provides
a Python-based interface for defining relational models and performing
database operations.

The deployed database uses a Railway persistent volume.

## 📂 Project Structure

| File or Directory | Responsibility |
|-------------------|----------------|
| `backend/main.py` | Application initialization and dashboard APIs |
| `backend/database.py` | Database connection and session management |
| `backend/models.py` | SQLAlchemy database models |
| `backend/lessons.py` | Lesson APIs and gamification logic |
| `backend/seed.py` | Initial course and learner data |
| `backend/requirements.txt` | Python dependencies |
| `frontend/app/` | Application pages and routing |
| `frontend/app/lesson/[id]/` | Dynamic lesson player |
| `frontend/app/profile/` | Learner profile |
| `frontend/app/leaderboard/` | XP rankings |
| `frontend/app/achievements/` | Achievement tracking |
| `frontend/components/` | Reusable UI components |
| `frontend/lib/api.ts` | API client and TypeScript interfaces |
| `frontend/app/globals.css` | Global styling and animations |
| `README.md` | Project documentation |

## 🗄️ Database Design

The database consists of 11 relational tables.

| Table | Responsibility |
|-------|----------------|
| users | Learner details, XP, streaks, hearts and gems |
| courses | Language course information |
| units | Course sections |
| skills | Learning topics within units |
| lessons | Individual lessons and XP rewards |
| exercises | Exercise questions, options and answers |
| user_progress | Lesson completion records |
| daily_activity | Daily XP and activity history |
| achievements | Available achievement definitions |
| user_achievements | Achievements earned by learners |
| solved_exercises | Successfully answered exercises before completion |

### Entity Relationship Diagram

```mermaid
erDiagram
    COURSES ||--o{ UNITS : contains
    UNITS ||--o{ SKILLS : contains
    SKILLS ||--o{ LESSONS : contains
    LESSONS ||--o{ EXERCISES : contains

    USERS ||--o{ USER_PROGRESS : records
    LESSONS ||--o{ USER_PROGRESS : tracks

    USERS ||--o{ DAILY_ACTIVITY : logs

    USERS ||--o{ USER_ACHIEVEMENTS : earns
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : defines

    USERS ||--o{ SOLVED_EXERCISES : solves
    EXERCISES ||--o{ SOLVED_EXERCISES : references
```

### Database Design Decisions

- Foreign keys maintain relationships between course entities.
- Unique constraints prevent duplicate completion and achievement records.
- JSON columns support different exercise formats and answer structures.
- Daily activity is stored separately to track date-based progress.
- Solved exercise records allow the backend to validate lesson completion.
- SQLite keeps installation and deployment lightweight.

## 🔌 API Overview

Interactive API documentation is available through Swagger UI.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Check backend availability |
| GET | `/profile` | Retrieve learner statistics |
| GET | `/path` | Retrieve learning path and lesson states |
| GET | `/leaderboard` | Retrieve XP-based rankings |
| GET | `/achievements` | Retrieve achievement status |
| GET | `/lessons/{lesson_id}` | Retrieve lesson exercises |
| POST | `/exercises/{exercise_id}/check` | Validate an answer |
| POST | `/lessons/{lesson_id}/complete` | Complete a lesson and award XP |
| POST | `/hearts/refill` | Restore learner hearts |

### Example Answer Validation

Request body:

```json
{
  "answer": "Hello"
}
```

Example response:

```json
{
  "correct": true,
  "correct_answer": "Hello",
  "hearts": 5,
  "out_of_hearts": false
}
```

## 🎮 Learning and Gamification Logic

### Lesson Progression

```mermaid
flowchart TD
    A[Select available lesson] --> B[Load exercises]
    B --> C[Submit answer]
    C --> D{Correct answer?}
    D -->|No| E[Deduct one heart]
    E --> F{Hearts remaining?}
    F -->|Yes| C
    F -->|No| G[Refill hearts]
    G --> C
    D -->|Yes| H[Record solved exercise]
    H --> I{All exercises solved?}
    I -->|No| C
    I -->|Yes| J[Award XP and update progress]
    J --> K[Update streak and achievements]
    K --> L[Unlock next lesson if available]
```

### Reward Rules

| Activity | Reward or Effect |
|----------|------------------|
| First lesson completion | 10 XP |
| Repeat lesson completion | 5 XP |
| Incorrect answer | Lose one heart |
| Hearts refill | Restore to five hearts |
| Daily XP target | 30 XP |
| Consecutive learning days | Increase streak |
| Missed learning days | Restart streak on next completion |

### Achievements

| Achievement | Requirement |
|-------------|-------------|
| First Steps | Complete the first lesson |
| On Fire | Maintain a 3-day streak |
| Scholar | Earn 100 XP |
| Champion | Earn 500 XP |
| Dedicated | Maintain a 7-day streak |

## 🌱 Seed Data

The database initialization script provides the following sample data.

| Entity | Count |
|--------|-------|
| Language Courses | 1 |
| Units | 3 |
| Skills | 6 |
| Lessons | 12 |
| Exercises | 60 |
| Learner Accounts | 10 |
| Achievement Definitions | 5 |
| Exercise Formats | 5 |

### Course Content

| Unit | Skills |
|------|--------|
| Spanish Basics | Greetings, Basics |
| Everyday Life | Food, Family |
| Explore the World | Animals, Colors |

The seed script checks for existing course data before inserting
records to avoid duplicate seeding during normal restarts.

## ⚙️ Local Installation

### Prerequisites

- Node.js 22 or a compatible newer version
- Python 3.13 or 3.14
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/arjunsachdeva1/lingo-language-learning.git
cd lingo-language-learning
```

### 2. Set up the backend

```bash
cd backend
python3 -m venv venv
```

Activate the virtual environment.

macOS and Linux:

```bash
source venv/bin/activate
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Initialize and seed the database:

```bash
python seed.py
```

Start the backend:

```bash
python -m uvicorn main:app --reload
```

Backend: http://127.0.0.1:8000

Swagger documentation: http://127.0.0.1:8000/docs

### 3. Set up the frontend

Open a second terminal in the repository root.

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

### 4. Production build

```bash
npm run build
npm start
```

Stop the frontend development server before starting the production
server on the same port.

## 🔐 Environment Variables

### Frontend

Create `frontend/.env.local` if you need to override the default
local API address.

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### Backend

The backend reads configuration from environment variables.

| Variable | Purpose |
|----------|---------|
| FRONTEND_URL | Allowed deployed frontend origin |
| DATA_DIR | Custom SQLite storage directory |
| RAILWAY_VOLUME_MOUNT_PATH | Railway-provided volume location |
| PORT | Hosting platform's assigned server port |

For local development, the backend defaults to a SQLite database
inside the backend directory.

## ☁️ Deployment

### Frontend — Vercel

- Framework preset: Next.js
- Root directory: `frontend`
- Build command: `npm run build`
- Environment variable: `NEXT_PUBLIC_API_URL`

### Backend — Railway

- Root directory: `/backend`
- Database: SQLite
- Persistent volume mount path: `/data`
- Environment variable: `FRONTEND_URL`

Start command:

```bash
python seed.py && python -m uvicorn main:app --host 0.0.0.0 --port $PORT
```

The backend initializes sample data when necessary before starting
the application server.

CORS configuration allows the deployed frontend to communicate with
the backend.

## 🧪 Manual Testing Guide

| Test | Expected Behaviour |
|------|-------------------|
| Open dashboard | Learner statistics and course content load |
| Select locked lesson | Lesson remains inaccessible |
| Submit correct answer | Positive feedback appears |
| Submit incorrect answer | One heart is deducted |
| Exhaust hearts | Refill modal appears |
| Refill hearts | Hearts return to five |
| Complete a new lesson | XP increases and the next lesson unlocks |
| Repeat a lesson | Practice XP is awarded |
| Refresh browser | Saved learner progress is retained |
| Open leaderboard | Learners are ranked by XP |
| Open profile | Current learner statistics appear |
| Open achievements | Earned and locked badges appear |

## 💡 Assumptions and Limitations

- The application uses a default learner named Alex.
- Visitors share the same demo learner's progress.
- Authentication is simplified for assignment evaluation.
- One Spanish course is provided.
- Leaderboard competitors are seeded users.
- Gems are illustrative and have no purchase functionality.
- Hearts can be restored through a simulated refill.
- Pronunciation depends on browser speech synthesis support.
- Settings are currently a placeholder.
- Daily activity follows the backend server's calendar date.
- SQLite is suitable for the current small-scale demonstration.
- Hosting availability is subject to the hosting providers' usage limits.

## 🔮 Future Improvements

- Individual learner authentication
- Multiple language courses
- Adaptive difficulty based on learner performance
- Speech recognition and pronunciation scoring
- Timed practice challenges
- Dark mode
- Automated API and end-to-end testing

## 👨‍💻 Author

**Arjun Sachdeva**

[GitHub Profile](https://github.com/arjunsachdeva1)

Developed as a full-stack engineering take-home assignment.

AI-assisted development was used for implementation guidance,
debugging and documentation.

This independent educational project uses original implementation
and mascot artwork. It is not affiliated with Duolingo.