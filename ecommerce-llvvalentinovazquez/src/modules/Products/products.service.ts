import { Injectable } from "@nestjs/common";
import { ProductsRepository } from "./product.repository";
import { User } from "../Users/users.entity";
import { Product } from "./products.entity";

@Injectable()
export class ProductsService {
    constructor(private readonly produductsRepository: ProductsRepository){}
    findAll() {
        return this.produductsRepository.findAll();
    }
    addOne(createProduct: Product) {
        return 'Esta acción crea un nuevo producto'; 
    
    }
    
    findOne(id: string) {
        return `Esta acción devuelve el producto con el id #${id}`;
    }
    
    update(id: string, updateProduct: Product) {
        return `Esta acción actualiza el producto con el id #${id}`;
    }
    
    remove(id: string) {
        return `Esta acción elimina el producto con el id #${id}`;
    
    }
}