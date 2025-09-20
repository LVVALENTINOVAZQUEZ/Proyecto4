import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Order } from "src/modules/orders/entities/orders.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @ApiProperty({ description: 'ID único del usuario', example: 'a3f1b2c4-d5e6-7890-ab12-cd34ef56gh78' })
    @PrimaryGeneratedColumn('uuid')
    id: string
    
    @ApiProperty({ description: 'Nombre del usuario', example: 'Juan Pérez' })
    @Column({
        type: 'varchar',
        length: 50,
        nullable: false
    })
    name: string
    
    @ApiProperty({ description: 'Correo electrónico', example: 'juanperez@gmail.com' })
    @Column({
        type: 'varchar',
        length: 50,
        nullable: false,
        unique: true
    })
    email: string
    
    
    @ApiProperty({ description: 'Contraseña encriptada', example: '$2b$10$...' })
    @Column({
        type: 'varchar',
        // length: 20,
        nullable: false
    })
    password: string
    
  @ApiProperty({ description: 'Número de teléfono', example: 1122334455 })
  @Column({ 
          type: 'int', 
    }) 
    phone: number
    
    
    @ApiPropertyOptional({ description: 'País', example: 'Argentina' })
    @Column({
        type: 'varchar',
        length: 50,
     })
    country?: string
    
    
    @ApiPropertyOptional({ description: 'Dirección', example: 'Av. Siempre Viva 742' })
    @Column({
        type: 'text',
    })
    address?: string
    
    @ApiPropertyOptional({ description: 'Ciudad', example: 'Buenos Aires' })
    @Column({
        type: 'varchar',
        length: 50,
    })
    city?: string
    
    @ApiPropertyOptional({ description: 'Indica si el usuario es administrador', example: false })
    @Column({
        type: 'boolean',
        default: false,
    })
    isAdmin?: boolean
    
    
    @ApiPropertyOptional({ type: () => [Order], description: 'Órdenes asociadas al usuario' })
    @OneToMany(() => Order, (order) => order.user)
    orders?: Order[]
}