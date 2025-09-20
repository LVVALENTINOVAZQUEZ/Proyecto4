import { Column, Entity, JoinTable, ManyToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Order } from "./orders.entity";
import { Product } from "src/modules/Products/products.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity()
export class OrderDetail {
  @ApiProperty({ description: 'ID único del detalle de la orden', example: 'd6e7f8g9-0123-ab45-cd67-ef89gh01ij23' })
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @ApiProperty({ description: 'Cantidad total de productos en el detalle de la orden', example: 3 })
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price: number;
  
  @ApiProperty({ type: () => Order, description: 'Orden asociada a este detalle' })
  @OneToOne(() => Order, (order) => order.orderDetail)
  order: Order;

  @ApiProperty({ type: () => [Product], description: 'Productos incluidos en este detalle de la orden' })
  @ManyToMany(() => Product)
  @JoinTable({
    name: 'order_details_products',
  })
  products: Product[];
}
