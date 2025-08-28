import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { ProductsController } from "./products.controller";
import {  ProductsRepository } from "./product.repository";

@Module({
    controllers: [ProductsController],
    providers: [ProductsService, ProductsRepository],
    
})
export class ProductsModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        
    }
}