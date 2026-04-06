# YouTube Blog Application
[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5.0-blue.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen.svg)](https://www.mongodb.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)
A full-stack blog application built with Node.js, Express, and MongoDB. This platform allows users to create accounts, publish blogs with cover images, and engage via comments. The application features a robust custom authentication system and a modern, glassmorphic dark-themed UI.
---
## 🚀 Features
### 🔐 Authentication & Authorization
- **Custom Security**: Implemented a secure authentication system from scratch using **HMAC SHA256** for password hashing and unique **Salting**.
- **Session Management**: Utilizes **JWT (JSON Web Tokens)** for stateless authentication, with tokens managed via secure HTTP-only cookies using `cookie-parser`.
- **Role-based Access Control (RBAC)**: Supports `USER` and `ADMIN` roles to differentiate permissions.
### 📝 Blog Management
- **Content Creation**: Users can create blogs with titles, detailed content, and cover images.
- **Dynamic Browsing**: A beautiful grid-based homepage displaying the latest blogs.
- **Blog Detail View**: Full blog posts with author information and integrated comment sections.
### 🖼️ Image Handling
- **Multer Integration**: Seamless file upload handling for blog cover images.
- **Robust Storage**: Uses disk storage with unique file naming (timestamps) to prevent collisions.
- **Public Assets**: Static file serving for optimized image delivery.
### 💬 Engagement System
- **Commenting**: Interactive comment threads on each blog post allowing user discussions.
- **Relational Data**: Uses Mongoose `populate` to link comments with authors and blogs efficiently.
---
## 🛠️ Technology Stack
| Category | Technology |
| :--- | :--- |
| **Backend** | Node.js, Express.js (v5) |
| **Database** | MongoDB with Mongoose ODM |
| **Frontend** | EJS (Template Engine), Vanilla CSS |
| **Auth** | JWT, HMAC SHA256, Cookie-Parser |
| **File Handling** | Multer |
| **Environment** | Dotenv, Nodemon |
---
## 📦 Project Structure
```text
youtube-blog/
├── controllers/    # Request handlers & logic
├── models/         # Mongoose schemas (User, Blog, Comment)
├── routes/         # Express route definitions
├── middlewares/    # Custom middlewares (Auth, etc.)
├── services/       # Reusable utilities (JWT generation)
├── views/          # EJS templates (Home, Blog, Add-Blog, Login, Signup)
├── public/         # Static assets (CSS, Images, Uploads)
├── index.js        # App entry point
└── .env            # Configuration & environment variables
```
---
## ⚙️ Installation & Setup
1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/youtube-blog.git
   cd youtube-blog
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add the following:
   ```env
   PORT=8001
   MONGODB_URI=your_mongodb_connection_string
   ```
4. **Start the application:**
   ```bash
   # For development (with nodemon)
   npm start
   ```
---
## 📸 Preview

![User Interface Preview](./public/Images/preview.png)

The application features a sleek dark-themed interface inspired by modern GitHub/developer aesthetics:
- **Homepage**: Animated wave visualizer with glassmorphic cards.
- **Access Control**: Distinct Login/Signup/Logout flows with automatic session management.
- **Blog Feed**: Compressed grid layout for high-density information display.
- **Add Blog**: Dynamic forms with integrated image upload capability.

---
Developed with ❤️ by PUSHKAR
