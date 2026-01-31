# 💬 Real-Time Chat Application with Authentication

A full-stack real-time chat application that allows multiple users to communicate instantly with secure authentication.  
Built using React, Node.js, Express, MongoDB, and Socket.IO.

---

## 🚀 Features

### 🔐 Authentication
- User registration with unique username
- Password hashing using bcrypt
- Secure login with JWT
- Session stored in browser localStorage
- Protected chat access (only logged-in users)

### 💬 Real-Time Chat
- Instant message delivery using Socket.IO
- Multi-user chat support
- Message persistence in MongoDB
- Chat history loads on login
- Sender-based message bubbles

### 🧠 Backend
- Express REST API
- MongoDB database
- Mongoose models
- JWT authentication middleware
- Input validation
- Error handling

### 🎨 Frontend
- React UI
- Gradient modern theme
- Responsive chat layout
- Colored message bubbles
- Form validation

---

## 🧱 Tech Stack

**Frontend**
- React
- Axios
- CSS (custom theme)

**Backend**
- Node.js
- Express
- MongoDB + Mongoose
- Socket.IO
- JWT
- bcrypt

---

## 📁 Project Structure

```
realtime-chat-app/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Chat.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── services/socket.js
│   │   ├── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── server/
│   ├── config/db.js
│   ├── models/User.js
│   ├── models/Message.js
│   ├── routes/authRoutes.js
│   ├── routes/messageRoutes.js
│   ├── controllers/authController.js
│   ├── sockets/socketHandler.js
│   └── server.js
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd realtime-chat-app
```

---

### 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Expected output:

```
MongoDB connected ✅
Server running on port 5000
```

---

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

Open browser:

```
http://localhost:5173
```

---

## 🧪 Testing Guide

### Register Users
Create two users:

```
user1
user2
```

### Multi-User Test

Open:

```
Browser A → normal window
Browser B → incognito window
```

Login with different users.

### Verify

- Messages appear instantly
- Messages saved in MongoDB
- Chat history loads on refresh
- Sender names correct
- No page refresh required

---

## 🔒 Security Measures

- Passwords hashed with bcrypt
- JWT authentication
- Protected API routes
- Input validation
- MongoDB schema validation

---

## 📡 API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
```

### Messages
```
GET /api/messages
POST /api/messages
```

---

## 💾 Database Collections

### Users
```
username
password (hashed)
createdAt
```

### Messages
```
sender
text
timestamp
```

---

## 🔮 Optional Features (Extendable)

- Private messaging
- File sharing
- Typing indicator
- Online users list
- Dark mode
- Admin moderation
- Notifications

---

## 🎯 Learning Outcomes

This project demonstrates:

- Full-stack architecture
- JWT authentication flow
- Real-time WebSocket communication
- MongoDB data modeling
- Express middleware usage
- Frontend-backend integration
- Debugging production issues

---

## 👨‍💻 Author

Aryan Kumar
Full Stack Chat App Project

---

## 📜 License

MIT License

Copyright (c) 2026 ARYAN KUMAR

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
