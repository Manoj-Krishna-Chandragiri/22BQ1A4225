# 🔗 Custom URL Shortener

A full-stack URL shortening web app that allows users to create custom short links, track their usage, and manage URLs from a personal dashboard. Built using the **MERN stack** and deployed on **Vercel** (Frontend) and **Render** (Backend).

**Developer**: Manoj Krishna Chandragiri  
**Roll No**: 22BQ1A4225  
**Email**: 22bq1a4225@vvit.net  
**Institution**: VVIT (Vasireddy Venkatadri Institute of Technology)

## 🌐 Live Demo

👉 [Visit Live Site](https://22bq1a4225-urlshortener.vercel.app/) *(Update with your deployment URL)*  
📂 [GitHub Repository](https://github.com/Manoj-Krishna-Chandragiri/22BQ1A4225)

---

## 🚀 Features

- 🔐 **User Authentication** (Register & Login)
- ✂️ **Create Short URLs** from long links
- 📊 **Dashboard View** to manage and monitor links
- 🔁 **Auto Redirect** to original URLs
- 📋 **Copy Short URL** to clipboard
- 💡 **Responsive UI** with Tailwind CSS

---

## 🛠 Tech Stack

### Frontend
- **React.js**
- **Tailwind CSS**
- **React Router**
- **Axios**

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** (with Mongoose)
- **JWT Authentication**
- **CORS & cookie-parser**

### Deployment
- **Frontend**: [Vercel](https://vercel.com/)
- **Backend**: [Render](https://render.com/)

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/Manoj-Krishna-Chandragiri/22BQ1A4225.git
cd 22BQ1A4225
```

### 2. Backend Setup
```bash
cd BACKEND
npm install
```

Create a `.env` file in the BACKEND directory with your MongoDB credentials:
```env
MONGODB_URI=your_mongodb_connection_string
DB_NAME=URLshortner
PORT=8000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173
```

### 3. Frontend Setup
```bash
cd ../FRONTEND
npm install
```

### 4. Run the Application
```bash
# Start Backend (from BACKEND directory)
npm run dev

# Start Frontend (from FRONTEND directory, in a new terminal)
npm run dev
```

---

## 👨‍💻 About the Developer

**Name**: Manoj Krishna Chandragiri  
**Roll Number**: 22BQ1A4225  
**Email**: 22bq1a4225@vvit.net  
**College**: Vasireddy Venkatadri Institute of Technology (VVIT)  
**Course**: B.Tech Computer Science Engineering  

This project was developed as part of web development learning and showcases full-stack development skills using the MERN stack.


