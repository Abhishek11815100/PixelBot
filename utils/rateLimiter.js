import rateLimit from 'express-rate-limit';
import RedisStore from "rate-limit-redis";
import redis from './redis.js';

const redisLimiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redis.call(...args),
  }),
  windowMs: 1 * 60 * 1000,
  max: 5, // 100 requests per minute
  message: "Rate limit exceeded"
});

export default redisLimiter;