# Nexvanta – Backend

The backend of **Nexvanta**, a full-stack job and internship portal. It provides RESTful APIs for authentication, user management, job listings, applications, notifications, and administration.

The backend follows the **MVC architecture** using Node.js, Express.js, and MongoDB.

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Multer

## Features

- User authentication and authorization
- Role-based access control
- Candidate and employer profile management
- Company and job listing management
- Job application processing
- Applicant status updates and interview scheduling
- Notifications and preferences
- Job reporting and admin moderation
- RESTful API endpoints

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

### 3. Start Development Server

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Production Server

```bash
npm start
```

## API Structure

| Directory | Responsibility |
|---|---|
| `config/` | Database configuration |
| `controllers/` | Application logic |
| `middleware/` | Authentication and authorization |
| `models/` | Mongoose database schemas |
| `routes/` | API route definitions |
| `scripts/` | Utility and admin scripts |

## Database

MongoDB Atlas is used for cloud database storage, with Mongoose handling schemas, relationships, and database operations.

**Live Backend:** Deployed on Render https://web-dev-iii-capstone-project-n5u4.onrender.com .

---

Part of the **Nexvanta – Job & Internship Portal** capstone project.