import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/orders.entity';
import { OrderDetail } from './entities/orders-details.entity';

@Injectable()
export class OrdersRepository {
  constructor(
    @InjectRepository(Order)
    private ordersRepo: Repository<Order>,
    @InjectRepository(OrderDetail)
    private orderDetailsRepo: Repository<OrderDetail>,
  ) {}

  async create(orderData: Partial<Order>, detailData: Partial<OrderDetail>): Promise<Order> {
    const detail = this.orderDetailsRepo.create(detailData);
    await this.orderDetailsRepo.save(detail);

    const order = this.ordersRepo.create({ ...orderData, orderDetail: detail });
    return this.ordersRepo.save(order);
  }

  async findAll(): Promise<Order[]> {
    return this.ordersRepo.find({ relations: ['user', 'orderDetail'] });
  }

  async findOne(id: string): Promise<Order | null> {
    return this.ordersRepo.findOne({ where: { id }, relations: ['user', 'orderDetail'] });
  }
}
