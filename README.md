# 🚀 Task Manager (MERN Stack)

A full-stack **Task Management System** built using the **MERN Stack (MongoDB, Express, React, Node.js)**.
This application allows admins to manage members, assign projects & tasks, and enables members to track and complete their assigned work.

---

## 🌐 Live Preview

🔗 **Frontend:** https://your-frontend-link.vercel.app
🔗 **Backend API:** https://your-backend-link.onrender.com

> ⚠️ Note: Backend may take a few seconds to wake up if hosted on free tier.

---

## 📌 Features

### 👨‍💼 Admin

* Add new members
* Create projects
* Assign members to projects
* Assign tasks to members
* View all members & projects

### 👤 Member

* Login securely
* View assigned projects
* View tasks inside projects
* Mark tasks as **Completed**

### 🔐 Authentication

* JWT-based authentication
* Role-based UI (Admin vs Member)
* Protected routes

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt (password hashing)

---

## 📂 Project Structure

```
Task-Manager/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 1. Clone the Repository

```
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

---

### 🔹 2. Setup Backend

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=4000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```
npm run dev
```

---

### 🔹 3. Setup Frontend

```
cd frontend
npm install
```

Create `.env`:

```
VITE_BACKEND_URL=http://localhost:4000
```

Run frontend:

```
npm run dev
```

---

## 🔑 Authentication Flow

* Admin and Member login generate JWT token
* Token stored in localStorage
* Used for protected API requests
* Role-based UI rendering

---

## 📊 Core Functionalities

* Create & manage projects
* Assign multiple members to projects
* Assign tasks inside projects
* Track task status (Pending → Completed)
* Dynamic sidebar based on user role

---

## 🧠 Learning Highlights

* Context API for global state management
* REST API design
* MongoDB relations using `populate`
* Nested schemas (Tasks inside Projects)
* Role-based UI rendering

---

## 🚀 Future Improvements

* Task progress tracking (0–100%)
* Notifications system
* File attachments in tasks
* Real-time updates (Socket.io)
* Kanban board UI

---

## 👨‍💻 Author

**Pranjul Jaiswal**

* GitHub: https://github.com/your-username
* LinkedIn: https://linkedin.com/in/your-profile

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
