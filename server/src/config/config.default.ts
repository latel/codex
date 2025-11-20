import { MidwayConfig } from '@midwayjs/core';

export default {
  keys: 'midway-report-system-secret',
  koa: {
    port: Number(process.env.PORT || 7001),
  },
  orm: {
    type: 'mysql',
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || 'password',
    database: process.env.DB_NAME || 'report_system',
    synchronize: true,
    logging: false,
    entities: ['**/entity/*{.ts,.js}'],
  },
} as MidwayConfig;
