import { ApiProperty } from "@nestjs/swagger";
import { ArrayMinSize, IsArray, IsNotEmpty, isNotEmpty, IsUUID } from "class-validator";
import { Product } from "src/modules/Products/products.entity";

// export class CreateOrderProductDto {
//   @IsUUID()
//   @IsNotEmpty()
//   id: string;
// }

export class CreateOrderDto {
   @ApiProperty({
    description: 'Contraseña (8-15 caracteres, con mayúsculas, minúsculas, números y símbolos)',
    example: 'Passw0rd!'
  })

  @IsUUID()
  @IsNotEmpty()
  userId: string;
  

  
  @ApiProperty({ type: [Product], description: 'Lista de productos en la orden' })
  @IsArray()
  @ArrayMinSize(1, {message: 'Debe incluir al menos un producto'})
  products: Partial<Product>[];
}