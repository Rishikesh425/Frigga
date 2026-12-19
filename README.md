# Job Portal Tracker (Interview Manager)

> A full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) recruitment and multi-round interview tracking application built by **Rishikesh Paladugu**.

![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.x-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## Table of Contents

- [1. Overview & Problem Statement](#1-overview--problem-statement)
- [2. Features & Functionality](#2-features--functionality)
- [3. Application Flow Structure](#3-application-flow-structure)
- [4. Technologies Used](#4-technologies-used)
- [5. Application Architecture](#5-application-architecture)
- [6. API Endpoints & Error Handling](#6-api-endpoints--error-handling)
- [7. Setup & Installation](#7-setup--installation)
- [8. Running the Application](#8-running-the-application)
- [9. Testing, Debugging & Known Limitations](#9-testing-debugging--known-limitations)
- [10. Screenshots](#10-screenshots)
- [11. AI Development Experience (Code0)](#11-ai-development-experience-code0)

---

## 1. Overview & Problem Statement

Hiring teams often manage job openings, candidates, interview rounds, interviewer availability, and round feedback across scattered spreadsheets and messages—leading to double-booked interviewers, inconsistent hiring stages per role, and stale candidate statuses.

**Job Portal Tracker (Interview Manager)** solves this with a centralized full-stack MERN workflow that:
- Lets recruiters configure **per-role round counts (`1–10`) and custom round plans** upfront before applicants apply.
- Enforces **double-booking protection** and **live interviewer availability** automatically.
- Synchronizes **applicant statuses** across scheduled, in-progress, hold, offered, and rejected states, archiving finalized candidates cleanly.

---

## 2. Features & Functionality

| Module | Route | Capabilities |
| :--- | :--- | :--- |
| **Dashboard** | `/` | Real-time counts for Applicants, Interviewers, Rounds, and **Pipeline Snapshot** donut chart (`In Progress`, `Offered`, `Rejected`), synced every 5 seconds. |
| **Roles** | `/roles` | Create/delete roles, toggle openings (`Yes`/`No`), configure `totalRounds` (`1–10`), and customize the upfront **Round Plan** (Round 1 … Final Round). |
| **Interview Types** | `/interview-types` | Manage reusable round templates (`name`, `type`, `duration` in minutes). |
| **Interviewers** | `/interviewers` | Add/delete interviewers by role, view live `Available` / `Assigned` status with **Current Assignment**, and filter availability by date. |
| **Applicants** | `/applicants` | Add/delete applicants (including `Phone`, `Email`, `LinkedIn`, `Role`, `Source`, `Experience`), sort by waiting time/recency, switch between **Active** and **Archived**, and schedule rounds. |
| **Interview Rounds** | `/interview-rounds` | Complete audit table displaying Applicant, Interviewer, `Round X / Y`, Round Name, Scheduled At, Status, and Feedback. |
| **Results** | `/results` | Review each candidate's latest active round (`Round X of Y`), submit feedback, lock outcomes, gate `Offered` to the final round, and block moving past the final round. |

---

## 3. Application Flow Structure

### A. End-to-End Hiring Workflow

```mermaid
flowchart TD
    A["1. Configure Setup\nCreate Interview Types, Roles (totalRounds + roundPlan) & Interviewers"] --> B["2. Add Applicant (/applicants)\nStarts in Active tab as New (or Hold if role closed)"]
    B --> C["3. Schedule Round (/applicants -> Schedule)\nAuto-fills Round X of Y & Role's planned round name\nChecks conflicts (Applicant & Interviewer not already Scheduled)"]
    C --> D["Interviewer -> Assigned\nApplicant -> To Be Scheduled (future) or In Progress (now/past)"]
    D --> E["4. Evaluate Round (/results)\nEnter Feedback & Select Outcome"]
    E --> F{"Outcome Selected"}
    F -->|"Hold"| G["Round stays open on Hold\nInterviewer -> Available"]
    F -->|"Move to Next Round (Round < N)"| H["Round Locked (Passed)\nInterviewer -> Available\nApplicant -> To Be Scheduled"]
    H --> C
    F -->|"Offered (Final Round N only)"| I["Round Locked (Offered)\nInterviewer -> Available\nApplicant -> Archived (Offered)"]
    F -->|"Rejected (Any Round)"| J["Round Locked (Rejected)\nInterviewer -> Available\nApplicant -> Archived (Rejected)"]
```

### B. Applicant Status Lifecycle

```mermaid
stateDiagram-v2
    [*] --> New: Applicant Created (Open Role)
    [*] --> Hold: Applicant Created (Closed Role)
    New --> ToBeScheduled: Round Scheduled (Future)
    New --> InProgress: Round Scheduled (Now / Past)
    ToBeScheduled --> InProgress: Scheduled Time Reached
    InProgress --> Hold: Result = Hold
    Hold --> InProgress: Result Updated
    InProgress --> ToBeScheduled: Result = Passed (Round < N)
    InProgress --> Offered: Result = Offered (Final Round N)
    InProgress --> Rejected: Result = Rejected
    Offered --> [*]: Auto-Archived
    Rejected --> [*]: Auto-Archived
```

---

## 4. Technologies Used

| Layer | Stack |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router DOM 7, Axios, Vanilla CSS, ESLint 10 |
| **Backend** | Node.js, Express.js 5, Mongoose 9, CORS, Dotenv, Nodemon |
| **Database** | MongoDB (Local or MongoDB Atlas) |
| **Testing** | Node.js built-in test runner (`node:test`, `node:assert/strict`, `node:http`) |
| **AI Tool** | Code0 VS Code Extension (`frigga.code0`) |

---

## 5. Application Architecture

### System Flow

```mermaid
flowchart LR
    Client["React 19 SPA (Vite)\nPages, Tables, Modals, useDashboardData"] -->|"REST JSON (Axios)"| App["Express 5 App (Backend/app.js)\nCORS, JSON Parser, Routes, Error Middleware"]
    App --> Ctrl["Controllers + Validation\nConflict Checks, Final-Round Guards, Status Sync"]
    Ctrl --> Models["Mongoose 9 Models\nRole, InterviewType, Interviewer, Applicant, InterviewRound"]
    Models --> Mongo[("MongoDB\nAtlas / Local")]
```

### Project Directory Structure

```text
Job-Portal-Tracker/
├── Backend/
│   ├── config/
│   │   └── db.js                        # MongoDB connection
│   ├── controllers/
│   │   ├── applicantController.js       # Applicant CRUD, progress sync, cascade delete
│   │   ├── interviewerController.js     # Interviewer CRUD
│   │   ├── interviewRoundController.js  # Scheduling, conflict guards, final-round rules, sync
│   │   ├── interviewTypeController.js   # InterviewType CRUD
│   │   └── roleController.js            # Role CRUD (openings, totalRounds, roundPlan)
│   ├── middleware/
│   │   └── errorHandler.js              # 404 JSON & global Express error middleware
│   ├── models/
│   │   ├── applicant.js                 # Applicant schema (unique email, phone, status enum)
│   │   ├── interviewer.js               # Interviewer schema (unique email, Available/Assigned)
│   │   ├── interviewRound.js            # InterviewRound schema (refs, status enum, feedback)
│   │   ├── interviewType.js             # InterviewType schema (name, type, duration)
│   │   └── role.js                      # Role schema (totalRounds 1-10, roundPlan validator)
│   ├── routes/                          # Express routers per resource
│   ├── tests/
│   │   ├── app.test.js                  # Express /health & 404 HTTP tests
│   │   └── handleError.test.js          # Controller error-mapping & middleware tests
│   ├── utils/
│   │   └── handleError.js               # Shared HTTP 400 / 409 / 500 error mapper
│   ├── app.js                           # Express app factory (testable without live DB)
│   ├── server.js                        # Server entrypoint (PORT from env)
│   ├── seed.js                          # Sample database seed script
│   └── .env.example                     # Backend environment template
├── Frontend/
│   ├── src/
│   │   ├── components/                  # Tables, DashboardLayout, DashboardCard, FormErrorPopup
│   │   ├── hooks/
│   │   │   └── useDashboardData.js      # Ordered API sync & 5s polling hook
│   │   ├── pages/                       # Dashboard, Applicants, Interviewers, Rounds, Types, Roles, Results
│   │   ├── services/
│   │   │   └── api.js                   # Centralized Axios service
│   │   └── utils/
│   │       └── applicantStatus.js       # Shared status & role-round utilities
│   ├── .env.example                     # Frontend environment template
│   └── README.md                        # Frontend scripts guide
├── docs/
│   ├── screenshots/                     # Embedded application screenshots
│   └── Software Requirements Specification.docx
├── DEVELOPER_GUIDE.md                   # Contributor guide
└── README.md
```

---

## 6. API Endpoints & Error Handling

### REST API Endpoints

| Resource | Base Path | Supported Operations |
| :--- | :--- | :--- |
| **Health Check** | `/health` | `GET /health` |
| **Applicants** | `/applicants` | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id`, `GET /:id/progress` |
| **Interviewers** | `/interviewers` | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| **Interview Rounds** | `/interview-rounds` | `GET`, `POST`, `PUT /:id`, `DELETE /:id` |
| **Interview Types** | `/interview-types` | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| **Roles** | `/roles` | `GET`, `POST`, `PUT /:id`, `DELETE /:id` |

### Validation & Error Responses
- **`400 Bad Request`**: Mongoose `ValidationError`, invalid ObjectId `CastError`, malformed JSON payloads, double-booking conflicts, invalid `roundPlan` entries, or final-round rule violations.
- **`404 Not Found`**: Missing document IDs or unknown routes (`Route not found: <METHOD> <PATH>`).
- **`409 Conflict`**: MongoDB duplicate key errors (`E11000`, e.g., duplicate applicant/interviewer email or role name).
- **`500 Internal Server Error`**: Unexpected server/database failures via `Backend/utils/handleError.js` and `Backend/middleware/errorHandler.js`.

---

## 7. Setup & Installation

### Prerequisites
- **Node.js** `v18+`
- **MongoDB** (local MongoDB Community Server or a free MongoDB Atlas cluster)

### Step 1 — Clone the Repository
```bash
git clone https://github.com/Rishikesh425/Fregga.git
cd Fregga
```

### Step 2 — Backend Setup
```bash
cd Backend
npm install
```
Create `Backend/.env` using `Backend/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job-portal-tracker
```
*(If using MongoDB Atlas, set `MONGO_URI` to your `mongodb+srv://...` connection string.)*

### Step 3 — Frontend Setup
In a separate terminal from the project root:
```bash
cd Frontend
npm install
```
*(Optional)* Create `Frontend/.env` from `Frontend/.env.example` if pointing to a custom backend URL:
```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 8. Running the Application

1. *(Optional — Recommended)* **Seed sample data** from `Backend/`:
   ```bash
   cd Backend
   npm run seed
   ```
   Seeds **5 roles** (with 2-round & 3-round plans), **3 interview types**, **4 interviewers**, **6 applicants**, and **8 interview rounds**.

2. **Start the Backend API** (`http://localhost:5000`):
   ```bash
   cd Backend
   npm run dev      # development (nodemon)
   # or: npm start  # production (node)
   ```

3. **Start the Frontend App** (`http://localhost:5173`):
   ```bash
   cd Frontend
   npm run dev
   ```

4. Open **`http://localhost:5173`** in your browser.

---

## 9. Testing, Debugging & Known Limitations

### Verification Commands

| Check | Command | Verified Result |
| :--- | :--- | :--- |
| Backend Unit & Route Tests | `cd Backend && npm test` | **8 / 8 passing** (`handleError.test.js` + `app.test.js`) |
| Frontend Linting | `cd Frontend && npm run lint` | **0 errors, 0 warnings** |
| Frontend Production Build | `cd Frontend && npm run build` | **Clean Vite build (`dist/`)** |

### Key Bugs Identified & Fixed
- **Closed-role status override**: Fixed `getApplicantStatusFromLatestRound` so finalized `Rejected` and `Offered` statuses are preserved even when a role's `hasOpening` is `false`.
- **Interviewer status sync & race condition**: Ordered `getInterviewRounds()` ahead of `getInterviewers()` in `useDashboardData.js`, added self-healing interviewer reconciliation in `syncScheduledRounds()`, and derived live assignments directly in `InterviewerTable.jsx`.
- **Orphaned rounds on delete**: Added cascade deletion of an applicant's `InterviewRound` documents and automatic interviewer release (`Assigned` → `Available`) on delete.
- **Form & validation fixes**: Added `phone` to Applicant schema/form, corrected default `source` (`Website` → `Direct`), upgraded `Scheduled At` to `<input type="datetime-local">`, and resolved ESLint fast-refresh/unused-variable errors.

### Known Limitations
- **No authentication / RBAC**: Built as an internal recruitment dashboard without user login or role-based permissions.
- **Conflict window granularity**: Double-booking checks prevent two concurrent `Scheduled` rounds per person rather than computing overlapping time windows across multiple scheduled dates.
- **Role deletion**: Deleting a `Role` does not cascade-delete existing applicants referencing that role string (they fall back to `3` rounds).
- **Automated test scope**: Backend tests verify Express routing, middleware, and error mapping without requiring a live database; full DB-backed integration tests are planned.

---

## 10. Screenshots

### Dashboard Overview
![Dashboard](docs/screenshots/dashboard.png)

### Roles & Custom Per-Role Round Plans
![Roles](docs/screenshots/roles.png)

### Applicants & Interview Scheduling
![Applicants](docs/screenshots/applicants.png)

### Results & Final-Round Evaluation
![Results](docs/screenshots/results.png)

---

## 11. AI Development Experience (Code0)

During development and verification, I used the **Code0 VS Code Extension (`frigga.code0`)** connected via OpenRouter inside Visual Studio Code across four concrete tasks:

| # | Activity | How Code0 Helped | Independent Verification | Final Outcome |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Architecture & Status-Sync Trace** | Traced `interviewRoundController.js`, `applicantController.js`, and all 4 related Mongoose models to map `totalRounds`, conflict checks, and status synchronization. | Cross-checked every cited function directly in source and validated the edge cases flagged (single-active-round conflict check vs. time-window overlap). | Confirmed end-to-end state transitions across controllers and documented design boundaries under **Known Limitations**. |
| **2** | **HTTP Route Unit Tests (`app.test.js`)** | Generated `Backend/tests/app.test.js` using Node's built-in `node:test`, `node:assert/strict`, and `node:http` on ephemeral port `0` to test `GET /health` (`200`) and unknown routes (`404`) without MongoDB; iterated from ESM to CommonJS + Promise tests. | Reviewed `app.test.js` line-by-line and ran `cd Backend && npm test` to verify zero DB connections, clean server close, and **8/8** passing tests. | Added fast, zero-dependency Express route coverage to the backend test suite. |
| **3** | **Role Validation Audit (`role.js`)** | Audited `Backend/models/role.js` and `roleController.js`, identifying missing cross-entry validation on `roundPlan` and adding a validator for unique round numbers in `1..totalRounds`. | Caught a Mongoose query-context bug in Code0's validator (`this.totalRounds \|\| 3` fails during `findByIdAndUpdate` for >3 rounds); updated it to read `this.getUpdate()` and tested live `POST /roles` (`400` on bad plan) and `PUT /roles/:id` (`200` updating to 4 rounds). | Hardened `Role.roundPlan` validation reliably for both create and update operations. |
| **4** | **Frontend Component Review (`ResultsTable` & `InterviewerTable`)** | Reviewed final-round locking, `Offered` vs. `Move to Next Round` gating, and live interviewer availability, suggesting clearer final-round confirmation wording. | Ran `npm run lint` and `npm run build` immediately after Code0 edited `ResultsTable.jsx` and caught 3 regressions (duplicate self-import of `isLockedStatus`, broken `formatDateTime(...)` parenthesis, and merged `Feedback`/`Actions` cells). Reverted the broken markup while keeping the improved confirmation wording and re-verified **0** lint errors and a clean build. | Validated AI output strictly before keeping changes—retaining UX polish while preventing build and layout regressions. |

---

## Author

**Rishikesh Paladugu**
