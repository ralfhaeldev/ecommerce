import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Core nest RESTFul API')
    .setDescription('test endpoints')
    .setVersion('1.0')
    .addCookieAuth('jwt', {
      type: 'apiKey',
      in: 'cookie',
      description: 'Token JWT almacenado en cookie',
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  app.enableCors({
    origin: 'http://localhost:4200', // Angular frontend
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
