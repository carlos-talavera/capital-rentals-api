import { Injectable } from '@nestjs/common';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { PROPERTY_MEDIA_KEY_PREFIX } from 'src/shared/constants';
import { FileService } from 'src/shared/modules';

@Injectable()
export class PropertyMediaService {
  constructor(private readonly fileService: FileService) {}

  public async upload(
    mediaToAdd: GraphQLUpload[],
    propertyId: number,
  ): Promise<string[]> {
    if (!mediaToAdd || mediaToAdd.length === 0) {
      return [];
    }
    // TODO: use property ID to generate the key prefix
    return this.fileService.uploadMany(
      mediaToAdd,
      `${PROPERTY_MEDIA_KEY_PREFIX}/${propertyId}`,
    );
  }
}
