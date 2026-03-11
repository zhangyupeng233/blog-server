import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';

function validateEnv(config: Record<string, unknown>) {
  const required = ['DATABASE_URL', 'JWT_SECRET'];
  for (const key of required) {
    if (!config[key] || String(config[key]).trim() === '') {
      throw new Error(`Missing or empty required env: ${key}`);
    }
  }
  return {
    ...config,
    port: parseInt(String(config['PORT'] || '3000'), 10),
    jwtSecret: config['JWT_SECRET'],
    jwtExpiresIn: config['JWT_EXPIRES_IN'] || '7d',
    nodeEnv: config['NODE_ENV'] || 'development',
  };
}

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
  ],
})
export class ConfigModule {}
