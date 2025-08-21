import { Controller, Get } from "@nestjs/common";
import { ProductsService } from "./products.service";

@Controller('products')
export class ProductsController {
    constructor(private readonly producsService: ProductsService ){}
    @Get()
     getProducts() {
        return this.producsService.getProducts();
    }

}