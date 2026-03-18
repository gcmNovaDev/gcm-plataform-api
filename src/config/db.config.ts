import sql, { ConnectionPool, config as SQLConfig } from 'mssql';
import { envs } from './env.config';

const sqlConfig: SQLConfig = {
  user: envs.DB.USER,
  password: envs.DB.PASSWORD,
  server: envs.DB.HOST,
  database: envs.DB.NAME,
  port: envs.DB.PORT,
  options: {
    instanceName: envs.DB.INSTANCE,
    encrypt: envs.DB.ENCRYPT,
    trustServerCertificate: true,
  },
  pool: {
    max: 20,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool: ConnectionPool | null = null;

export const db = {
  async connect(): Promise<ConnectionPool> {
    if (pool) return pool;
    pool = await sql.connect(sqlConfig);
    console.log('Conexión a SQL Server exitosa');
    return pool;
  },

  async close(): Promise<void> {
    if (pool) {
      await pool.close();
      pool = null;
    }
  },
};