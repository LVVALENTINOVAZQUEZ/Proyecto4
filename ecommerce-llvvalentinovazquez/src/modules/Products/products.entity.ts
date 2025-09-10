import { Category } from "src/modules/categories/entities/categories.entity";
import { OrderDetail } from "src/modules/orders/entities/orders-details.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";




@Entity()
export class Product {
    @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    
  type: 'varchar',
  length: 50,
  unique: true,
  nullable: false, 
})
  name: string;

  @Column({
    type: 'text',
    nullable: false 
    
})
  description: string;


@Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false 
})
  price: number;



  @Column({
    
  type: 'int',
  nullable: false 
})
  stock: number;

  @Column({ 
  type: 'text',
  default: 'https://assets.soyhenry.com/LOGO-REDES-01_og.jpg'
  })
  imgUrl: string;

  @ManyToMany(() => OrderDetail, (orderDetail) => orderDetail.products)
  orderDetails: OrderDetail[];

  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Category
}