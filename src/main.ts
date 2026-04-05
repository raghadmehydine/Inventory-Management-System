import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { LOggerInterceptor } from 'src/shared/interceptors/logger.interceptor';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:true,
      forbidNonWhitelisted:true,
    })
  );
  app.useGlobalInterceptors(new LOggerInterceptor());
  
  const config = new DocumentBuilder()
  .setTitle('Inventory Managemet System')
  .setDescription('Description')
  .setVersion('1.0')
  .addBearerAuth()
  .build();
  const document =  SwaggerModule.createDocument(app,config);
  SwaggerModule.setup('api-docs',app,document);

  app.use(
    helmet({
      contentSecurityPolicy:false,
    })
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
