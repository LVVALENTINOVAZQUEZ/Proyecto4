import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Category } from "src/modules/categories/entities/categories.entity";
import { OrderDetail } from "src/modules/orders/entities/orders-details.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";




@Entity()
export class Product {
  
  @ApiProperty({ description: 'ID único del producto', example: 'a3f1b2c4-d5e6-7890-ab12-cd34ef56gh78' })
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  
  @ApiProperty({ description: 'Nombre del producto', example: 'Smartphone Samsung Galaxy S23' })
  @Column({
  type: 'varchar',
  length: 50,
  unique: true,
  nullable: false, 
})
  name: string;
 
  @ApiProperty({ description: 'Descripción del producto', example: 'El Samsung Galaxy S23 es un smartphone de última generación con una pantalla AMOLED de 6.1 pulgadas, cámara de 50 MP y procesador Snapdragon 8 Gen 2.' })
  @Column({
    type: 'text',
    nullable: false 
    
})
  description: string;

@ApiProperty({ description: 'Precio del producto', example: 799.99 })
@Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false 
})
  price: number;


  @ApiProperty({ description: 'Cantidad en stock del producto', example: 150 })
  @Column({
    
  type: 'int',
  nullable: false 
})
  stock: number;
  @ApiProperty({ description: 'URL de la imagen del producto', example: 'https://example.com/images/smartphone-samsung-galaxy-s23.jpg' })
  @Column({ 
  type: 'text',
  default: 'https://assets.soyhenry.com/LOGO-REDES-01_og.jpg'
  })
  imgUrl: string;
  
  @ApiPropertyOptional({ type: () => [OrderDetail], description: 'Detalles de órdenes que incluyen este producto' })
  @ManyToMany(() => OrderDetail, (orderDetail) => orderDetail.products)
  orderDetails: OrderDetail[];
  
  
  @ApiPropertyOptional({ type: () => Category, description: 'Categoría a la que pertenece el producto' })
  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Category
}