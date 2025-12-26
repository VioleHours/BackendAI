import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLocationDto, UpdateLocationDto } from './dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class LocationsService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.location.findMany({ orderBy: [{ type: 'asc' }, { name: 'asc' }] });
  }

  async create(dto: CreateLocationDto) {
    try {
      return await this.prisma.location.create({ data: dto });
    } catch (e: any) {
      throw new BadRequestException('Location already exists or invalid');
    }
  }

  async update(id: string, dto: UpdateLocationDto) {
    const exists = await this.prisma.location.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Location not found');
    return this.prisma.location.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const exists = await this.prisma.location.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Location not found');
    return this.prisma.location.delete({ where: { id } });
  }
}
