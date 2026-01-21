// import * as dotenv from 'dotenv';
// dotenv.config();

// import { NestFactory } from '@nestjs/core';
// import { ConfigModule } from '@nestjs/config';
// import { ConfigService } from '@nestjs/config';
// import { AppModule } from './app.module';
// import { ValidationPipe } from '@nestjs/common';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);
//   app.useGlobalPipes(new ValidationPipe({
//     whitelist: true, 
//     forbidNonWhitelisted: true,
//     transform: true,
//   })
//   );
//   const configService = app.get(ConfigService);
//   const port = configService.get<number>('PORT') ||3000;
//   await app.listen(port);
//   console.log(`🤷 Server online at http://localhost:${process.env.PORT}`);
// }
// bootstrap();
import * as dotenv from 'dotenv';
dotenv.config();

import { NestFactory } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 👉 Swagger config
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Movie API')
    .setDescription('Swagger API for Movie Project')
    .setVersion('1.0')
    .addBearerAuth() // 👈 để có Authorize
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, swaggerDocument); // 👈 http://localhost:3000/api

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3000;

  await app.listen(port);
  console.log(`🤷 Server online at http://localhost:${port}`);
}
bootstrap();
