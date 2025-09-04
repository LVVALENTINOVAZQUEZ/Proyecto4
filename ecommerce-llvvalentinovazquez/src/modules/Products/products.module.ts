import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { ProductsController } from "./products.controller";
import {  ProductsRepository } from "./product.repository";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Category } from "../categories/entities/categories.entity";
import { Product } from "./products.entity";

@Module({
    imports: [
    TypeOrmModule.forFeature([Product, Category]), // <--- necesario
],
    controllers: [ProductsController],
    providers: [ProductsService, ProductsRepository],
    
})
export class ProductsModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        
    }
}