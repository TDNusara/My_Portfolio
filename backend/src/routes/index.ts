import { Router } from 'express';
import authRoutes from './auth.routes';
import profileRoutes from './profile.routes';
import projectRoutes from './project.routes';
import skillRoutes from './skill.routes';
import experienceRoutes from './experience.routes';
import educationRoutes from './education.routes';
import certificationRoutes from './certification.routes';
import achievementRoutes from './achievement.routes';
import messageRoutes from './message.routes';
import uploadRoutes from './upload.routes';
import adminRoutes from './admin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/projects', projectRoutes);
router.use('/skills', skillRoutes);
router.use('/experience', experienceRoutes);
router.use('/education', educationRoutes);
router.use('/certifications', certificationRoutes);
router.use('/achievements', achievementRoutes);
router.use('/messages', messageRoutes);
router.use('/upload', uploadRoutes);
router.use('/admin', adminRoutes);

export default router;
