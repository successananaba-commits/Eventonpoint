import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Server
  PORT: parseInt(process.env.PORT || '5000'),
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  DATABASE_URL: process.env.DATABASE_URL || 'mongodb://localhost:27017/eventonpoint',
  DB_NAME: process.env.DB_NAME || 'eventonpoint',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  JWT_EXPIRY: process.env.JWT_EXPIRY || '7d',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret',
  JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || '30d',

  // Passwords
  SALT_ROUNDS: 10,

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000', 'http://localhost:3001'],

  // Email (for verification - add later)
  EMAIL_SERVICE: process.env.EMAIL_SERVICE,
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,

  // Payment (add later for Sprint 2)
  PAYMENT_PROVIDER: process.env.PAYMENT_PROVIDER || 'paystack',
  PAYSTACK_SECRET: process.env.PAYSTACK_SECRET,
  FLUTTERWAVE_SECRET: process.env.FLUTTERWAVE_SECRET,
};

export default config;
