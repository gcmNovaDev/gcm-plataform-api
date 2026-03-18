import dotenv from 'dotenv';
dotenv.config();

export const envs = {
  PORT: process.env.PORT || '3001',

  DB: {
    HOST: process.env.DB_HOST!,
    INSTANCE: process.env.DB_INSTANCE || undefined,
    PORT: Number(process.env.DB_PORT || 1433),
    NAME: process.env.DB_NAME!,
    USER: process.env.DB_USER!,
    PASSWORD: process.env.DB_PASSWORD!,
    SSL: process.env.DB_SSL === 'true',
    ENCRYPT: process.env.DB_ENCRYPT === 'true',
  },
};