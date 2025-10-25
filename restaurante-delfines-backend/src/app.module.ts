import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

// Controladores y Servicios base
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Módulos
import { EmpleadosModule } from './empleados/empleados.module';
import { InventarioModule } from './inventario/inventario.module';
import { MesasModule } from './mesas/mesas.module';
import { MenuModule } from './menu/menu.module';
import { OrdenesModule } from './ordenes/ordenes.module';
import { AuthModule } from './auth/auth.module';

// Entidades
import { Empleado } from './empleados/entities/empleado.entity';
import { Insumo } from './inventario/entities/insumo.entity';
import { Mesa } from './mesas/entities/mesa.entity';
import { MenuItem } from './menu/entities/menu-item.entity';
import { MenuInsumo } from './menu/entities/menu-insumo.entity';
import { Orden } from './ordenes/entities/ordene.entity';
import { DetalleOrden } from './ordenes/entities/detalle-orden.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      // ✅ añadimos todas las entidades, incluyendo MenuInsumo
      entities: [
        Empleado,
        Insumo,
        Mesa,
        MenuItem,
        MenuInsumo, // 👈 importante
        Orden,
        DetalleOrden,
      ],
      synchronize: true,
    }),
    // ✅ módulos
    EmpleadosModule,
    InventarioModule,
    MesasModule,
    MenuModule,
    OrdenesModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
