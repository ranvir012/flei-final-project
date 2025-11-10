import express from 'express';
import { getCourses, addCourse } from '../controllers/courseController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.get('/', getCourses);
router.post('/', protect, addCourse);
export default router;
