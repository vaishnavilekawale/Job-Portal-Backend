  # Thunder Client Collection for Job Portal Backend API

This file lists the API endpoints with method, URL, and example JSON body for use with Thunder Client in VS Code.

## 📁 USER ROUTES

### ✅ Register User
- **Method:** POST
- **URL:** http://localhost:5000/api/auth/register
- **Body:**
```json
{
  "name": "Vaishnavi",
  "email": "vaishnavi@example.com",
  "password": "123456"
}
```

### ✅ Login User
- **Method:** POST
- **URL:** http://localhost:5000/api/auth/login
- **Body:**
```json
{
  "email": "vaishnavi@example.com",
  "password": "123456"
}
```

## 📁 JOB ROUTES

### ✅ Create Job (Recruiter only)
- **Method:** POST
- **URL:** http://localhost:5000/api/jobs

- **Header** = Authorization: Bearer <your_token_here>

- **Body:**
```json
{
  "title": "Backend Developer",
  "company": "TechCorp",
  "location": "Mumbai",
  "description": "Node Developer Job",
  "skills": ["Node.js", "Express.js", "JavaScript", "MongoDB"]
}
```

### ✅ Get All Jobs
- **Method:** GET
- **URL:** http://localhost:5000/api/jobs

### ✅ Search Job
- **Method:** GET
- **URL:** http://localhost:5000/api/jobs/search?keyword=developer


## 📁 APPLICATION ROUTES

### ✅ Apply to Job (User only)
- **Method:** POST
- **URL:** http://localhost:5000/api/applications/apply
- **Body:**
```json
{
  "jobId": "replace_with_job_id_from_jobs_api"
}
```

### ✅ Get Applications (User)
- **Method:** GET
- **URL:** http://localhost:5000/api/applications/my


### ✅ Delete Applications (User)
- **Method:** DELETE
- **URL:** http://localhost:5000/api/applications/<applicationId>

## ℹ️ NOTES

- Replace `replace_with_job_id_from_jobs_api` with a real job ID from the GET `/jobs` endpoint.
- Use authentication tokens (if required) in the `Authorization` header like:
  `Bearer <your_token_here>`