import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.entity';
import { AuthGuard } from '../Auth/guards/auth.guard';
import { validateProduct } from 'src/utils/validate';
import { Roles } from 'src/decorators/roles/roles.decorator';
import { Role } from 'src/enum/roles.enum';
import { RolesGuard } from '../Auth/guards/roles.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';






@ApiTags('Products - Endpoints')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('list')
  @HttpCode(HttpStatus.OK)
  async findAll(@Query('page') page: number, @Query('limit') limit: number) {
    return await this.productsService.findAll(page, limit)
  }
  
  @Get('seeder')
  @HttpCode(HttpStatus.OK)
  async addProducts() {
    return await this.productsService.addProducts();
  }
  
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.productsService.findOne(id);
  }


  
  @Get()
@HttpCode(HttpStatus.OK)
async findAllDefault() {
  const defaultPage = 1;
  const defaultLimit = 5;
  return await this.productsService.findAll(defaultPage, defaultLimit);
}





@Post()
@UseGuards(AuthGuard)
@ApiBearerAuth()
@HttpCode(HttpStatus.CREATED)
async addOne(@Body() createProduct: Product) {
  if (!validateProduct(createProduct)) return 'Producto no válido';
  return await this.productsService.addOne(createProduct);
}


@Put(':id')
@Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
@HttpCode(HttpStatus.OK)
async update(@Query('id', ParseUUIDPipe) id: string, @Body() updateProduct: Product) {
  return await this.productsService.update(id, updateProduct)
}


  @Delete(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.productsService.remove(id);
  }
}
