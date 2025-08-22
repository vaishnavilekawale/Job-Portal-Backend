import express from "express";
import dotenv from "dotenv";
import DBConnect from "./config/db.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Connect DB
DBConnect();

// Routes
app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes); 


app.get("/", (req, res) => {
  res.send("Job Portal API is running");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



