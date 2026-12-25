import { rateLimit } from 'express-rate-limit';

// 10 req in 1 min
export const authRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'too many request, pls try again later',
  },
});

// 20 req in 1 min
export const globalRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'too many request, pls try again later',
  },
});
