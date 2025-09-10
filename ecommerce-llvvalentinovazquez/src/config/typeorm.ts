import { registerAs } from '@nestjs/config'
import { config as dotenvConfig } from 'dotenv'
import { DataSource, DataSourceOptions } from 'typeorm'

// Cargar variables desde el archivo .env
dotenvConfig({ path: '.env' })

// Configuración de la conexión
const config = {
  type: 'postgres',
  host: `${process.env.DB_HOST}`,
  port: `${process.env.DB_PORT}`,
  username: `${process.env.DB_USERNAME}`,
  password: `${process.env.DB_PASSWORD}`,
  database: `${process.env.DB_NAME}`,
  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/migrations{.ts,.js}'],
  autoLoadEntities: true,
  synchronize: false,
}

// Exportar la configuración como módulo de NestJS
export default registerAs('typeorm', () => config)

// Crear la instancia de conexión para TypeORM
export const connectionSource = new DataSource(config as DataSourceOptions)