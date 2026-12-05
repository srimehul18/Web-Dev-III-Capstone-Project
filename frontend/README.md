# Nexvanta – Frontend

The frontend of **Nexvanta**, a full-stack job and internship portal built using React and Vite. It provides an interactive, responsive interface for candidates, employers, and administrators.

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

## Features

- User registration and login
- Role-based dashboards
- Job browsing, searching, and filtering
- Job application and saved jobs management
- Candidate profile and resume management
- Employer job and applicant management
- Admin dashboard and moderation tools
- Responsive UI

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

### 4. Production Build

```bash
npm run build
```

## Backend Integration

The frontend communicates with the Nexvanta REST API using Axios. Configure `VITE_API_URL` to point to the backend server.

**Live Application:** https://nexvanta-jobs.vercel.app

---

Part of the **Nexvanta – Job & Internship Portal** capstone project.