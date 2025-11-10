# 🎓 E-Learning Platform
**A Full-Stack Web Application built using HTML, CSS, JavaScript, Node.js, Express, and MongoDB**

## 📘 Project Overview
This project is a simple yet functional **E-Learning Platform** that allows **teachers** to upload educational course videos and **students** to view them.  
It implements full authentication (login/signup) with JWT tokens, file uploads using Multer, and MongoDB Atlas as the database.

## 🚀 Features
✅ Authentication System — Login & Signup (JWT-based)  
✅ Teacher Dashboard — Upload .mp4 courses  
✅ Student Dashboard — View all courses  
✅ MongoDB Atlas for data storage  
✅ Node.js + Express backend with Multer file uploads  
✅ Frontend built with HTML, CSS, and JavaScript  

## ⚙️ Installation & Setup

### 1️⃣ Clone or Extract Project
Unzip the folder or clone from GitHub:
```bash
git clone <your-repo-link>
```

### 2️⃣ Setup Backend Environment
Inside the `backend/` folder, create a `.env` file with:
```env
MONGO_URI=mongodb+srv://ranvirthakur0125_db_user:q2L74CnnrS4GVIFZ@flexi-final-project.ceolvsq.mongodb.net/?appName=flexi-final-project
JWT_SECRET=ranvirthakur_elearning_secret_2025
PORT=5000
```

### 3️⃣ Install Dependencies
```bash
cd backend
npm install
```

### 4️⃣ Start Backend Server
```bash
npm run dev
```
✅ You should see:
```
MongoDB Connected
Server running on port 5000
```

### 5️⃣ Run Frontend
```bash
cd frontend
npx serve
```
Then visit: [http://localhost:3000](http://localhost:3000)

## 🧑‍🏫 How to Use
1. **Sign Up** as Teacher or Student on `/signup.html`
2. **Login** via `/login.html`
3. **Teachers** → Add new course + upload video  
4. **Students** → View all courses

## 📤 Video Upload Notes
- Uploaded files go to `backend/uploads/`
- Access videos via `http://localhost:5000/uploads/<filename>.mp4`

## 🧠 Common Issues
| Issue | Fix |
|--------|-----|
| express not found | Run `npm install` inside backend |
| Upload stuck | Make sure `uploads/` folder exists |
| MongoDB not connecting | Check `.env` file credentials |

## 👨‍💻 Developer
**Ranvir Thakur**  
B.Tech — SIT Nagpur  
Project: Full Stack E-Learning Platform (HTML, CSS, JS, Node.js, MongoDB)
