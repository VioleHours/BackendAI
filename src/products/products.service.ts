import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto, DeltaStockDto, SetStockDto, UpdateProductDto } from './dto';
import { PrismaService } from 'prisma/prisma.service';

function makeQrValue(productId: string) {
  return `ANIMEINV:product:${productId}`;
}

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProductDto) {
    // Creamos primero para obtener id, luego seteamos qrCodeValue usando el id
    const created = await this.prisma.product.create({
      data: {
        name: dto.name,
        productType: dto.productType,
        animeCategory: dto.animeCategory,
        quantity: dto.quantity,
        locationId: dto.locationId,
        size: dto.size,
        isBroken: dto.isBroken ?? false,
        photoUrl: dto.photoUrl,
        description: dto.description,
        qrCodeValue: 'TEMP', // se actualiza abajo
      },
    });

    const qr = makeQrValue(created.id);

    return this.prisma.product.update({
      where: { id: created.id },
      data: { qrCodeValue: qr },
      include: { location: true },
    });
  }

  async get(id: string) {
    const p = await this.prisma.product.findUnique({ where: { id }, include: { location: true } });
    if (!p) throw new NotFoundException('Product not found');
    return p;
  }

  async list(params: {
    search?: string;
    animeCategory?: string;
    productType?: string;
    locationId?: string;
    stock?: 'in' | 'out';
  }) {
    const { search, animeCategory, productType, locationId, stock } = params;

    return this.prisma.product.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { name: { contains: search, mode: 'insensitive' } },
                  { description: { contains: search, mode: 'insensitive' } },
                ],
              }
            : {},
          animeCategory ? { animeCategory } : {},
          productType ? { productType } : {},
          locationId ? { locationId } : {},
          stock === 'in' ? { quantity: { gt: 0 } } : {},
          stock === 'out' ? { quantity: 0 } : {},
        ],
      },
      include: { location: true },
      orderBy: [{ updatedAt: 'desc' }],
    });
  }

  async update(id: string, dto: UpdateProductDto) {
    const exists = await this.prisma.product.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Product not found');

    return this.prisma.product.update({
      where: { id },
      data: dto,
      include: { location: true },
    });
  }

  async remove(id: string) {
    const exists = await this.prisma.product.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Product not found');
    return this.prisma.product.delete({ where: { id } });
  }

  async setStock(id: string, dto: SetStockDto) {
    const exists = await this.prisma.product.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Product not found');

    return this.prisma.product.update({
      where: { id },
      data: { quantity: dto.quantity },
      include: { location: true },
    });
  }

  async deltaStock(id: string, dto: DeltaStockDto) {
    const exists = await this.prisma.product.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Product not found');

    const next = exists.quantity + dto.delta;
    if (next < 0) throw new BadRequestException('Stock cannot be negative');

    return this.prisma.product.update({
      where: { id },
      data: { quantity: next },
      include: { location: true },
    });
  }

  async findByQr(qrCodeValue: string) {
    const p = await this.prisma.product.findUnique({
      where: { qrCodeValue },
      include: { location: true },
    });
    if (!p) throw new NotFoundException('Product not found for QR');
    return p;
  }
}
