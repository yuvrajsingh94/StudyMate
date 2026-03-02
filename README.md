
# StudyMate – Intelligent Study Companion

**Live Application:**  
https://StudyMate-orpy.onrender.com/

StudyMate is a modern study platform built using the MERN stack. It integrates a Large Language Model (Google Gemini API) to dynamically generate structured study materials including guides, quizzes, and learning roadmaps.

The platform focuses on clean architecture, secure authentication, content persistence, and an engaging study workflow.

---

## Features

### 1. Dynamic Study Material Generation
- Structured Study Guides (Markdown formatted)
- 5-question quizzes with answer keys
- 3-phase learning roadmaps
- Prompt-engineered content generation using Gemini LLM

### 2. Secure Authentication
- JWT-based authentication
- HTTP-only cookies for secure session handling
- Access and refresh token implementation
- Protected routes using middleware

### 3. Study Streak Tracking
- Tracks daily study consistency
- Updates streak based on last activity timestamp
- Encourages habit-based learning

### 4. History Management
- Stores generated content in MongoDB
- Links study materials to individual users
- Personal dashboard for content management

### 5. Modern UI
- Responsive layout
- Dark theme with glass-style aesthetics
- Built using Tailwind CSS and Lucide icons

---

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router v6
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini API (LLM integration)
- JWT
- Cookie-Parser

---

## Project Structure
StudyMate/
├── backend/
│ ├── config/ # Database & Gemini configuration
│ ├── controllers/ # Auth, User, AI generation logic
│ ├── models/ # Mongoose schemas
│ ├── routes/ # Express route definitions
│ ├── middleware/ # Authentication & error handling
│ └── server.js # Entry point
│
└── frontend/
├── src/
│ ├── api/ # Axios instance configuration
│ ├── components/ # Reusable UI components
│ ├── context/ # Global auth state
│ └── pages/ # Application pages
└── tailwind.config.js

## System Workflow

1. User enters a study topic in the frontend.
2. Backend verifies authentication using HTTP-only cookies.
3. Server constructs a structured prompt.
4. Prompt is sent to Gemini LLM.
5. Generated Markdown content is stored in MongoDB.
6. Study streak is updated based on user activity.
Author
Aman Chauhan
Software Developer (MERN)
