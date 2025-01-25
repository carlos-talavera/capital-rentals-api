import { EntitiesArgs, EntityArgs } from '@/api/entities/dto';
import { EntityQuery } from '@/api/entities/entity.query';
import { Entity, EntitySelect } from '@/api/entities/models';
import { AuthUser } from '@/shared/auth/models';
import { AVATAR_KEY_PREFIX } from '@/shared/constants';
import { FileService, PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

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
  ): Promise<string> {
    if (!avatar) {
      return '';
    }

    return await this.fileService.uploadOne(
      avatar,
      `${AVATAR_KEY_PREFIX}/${entityId}`,
    );
  }
}
