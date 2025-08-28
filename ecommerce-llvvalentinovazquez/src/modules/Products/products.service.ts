import { Injectable } from "@nestjs/common";
import { ProductsRepository } from "./product.repository";
import { User } from "../Users/users.entity";
import { Product } from "./products.entity";

@Injectable()
export class ProductsService {
    constructor(private readonly productsRepository: ProductsRepository){}
   findAll(page: number = 1, limit: number = 5): Product[] {
    return this.productsRepository.findAll(page, limit);
}

  addOne(createProduct: Product): string {
      this.productsRepository.addOne(createProduct);
      return `Nuevo usuario creado con #${createProduct.id}`; 
  }
  
  findOne(id: string): Product | undefined {
    return this.productsRepository.findOne(id);
      }
  
  update(id: string, updatedProduct: Product): string {
      return this.productsRepository.update(id, updatedProduct);
  }
  
  remove(id: string): string {
      return this.productsRepository.delete(id);
  
  }
}