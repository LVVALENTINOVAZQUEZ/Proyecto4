import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UsersModule } from './modules/Users/users.module';
import { ProductsModule } from './modules/Products/products.module';
import { AuthModule } from './modules/Auth/auth.module';
import { LoggerMiddleware } from './middlewares/logger.middleware';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import typeorm from './config/typeorm';
import { CategoriesModule } from './modules/categories/categories.module';
import { OrdersModule } from './modules/orders/orders.module';
import { FileUploadModule } from './file-upload/file-upload.module';
import { JwtModule } from '@nestjs/jwt';


@Module({
   imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [typeorm], 
}),
TypeOrmModule.forRootAsync({
  inject: [ConfigService],
useFactory: (config: ConfigService) => config.get('typeorm'),
}),
JwtModule.register({
  global: true,
  secret: process.env.JWT_SECRET,
  signOptions: { expiresIn: '60m'},
}),
ProductsModule,
UsersModule,
AuthModule,
CategoriesModule,
OrdersModule,
FileUploadModule,  
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

