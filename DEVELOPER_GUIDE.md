# Job Portal Tracker - Developer Guide

Welcome to the Job Portal Tracker project! This document provides an overview of the architecture, stack, and file structure to help new developers understand the system and start contributing quickly.

## 📌 Project Overview
The **Job Portal Tracker** is a full-stack web application designed to manage job applicants, track their interview progress, schedule interview rounds, and manage roles and interviewers. 

## 🛠️ Technology Stack
This project uses the **MERN** stack (MongoDB, Express, React, Node.js):
- **Frontend**: React 19, Vite, React Router DOM, Axios, Vanilla CSS.
- **Backend**: Node.js, Express.js, Mongoose (MongoDB), CORS, Dotenv.

---

## 🏗️ Architecture & Directory Structure

The repository is split into two main directories: `Frontend` and `Backend`.

### 1. Backend (`/Backend`)
The backend is a RESTful API built with Express and Mongoose.

#### Key Directories & Files:
- **`/models`**: Contains the Mongoose schemas representing the database entities:
  - `applicant.js`: Stores applicant details (name, email, role, experience, status).
  - `interviewer.js`: Stores interviewer details and availability.
  - `interviewRound.js`: Tracks scheduled and completed interview rounds.
  - `interviewType.js`: Defines different types of interviews (e.g., Technical, HR).
  - `role.js`: Defines job roles being hired for.
- **`/controllers`**: Contains the business logic for handling API requests for each model.
- **`/routes`**: Defines the API endpoints and connects them to the appropriate controllers.
- **`/config`**: Configuration files (e.g., database connection).
- **`server.js`**: The entry point for the backend server. Sets up middleware, routes, and starts the server.

### 2. Frontend (`/Frontend`)
The frontend is a Single Page Application (SPA) built with React and Vite.

#### Key Directories & Files:
- **`/src/pages`**: Contains the main views for the application:
  - `Dashboard.jsx`: Main overview page.
  - `ApplicantsPage.jsx`: Manages applicants (includes Active/Archived views and sorting).
  - `InterviewersPage.jsx`: Manages interviewers.
  - `InterviewRoundsPage.jsx`: Displays and manages interview rounds.
  - `InterviewTypesPage.jsx`: Defines interview categories.
  - `RolesPage.jsx`: Manages job roles.
  - `ResultsPage.jsx`: Displays final results/analytics.
- **`/src/components`**: Reusable UI components (e.g., tables, forms, layout wrappers, popups).
- **`/src/services`**: Contains API service files (usually using Axios) to communicate with the backend.
- **`/src/hooks`**: Custom React hooks (e.g., for fetching dashboard data).
- **`/src/App.css` & `/src/index.css`**: Global styles and utility classes.

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB instance (local or Atlas)

### Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Environment Variables:
   Ensure you have a `.env` file in the `/Backend` directory with the necessary variables (e.g., `MONGO_URI`, `PORT`).
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The backend will typically run on `http://localhost:5000` (or as defined in your `.env`).*

### Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will typically be accessible at `http://localhost:5173`.*

---

## 🧩 Adding New Features (Workflow)

If you need to add a new feature (e.g., adding a "Departments" entity):
1. **Backend**: 
   - Create a new model in `Backend/models/department.js`.
   - Create a controller in `Backend/controllers/departmentController.js`.
   - Define routes in `Backend/routes/departmentRoutes.js` and register them in `server.js`.
2. **Frontend**:
   - Add new API calls in `Frontend/src/services/`.
   - Create a new page component in `Frontend/src/pages/DepartmentsPage.jsx`.
   - Add the new page to the router configuration (usually in `App.jsx` or `main.jsx`).
   - Add a navigation link to the new page in the layout/sidebar components.

## 🎨 Styling Guidelines
- The project primarily uses Vanilla CSS (`App.css`, `index.css`).
- Follow the existing design system tokens (CSS variables like `--accent`, `--border`) for consistency.
- Prioritize responsive, modern, and clean UI designs (e.g., hover effects, badges for statuses).
