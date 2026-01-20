import { Injectable } from '@nestjs/common';
import { Banner, Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BannerService {

    constructor(private readonly prisma: PrismaService) {}

        async create(data: Prisma.BannerCreateInput): Promise<Banner> {
            return this.prisma.banner.create({ data });
        }
        async findAll(): Promise<Banner[]> {
            return this.prisma.banner.findMany();
        }

        async findOne(maBanner: number): Promise<Banner | null> {
            return this.prisma.banner.findUnique({ where: { maBanner } });
        }

        async update(maBanner: number, data: Prisma.BannerUpdateInput): Promise<Banner>  {
            return this.prisma.banner.update({
                where: { maBanner },    
                data,
            });
        }

        async remove(maBanner: number): Promise<Banner> {
            return this.prisma.banner.delete({ where: { maBanner } });
        }


}
