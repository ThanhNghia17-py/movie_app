import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { DatVe, Prisma } from '@prisma/client';


@Injectable()
export class DatVeService {

    constructor(private readonly prisma: PrismaService) {}

        async create(data: Prisma.DatVeCreateInput): Promise<DatVe> {
            return this.prisma.datVe.create({ data });
        }
        async findAll(): Promise<DatVe[]> {
            return this.prisma.datVe.findMany();
        }

        async findOne(maDatVe: number): Promise<DatVe | null> {
            return this.prisma.datVe.findUnique({ 
                where: { maDatVe } });
        }

        async update(maDatVe: number, data: Prisma.DatVeUpdateInput): Promise<DatVe> {
            return this.prisma.datVe.update({
                where: { maDatVe },
                data,
            });
        }

        async remove(maDatVe: number): Promise<DatVe> {
            return this.prisma.datVe.delete({ where: { maDatVe } });
        }   
}
