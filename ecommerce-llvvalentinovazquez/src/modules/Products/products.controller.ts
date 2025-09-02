import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "./products.entity";
import { AuthGuard } from "../Auth/guards/auth.guard";

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('list')
  @HttpCode(HttpStatus.OK)
  async getProductsList(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 5,
  ) {
    return await this.productsService.findAll(page, limit);
  }

  // endpoint "seeder" conservado (ajustá para que llame a un método seed() si lo implementás en el service)
  @Get('seeder')
  @HttpCode(HttpStatus.OK)
  async runSeeder() {
    return await this.productsService.findAll(1, 100); // o productsService.seed() si existe
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string) {
    return await this.productsService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.CREATED)
  async addOne(@Body() createProduct: Product) {
    return await this.productsService.addOne(createProduct);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async update(@Param('id') id: string, @Body() updateProduct: Product) {
    return await this.productsService.update(id, updateProduct);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string) {
    return await this.productsService.remove(id);
  }
}
