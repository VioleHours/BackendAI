import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { LocationsModule } from './locations/locations.module';
import { PrismaModule } from 'prisma/prisma.module';

@Module({
  imports: [PrismaModule, ProductsModule, LocationsModule],
})
export class AppModule {}
