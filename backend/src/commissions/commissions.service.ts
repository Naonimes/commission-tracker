import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CommissionsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: number) {
    return this.prisma.commission.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(
    userId: number,
    data: { clientName: string; type: string; price: number; status?: string },
  ) {
    return this.prisma.commission.create({
      data: {
        clientName: data.clientName,
        type: data.type,
        price: Number(data.price),
        status: data.status || 'Queue',
        userId,
      },
    });
  }

  async update(
    id: number,
    userId: number,
    data: { clientName?: string; type?: string; price?: number; status?: string },
  ) {
    const existing = await this.prisma.commission.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundException('Data commission tidak ditemukan');
    }

    return this.prisma.commission.update({
      where: { id },
      data: {
        ...data,
        price: data.price !== undefined ? Number(data.price) : undefined,
      },
    });
  }

  async remove(id: number, userId: number) {
    const existing = await this.prisma.commission.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      throw new NotFoundException('Data commission tidak ditemukan');
    }

    return this.prisma.commission.delete({
      where: { id },
    });
  }
}