import {
  CADASTRAL_PLAN_KEY_PREFIX,
  PROPERTY_MEDIA_KEY_PREFIX,
} from '@/shared/constants';
import { FileService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { FileUpload } from 'graphql-upload-ts';

@Injectable()
export class PropertyMediaService {
  constructor(private readonly fileService: FileService) {}

  public async upload(
    files: FileUpload | FileUpload[],
    propertyId: number,
  ): Promise<string[]> {
    if (!files || (Array.isArray(files) && files.length === 0)) {
      return [];
    }

    if (!Array.isArray(files)) {
      files = [files];
    }

    // TODO: use property ID to generate the key prefix
    return this.fileService.uploadMany(
      files,
      `${PROPERTY_MEDIA_KEY_PREFIX}/${propertyId}`,
    );
  }

  public async uploadCadastralPlan(
    file: FileUpload,
    propertyId: number,
  ): Promise<string> {
    if (!file) {
      return '';
    }

    // TODO: use property ID to generate the key prefix
    return this.fileService.uploadOne(
      file,
      `${CADASTRAL_PLAN_KEY_PREFIX}/${propertyId}`,
    );
  }
}
