import { Injectable } from '@nestjs/common';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { AuthUser } from 'src/shared/auth/models';
import { FileService, PrismaService } from 'src/shared/modules';
import { EntitiesArgs, EntityArgs } from './dto';
import { EntityQuery } from './entity.query';
import { Entity, EntitySelect } from './models';

@Injectable()
export class EntityService {
  constructor(
    private prismaService: PrismaService,
    private fileService: FileService,
  ) {}

  async findOne(
    { where }: EntityArgs,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    const query = new EntityQuery(select, where, user);
    query.filterByNonDeleted();

    return this.prismaService.entity.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: EntitiesArgs,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity[]> {
    const query = new EntityQuery(select, where, user, args);
    query.filterByNonDeleted();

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
