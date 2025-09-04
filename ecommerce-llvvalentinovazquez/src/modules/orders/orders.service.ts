import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { Order } from './entities/orders.entity';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async create(orderData: Partial<Order>, detailData: any) {
    return this.ordersRepository.create(orderData, detailData);
  }

  async findAll() {
    return this.ordersRepository.findAll();
  }

  async findOne(id: string) {
    return this.ordersRepository.findOne(id);
  }
}
