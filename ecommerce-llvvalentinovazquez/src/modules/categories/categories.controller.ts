import { Controller, Get } from '@nestjs/common'
import { CategoriesService } from './categories.service'
import { ApiTags } from '@nestjs/swagger'


@ApiTags('Categorías de productos')
@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Get('seeder')
  async addCategories() {
    return await this.categoriesService.addCategories()
  }

  @Get()
  async getCategories() {
    return await this.categoriesService.getCategories()
  }
}