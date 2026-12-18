
import cors from 'cors';
import helmet from 'helmet';
import { ipKeyGenerator, rateLimit } from 'express-rate-limit';
import { forbidden, HttpError } from '../utils/http-error.js';

export function securityHeaders() {
  return helmet({
    crossOriginResourcePolicy: {
      policy: 'same-site',
    },
  });
}

export function corsPolicy(allowedOrigins) {
  return cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['X-Request-Id', 'Location'],
    maxAge: 600,
  });
}

export function verifyOrigin(allowedOrigins) {
  return (req, res, next) => {
    const origin = req.get('origin');

    if (!origin || allowedOrigins.includes(origin)) {
      return next();
    }

    return next(forbidden('Request origin is not allowed'));
  };
}

export function createApiRateLimit({ windowMs, max }) {
  return rateLimit({
    windowMs,
    limit: max,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler(req, res, next) {
      next(
        new HttpError(
          429,
          'Too Many Requests',
          'Too many requests. Please try again later.'
        )
      );
    },
  });
}

export function createAuthRateLimit({ windowMs, max }) {
  return rateLimit({
    windowMs,
    limit: max,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    keyGenerator(req) {
      const ip = ipKeyGenerator(req.ip);
      const email = String(req.body?.email ?? '').trim().toLowerCase();

      return `${ip}:${email}`;
    },
    handler(req, res, next) {
      next(
        new HttpError(
          429,
          'Too Many Requests',
          'Too many login attempts. Please try again later.'
        )
      );
    },
  });
}
