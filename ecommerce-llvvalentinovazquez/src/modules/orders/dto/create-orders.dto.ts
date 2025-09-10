import { ArrayMinSize, IsArray, IsNotEmpty, isNotEmpty, IsUUID } from "class-validator";
import { Product } from "src/modules/Products/products.entity";

// export class CreateOrderProductDto {
//   @IsUUID()
//   @IsNotEmpty()
//   id: string;
// }

export class CreateOrderDto {
  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @IsArray()
  @ArrayMinSize(1, {message: 'Debe incluir al menos un producto'})
  products: Partial<Product>[];
}