import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { OrderDetail } from "./orders-details.entity";
import { User } from "src/modules/Users/users.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity()
export class Order {
  
  @ApiProperty({ description: 'ID único de la orden', example: 'c5d6e7f8-9012-ab34-cd56-ef78gh90ij12' })
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @ApiProperty({ description: 'Fecha de creación de la orden', example: '2024-06-15T14:30:00Z' })
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @ApiProperty({ description: 'Estado de la orden', example: 'pending' })
  @OneToOne(() => OrderDetail, (orderDetail) => orderDetail.order, { cascade: true })
  @JoinColumn({ name: 'order_detail_id' })
  orderDetail: OrderDetail;
  
  
  @ApiProperty({ type: () => User, description: 'Usuario que realizó la orden' })
  @ManyToOne(() => User, (user) => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
