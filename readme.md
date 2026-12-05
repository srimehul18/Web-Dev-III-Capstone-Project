# Nexvanta — Job & Internship Portal

**Your Next Opportunity Starts Here.**

Nexvanta is a full-stack job and internship portal designed to connect candidates with employers through a streamlined recruitment platform. Candidates can explore opportunities, build professional profiles, apply for jobs, and track their applications, while employers can manage job listings and evaluate applicants.

The platform also includes an administrative dashboard for managing users, companies, job listings, and reported content.

🔗 **Live Demo:** [https://nexvanta-jobs.vercel.app](https://nexvanta-jobs.vercel.app)

---

## ✨ Features

### 👤 Authentication & User Management
- Secure user registration and login.
- Role-based access control for Candidates, Employers, and Admins.
- Protected routes and JWT-based authentication.
- Password hashing and secure credential management.
- Account status management.

### 🎓 Candidate Dashboard
- Create and manage professional profiles.
- Add education, experience, skills, and professional links.
- Upload resumes.
- Browse and search job opportunities.
- Save jobs for later.
- Apply for jobs with resume and application details.
- Track application progress and status.
- Receive application and interview notifications.

### 🏢 Employer Dashboard
- Create and manage company profiles.
- Post, edit, and close job listings.
- View applicants for individual job postings.
- Review candidate profiles and resumes.
- Evaluate skill matches.
- Shortlist, reject, accept, or schedule interviews.
- Add private notes to applications.

### 🛡️ Admin Dashboard
- View platform statistics.
- Manage registered users.
- Activate or deactivate accounts.
- Review and verify companies.
- Manage job listings.
- Review reported job postings.
- Dismiss reports or close problematic listings.

### ⚙️ Additional Features
- Search and filter job listings.
- Public job detail pages.
- Public company profiles.
- Saved jobs management.
- Notification preferences.
- Password management.
- Responsive user interface.
- Separate dashboards for different user roles.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| File Uploads | Multer |
| API Communication | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Backend Hosting | Render |
| Frontend Hosting | Vercel |

---

## 🏗️ Project Architecture

The application follows a separated frontend-backend architecture with an MVC-based backend structure.

```text
Nexvanta/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
```

*Note: The structure above represents the main project organization; individual files and folders may vary.*

---

## 🚀 Getting Started

Follow these instructions to run Nexvanta locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Web-Dev-III-Capstone-Project
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will generally be available at:

`http://localhost:5173`

---

## 🔐 Authentication & Authorization

Nexvanta uses JWT-based authentication.

- Passwords are hashed before being stored.
- Authentication tokens are used to authorize protected API requests.
- Middleware verifies user identity.
- Role-based authorization restricts access to specific application features.
- Candidates, Employers, and Admins have separate access permissions.

---

## 🗄️ Database Models

The application uses MongoDB with Mongoose schemas.

| Model | Purpose |
|---|---|
| User | Stores user accounts, roles, profiles, and preferences |
| Company | Stores employer and company information |
| Job | Stores job and internship listings |
| Application | Stores candidate applications and recruitment progress |
| Notification | Stores user notifications |
| JobReport | Stores reports submitted against job listings |

---

## 🌐 Deployment

Nexvanta is deployed using:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

**Live Application:** https://nexvanta-jobs.vercel.app

The frontend communicates with the deployed backend through environment-based API configuration.

---

## 🔮 Future Enhancements

Potential improvements include:

- Advanced job recommendation system.
- Resume parsing and automated skill extraction.
- Email notifications and reminders.
- Advanced analytics for employers.
- Enhanced candidate-job matching.
- Interview calendar integration.

---

## 🎯 Project Objective

The primary objective of Nexvanta is to develop a centralized recruitment platform that simplifies the interaction between job seekers and employers.

The project demonstrates practical implementation of:

- Full-stack web development.
- RESTful API development.
- Database design and integration.
- MVC architecture.
- Authentication and authorization.
- Role-based application workflows.
- Cloud deployment and integration.

---

## 👩‍💻 Contributors

Developed as a **Web Development Capstone Project**.
Developed by **Mehul Srivastava**.

---

**Nexvanta — Discover opportunities. Showcase your potential. Build your future.**