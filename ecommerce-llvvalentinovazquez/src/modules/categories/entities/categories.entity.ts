import { ApiProperty } from "@nestjs/swagger";
import { Product } from "src/modules/Products/products.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";




@Entity()
export class Category {
  
  @ApiProperty({ description: 'ID único de la categoría', example: 'b4f2c3d5-e6a7-8901-bc23-de45fg67hi89' })
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  @ApiProperty({ description: 'Nombre de la categoría', example: 'Electrónica' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  name: string;
  
  @ApiProperty({ description: 'Descripción de la categoría', example: 'Dispositivos electrónicos como smartphones, laptops, tablets, etc.' })
  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}