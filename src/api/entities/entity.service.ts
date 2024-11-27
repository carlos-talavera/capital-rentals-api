import { Injectable } from '@nestjs/common';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import {
  FileService,
  FilterTransformationService,
  PrismaService,
} from 'src/shared/modules';
import { EntitiesArgs, EntityArgs } from './dto';
import { EntityQuery } from './entity.query';
import { Entity, EntitySelect } from './models';

@Injectable()
export class EntityService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private fileService: FileService,
  ) {}

  async findOne(args: EntityArgs, { select }: EntitySelect): Promise<Entity> {
    const query = new EntityQuery({ select, where: args.where });
    query.filterByNonDeleted();
    query.filterByNonDeletedConnections();

    const { where, ...builtQuery } = query.build();

    return await this.prismaService.entity.findFirst({
      select: builtQuery.select,
      where,
    });
  }

  async findAll(
    args: EntitiesArgs,
    { select }: EntitySelect,
  ): Promise<Entity[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new EntityQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();
    query.filterByNonDeletedConnections();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.entity.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
  }

  async uploadAvatar(
    avatar: GraphQLUpload,
    entityId: number,
  ): Promise<string | null> {
    if (!avatar) {
      return null;
    }

    return await this.fileService.uploadOne(avatar, `entities/${entityId}`);
  }
}
