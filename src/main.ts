import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      //forbidNonWhitelisted: true, // Sirve para evitar para evitar que el usuario ingrese mas campos de los que debe
      //transform: true, // Transforma los tipos de datos automaticamente
      //transformOptions: {
      //  enableImplicitConversion: true, // Habilita la conversion implicita de tipos
      //},
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
