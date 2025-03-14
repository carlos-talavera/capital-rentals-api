import { EntitiesArgs, EntityArgs } from '@/api/entities/dto';
import { EntityQuery } from '@/api/entities/entity.query';
import { Entity, EntitySelect } from '@/api/entities/models';
import { AuthUser } from '@/shared/auth/models';
import { AVATAR_KEY_PREFIX } from '@/shared/constants';
import { FileService, PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { FileUpload } from 'graphql-upload-ts';
import { isNil } from 'lodash';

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
    avatar: FileUpload,
    entityUuid: string,
  ): Promise<string | null> {
    if (isNil(avatar)) {
      return null;
    }

    return this.fileService.uploadOne({
      file: avatar,
      keyPrefix: `${AVATAR_KEY_PREFIX}/${entityUuid}`,
    });
  }

  public async deleteAvatar(url: string): Promise<void> {
    this.fileService.deleteOne(url);
  }
}
