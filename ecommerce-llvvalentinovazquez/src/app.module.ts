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
ProductsModule,
UsersModule,
AuthModule,
CategoriesModule,
OrdersModule,  
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

