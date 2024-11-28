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

  async findOne(
    { where }: EntityArgs,
    { select }: EntitySelect,
  ): Promise<Entity> {
    const query = new EntityQuery(select, where);
    query.filterByNonDeleted().filterByNonDeletedConnections();

    return await this.prismaService.entity.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: EntitiesArgs,
    { select }: EntitySelect,
  ): Promise<Entity[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new EntityQuery(select, where, args);
    query.filterByNonDeleted().filterByNonDeletedConnections();

    return this.prismaService.entity.findMany(query.build());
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
