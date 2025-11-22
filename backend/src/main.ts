import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Включаем CORS для frontend (разрешаем запросы с фронтенда)
  app.enableCors({
    origin: 'http://localhost:3001', // порт, на котором работает Next.js
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  await app.listen(3000);
  console.log('Backend запущен на http://localhost:3000');
  console.log('CORS включен для http://localhost:3001');
}
bootstrap();