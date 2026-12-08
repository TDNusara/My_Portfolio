import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { ENV } from './config/env';
import { errorHandler } from './middleware/error.middleware';
import apiV1Routes from './routes';

const app: Application = express();

// Trust reverse proxy headers (required on Render / cloud hosts for express-rate-limit)
app.set('trust proxy', 1);

// Security Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
const normalizeOrigin = (url: string) => url.trim().replace(/\/+$/, '');
const allowedOrigins = Array.from(
  new Set([
    ...ENV.CLIENT_URL.split(',').map(normalizeOrigin).filter(Boolean),
    'http://localhost:5173',
    'http://localhost:3000',
  ])
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = normalizeOrigin(origin);
      if (allowedOrigins.includes(cleanOrigin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
  })
);

// Global Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Limit each IP to 300 requests per 15 min
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Contact form specific rate limiter (stricter to prevent spam)
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Max 10 messages per hour per IP
  message: {
    success: false,
    message: 'Too many messages sent. Please try again later.',
  },
});
app.use('/api/v1/messages', (req, res, next) => {
  if (req.method === 'POST') {
    return contactLimiter(req, res, next);
  }
  next();
});

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static directory for uploaded images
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

// API Root info
app.get('/api', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to Nusara Nuwanupul (NSR) Developer Portfolio API',
    version: '1.0.0',
    documentation: '/api/v1',
  });
});

// Mount V1 API routes
app.use('/api/v1', apiV1Routes);

// 404 Route Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error handler
app.use(errorHandler);

export default app;
