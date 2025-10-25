import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // --- AÑADE ESTA LÍNEA ---
  // Habilita CORS para que el frontend pueda comunicarse con el backend
  app.enableCors();
  // -------------------------

  app.useGlobalPipes(new ValidationPipe());
  
  const port = process.env.PORT || 3000;
  await app.listen(3000);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();