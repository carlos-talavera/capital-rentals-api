import { PROPERTY_MEDIA_KEY_PREFIX } from '@/shared/constants';
import { FileService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { FileUpload } from 'graphql-upload-ts';
import { isEmpty } from 'lodash';

@Injectable()
export class PropertyMediaService {
  constructor(private readonly fileService: FileService) {}

  public async upload(
    files: FileUpload | FileUpload[],
    propertyUuid: string,
  ): Promise<string[]> {
    if (isEmpty(files)) {
      return [];
    }

    if (!Array.isArray(files)) {
      files = [files];
    }

    return this.fileService.uploadMany({
      files,
      keyPrefix: `${PROPERTY_MEDIA_KEY_PREFIX}/${propertyUuid}`,
    });
  }

  public async delete(urls: string[]): Promise<void> {
    this.fileService.deleteMany(urls);
  }
}
