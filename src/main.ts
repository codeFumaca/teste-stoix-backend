import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { doubleCsrf } from 'csrf-csrf';;

async function bootstrap() {

  const {
    doubleCsrfProtection,
  } = doubleCsrf({
    getSecret: () => process.env.CSRF_SECRET || 'default_secret',
    getSessionIdentifier: (req) => req.cookies.authentication || req.ip || 'anonymous',
  });

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.use(doubleCsrfProtection)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
