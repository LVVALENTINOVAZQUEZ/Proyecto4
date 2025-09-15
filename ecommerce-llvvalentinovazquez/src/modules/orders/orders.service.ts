import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { CreateOrderDto } from './dto/create-orders.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async addOrder(createOrderDto: CreateOrderDto) {
    return this.ordersRepository.addOrder(createOrderDto);
  }

  async findAll() {
    return this.ordersRepository.findAll();
  }

  async getOrder(id: string) {
    return this.ordersRepository.getOrder(id);
  }
}
