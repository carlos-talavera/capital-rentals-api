import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { PropertiesArgs, PropertyArgs } from './dto';
import { Property, PropertySelect } from './models';

@Injectable()
export class PropertyService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findOne(
    args: PropertyArgs,
    { select }: PropertySelect,
  ): Promise<Property> {
    return this.prismaService.property.findUnique({ ...args, select });
  }

  async findAll(
    args: PropertiesArgs,
    { select }: PropertySelect,
  ): Promise<Property[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.property.findMany({ ...args, select });
  }
}
