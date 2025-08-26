import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "./products.entity";

@Controller('products')
export class ProductsController {
    constructor(private readonly producsService: ProductsService ){}
    @Get()
     getProductsList() {
        return this.producsService.findAll();
    }

    @Post()
    addOne(@Body() createProduct: Product) {
        return this.producsService.addOne(createProduct);
    }
    
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.producsService.findOne(id);
    }
    
    @Put(':id')
    update(@Param('id') id: string, @Body() updateProduct: Product) {
        return this.producsService.update(id, updateProduct);
    }
    
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.producsService.remove(id);
    }
}