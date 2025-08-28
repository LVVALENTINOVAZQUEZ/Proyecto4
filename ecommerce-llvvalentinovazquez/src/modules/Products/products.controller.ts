import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "./products.entity";
import { AuthGuard } from "../Auth/guards/auth.guard";

@Controller('products')
export class ProductsController {
    constructor(private readonly producsService: ProductsService ){}
  @Get()
    @HttpCode(HttpStatus.OK)
    getProductsList(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 5,
) {
    return this.producsService.findAll(page, limit);
}

    @Post()
     @HttpCode(HttpStatus.CREATED)
     @UseGuards(AuthGuard)
    addOne(@Body() createProduct: Product) {
        return this.producsService.addOne(createProduct);
    }
    
    @Get(':id')
     @HttpCode(HttpStatus.OK)
    findOne(@Param('id') id: string) {
        return this.producsService.findOne(id);
    }
    
    @Put(':id')
     @HttpCode(HttpStatus.OK)
     @UseGuards(AuthGuard)
    update(@Param('id') id: string, @Body() updateProduct: Product) {
        return this.producsService.update(id, updateProduct);
    }
    
    @Delete(':id')
     @HttpCode(HttpStatus.OK)
     @UseGuards(AuthGuard)
    remove(@Param('id') id: string) {
        return this.producsService.remove(id);
    }
}