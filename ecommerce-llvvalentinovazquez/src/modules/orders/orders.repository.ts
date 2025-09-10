import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Order } from './entities/orders.entity';
import { OrderDetail } from './entities/orders-details.entity';
import { Product } from '../Products/products.entity';
import { User } from '../Users/users.entity';
import { CreateOrderDto } from './dto/create-orders.dto';

@Injectable()
export class OrdersRepository {
  constructor(
    private dataSource: DataSource, // para QueryRunner
    @InjectRepository(Order)
    private ordersRepo: Repository<Order>,
    @InjectRepository(OrderDetail)
    private orderDetailsRepo: Repository<OrderDetail>,
    @InjectRepository(Product)
    private productsRepo: Repository<Product>,
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  // addOrder: crea order + detail, actualiza stock (1 unidad por producto), todo en transacción
  async addOrder(createOrderDto: CreateOrderDto): Promise<any> {
    const { userId, products } = createOrderDto;

    if (!userId || !Array.isArray(products) || products.length === 0) {
      throw new BadRequestException('userId y products son requeridos');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1) buscar usuario
      const user = await queryRunner.manager.findOne(User, { where: { id: userId } });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      // 2) crear order preliminar (sin detalle aún)
      const order = queryRunner.manager.create(Order, {
        date: new Date(),
        user,
      });
      const savedOrder = await queryRunner.manager.save(order);

      // 3) procesar productos: buscar, chequear stock, decrementar y acumular total
      const selectedProducts: Product[] = [];
      let total = 0;

      for (const p of products) {
        const prod = await queryRunner.manager.findOne(Product, { where: { id: p.id } });

        // ignorar si no existe o stock <= 0
        if (!prod) {
          // opcional: podrías recolectar noFound list
          continue;
        }
        const stock = Number(prod.stock);
        if (stock <= 0) {
          continue;
        }

        // decrementar stock en 1
        prod.stock = stock - 1;
        await queryRunner.manager.save(prod);

        selectedProducts.push(prod);
        total += Number(prod.price);
      }

      if (selectedProducts.length === 0) {
        // nada para comprar, revertir
        await queryRunner.rollbackTransaction();
        throw new BadRequestException('No hay productos válidos con stock > 0');
      }

      // 4) crear orderDetail y asociar productos
      const detail = queryRunner.manager.create(OrderDetail, {
        price: total,
        products: selectedProducts,
      });
      const savedDetail = await queryRunner.manager.save(detail);

      // 5) asociar detalle a la orden y actualizar orden
      savedOrder.orderDetail = savedDetail;
      await queryRunner.manager.save(savedOrder);

      await queryRunner.commitTransaction();

      // devolver la orden con detalle (puede venir con ids y total)
      return {
        order: { id: savedOrder.id, date: savedOrder.date, userId: user.id },
        detail: { id: savedDetail.id, price: savedDetail.price },
        products: selectedProducts.map((pr) => ({ id: pr.id, name: pr.name, price: pr.price })),
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  // get all orders (con relaciones)
  async findAll(): Promise<Order[]> {
    return this.ordersRepo.find({ relations: { user: true, orderDetail: { products: true } } });
  }

  // get single order with detail and products
  async getOrder(id: string): Promise<any> {
    const order = await this.ordersRepo.findOne({
      where: { id },
      relations: { user: true, orderDetail: { products: true } },
    });

    if (!order) {
  throw new NotFoundException(`Orden con id ${id} no encontrada`);
}

    return {
      order: { id: order.id, date: order.date, userId: order.user?.id },
      detail: {
        id: order.orderDetail?.id,
        price: order.orderDetail?.price,
        products: order.orderDetail?.products?.map((p) => ({ id: p.id, name: p.name, price: p.price })),
      },
    };
  }
}
