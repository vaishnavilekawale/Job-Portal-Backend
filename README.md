# 💼 Job Portal Backend

This is the **backend service** for the Job Portal project, built with **Node.js, Express, and MongoDB**.  
It provides APIs for job postings, user management, and applications.

---

## ✨ Features
- 👤 User Authentication (JWT based)
- 🏢 Company & Job Management
- 📄 Application Handling
- 🔒 Secure Password Hashing
- 🌐 RESTful APIs

---

## 📂 Project Structure

```bash
Job-portal/
│── config/
│   └── db.js
│
│── controllers/
│   ├── applicationController.js
│   ├── authController.js
│   └── jobController.js
│
│── middleware/
│   └── authMiddleware.js
│
│── models/
│   ├── Application.js
│   ├── Job.js
│   └── User.js
│
│── routes/
│   ├── applicationRoutes.js
│   ├── authRoutes.js
│   └── jobRoutes.js
│
│── node_modules/
│
│── .env
│── index.js
│── package-lock.json
│── package.json
│── server.js
│── thunder_api_readme.txt


---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/vaishnavilekawale/Job-Portal-Backend.git
cd Job-Portal-Backend

### 2️⃣ Install dependencies
npm install

### 3️⃣ Setup environment variables
Create a .env file in the root folder:
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key

### 4️⃣ Run the server
npm start

or (for development with nodemon)
npm run dev

---

📁 API Endpoints (Thunder Client Collection)
### 👤 User Routes

Register → POST /api/auth/register

Login → POST /api/auth/login

### 💼 Job Routes

Create Job (Recruiter only) → POST /api/jobs

Get All Jobs → GET /api/jobs

Search Jobs → GET /api/jobs/search?keyword=developer

### 📝 Application Routes

Apply to Job (User only) → POST /api/applications/apply

Get My Applications → GET /api/applications/my

Delete Application → DELETE /api/applications/:id

👉 For detailed request body examples, check thunder_api_readme.txt.
