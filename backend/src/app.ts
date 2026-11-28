import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { ENV } from './config/env';
import { errorHandler } from './middleware/error.middleware';

const app: Application = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: [ENV.CLIENT_URL, 'http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  })
);

// Global Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per window
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static directory for locally uploaded images fallback
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'online',
    identity: 'Nusara Nuwanupul Portfolio REST API',
    brand: 'NSR',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Root API Welcome
app.get('/api', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to Nusara Nuwanupul (NSR) Developer Portfolio API',
    version: '1.0.0',
    documentation: '/api/v1',
  });
});

// Centralized error handler
app.use(errorHandler);

export default app;
