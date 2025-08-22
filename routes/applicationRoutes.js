import express from 'express';
import { applyJob, myApplications, deleteApplication } from '../controllers/applicationController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/test', (req, res) => res.send('Applications route working!')); // <-- Add this line

router.post('/apply', protect, applyJob);
router.get('/my', protect, myApplications);
router.delete('/:id', protect, deleteApplication);

export default router;


// import express from 'express';
// import { applyJob, myApplications, deleteApplication } from '../controllers/applicationController.js';
// import protect from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.post('/apply', protect, applyJob);
// router.get('/my', protect, myApplications);
// router.delete('/:id', protect, deleteApplication);

// export default router;


