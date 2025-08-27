import { Product } from "./products.entity";

export class ProductsRepository {
    private products: Product[] = [
        {
            id: '1',
            name: 'Producto 1',
            description: 'Descripción del producto 1',
            price: 100,
            stock: true,
            imgUrl: 'https://example.com/producto1.jpg'
        },
        {
            id: '2',
            name: 'Producto 2',
            description: 'Descripción del producto 2',
            price: 200,
            stock: false,
            imgUrl: 'https://example.com/producto2.jpg'
        },
       
    ]

  findAll(page: number = 1, limit: number = 5): Product[] {
    const startIndex = (page - 1) * limit;
    return this.products.slice(startIndex, startIndex + limit);
}
  

    findOne(id: string): Product | undefined {
            const productFound = this.products.find((product) => product.id == id)
            return productFound;
        }
    
        addOne(newProduct: Product): string {
            const newId = this.findAll().length + 1;
            newProduct.id = newId.toString();
            this.products.push(newProduct);
            return `Usuario #${newProduct.id} creado`;
        }
    
        update(id: string, updatedProduct: Product): string {
            const index = this.products.findIndex((product) => product.id == id);
        
    

    this.products[index].name = updatedProduct.name
    this.products[index].description = updatedProduct.description
    this.products[index].price = updatedProduct.price
    this.products[index].stock = updatedProduct.stock
    this.products[index].imgUrl = updatedProduct.imgUrl
    
        
            return `Usuario #${index} actualizado`;
        }
    
    delete(id: string): string {
        const index = this.products.findIndex((product) => product.id == id);
        this.products.splice(index, 1);
    
        return `Usuario #${id} eliminado`;
    }
    }
        

