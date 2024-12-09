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
    private readonly prismaService: PrismaService,
    private readonly fileService: FileService,
  ) {}

  public async findOne(
    { where }: EntityArgs,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    const query = new EntityQuery(select, where, user);

    return this.prismaService.entity.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: EntitiesArgs,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity[]> {
    const query = new EntityQuery(select, where, user, args);

    return this.prismaService.entity.findMany(query.build());
  }

  public async uploadAvatar(
    avatar: GraphQLUpload,
    entityId: number,
  ): Promise<string | null> {
    if (!avatar) {
      return null;
    }

    return await this.fileService.uploadOne(avatar, `entities/${entityId}`);
  }
}
