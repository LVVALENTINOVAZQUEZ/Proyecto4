import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Category } from '../categories/entities/categories.entity'
import * as data from '../../utils/seeder.json'

@Injectable()
export class CategoriesRepository {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async getCategories() {
    return await this.categoriesRepository.find()
  }

  async addCategories() {
    // Comprobación para asegurarnos de que "data" sea un array
    const categoriesData: any[] = Array.isArray(data)
      ? data
      : (data as any)?.default

    if (!Array.isArray(categoriesData)) {
      console.error('❌ El seeder importado no es un array:', data)
      throw new Error('seeder.json no exporta un array válido')
    }

    for (const element of categoriesData) {
      const categoryExists = await this.categoriesRepository.findOne({
        where: { name: element.category },
      })

      if (!categoryExists) {
        const newCategory = this.categoriesRepository.create({
          name: element.category,
        })
        await this.categoriesRepository.save(newCategory)
      }
    }

    return 'Categorías agregadas'
  }
}
