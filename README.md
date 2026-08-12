# Secure User Authentication System

A full-stack user authentication web application built using **HTML, CSS, JavaScript, Node.js, Express.js, MongoDB Atlas and JWT**.

This project provides a secure registration and login system with password hashing, JWT-based authentication and a protected dashboard.

---

## Features

- Secure user registration
- User login authentication
- Password hashing using bcrypt
- JWT-based authentication
- Protected dashboard
- Secure logout functionality
- MongoDB Atlas database integration
- REST API using Express.js
- Responsive light-green frontend
- Real-time development using Nodemon
- Environment variables using `.env`

---

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js
- REST API

### Database

- MongoDB Atlas
- Mongoose

### Authentication & Security

- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

### Development Tools

- Visual Studio Code
- Nodemon
- Git & GitHub

---

## Project Structure

```text
PRODIGY_FS_01/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   └── auth.js
│   │
│   └── server.js
│
├── frontend/
│   ├── dashboard.html
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── script.js
│   └── style.css
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md