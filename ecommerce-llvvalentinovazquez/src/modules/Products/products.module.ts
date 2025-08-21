import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { ProductsController } from "./products.controller";

@Module({
    providers: [ProductsService],
    controllers: [ProductsController],
    
})
export class ProductsModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        
    }
}