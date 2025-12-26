import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from '../auth/api-key.guard';
import { ProductsService } from './products.service';
import { CreateProductDto, DeltaStockDto, SetStockDto, UpdateProductDto } from './dto';

@UseGuards(ApiKeyGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.service.create(dto);
  }

  @Get()
  list(
    @Query('search') search?: string,
    @Query('animeCategory') animeCategory?: string,
    @Query('productType') productType?: string,
    @Query('locationId') locationId?: string,
    @Query('stock') stock?: 'in' | 'out',
  ) {
    return this.service.list({ search, animeCategory, productType, locationId, stock });
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.service.get(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Patch(':id/stock/set')
  setStock(@Param('id') id: string, @Body() dto: SetStockDto) {
    return this.service.setStock(id, dto);
  }

  @Patch(':id/stock/delta')
  deltaStock(@Param('id') id: string, @Body() dto: DeltaStockDto) {
    return this.service.deltaStock(id, dto);
  }

  @Get('by-qr/value')
  byQr(@Query('qr') qr: string) {
    return this.service.findByQr(qr);
  }
}
