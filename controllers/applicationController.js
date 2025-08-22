import Application from '../models/Application.js';

// Apply to a job
export const applyJob = async (req, res) => {
  const { jobId } = req.body;
  const existing = await Application.findOne({ userId: req.user.id, jobId });
  if (existing) return res.status(400).json({ msg: "Already applied" });

  const application = await Application.create({ userId: req.user.id, jobId });
  res.status(201).json(application);
};

// Get all applications of the logged-in user
export const myApplications = async (req, res) => {
  const apps = await Application.find({ userId: req.user.id }).populate('jobId');
  res.json(apps);
};

// Delete an application
export const deleteApplication = async (req, res) => {
  const { id } = req.params;
  const app = await Application.findOneAndDelete({ _id: id, userId: req.user.id });
  if (!app) return res.status(404).json({ msg: "Not found" });
  res.json({ msg: "Application deleted" });
};




