import express from "express";
import { getAllJobs, createJob, searchJobs } from "../controllers/jobController.js";

const router = express.Router();

router.get("/", getAllJobs);
router.get("/search", searchJobs);
router.post("/", createJob); 

export default router;
