import {
  CADASTRAL_PLAN_KEY_PREFIX,
  PROPERTY_MEDIA_KEY_PREFIX,
} from '@/shared/constants';
import { FileService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { FileUpload } from 'graphql-upload-ts';
import { isEmpty } from 'lodash';

@Injectable()
export class PropertyMediaService {
  constructor(private readonly fileService: FileService) {}

  public async upload(
    files: FileUpload | FileUpload[],
    propertyId: number,
    asDocument?: boolean, // TODO: remove when real storage is implemented, for now it's only for testing
  ): Promise<string[]> {
    if (isEmpty(files)) {
      return [];
    }

    if (!Array.isArray(files)) {
      files = [files];
    }

    return this.fileService.uploadMany(
      files,
      `${PROPERTY_MEDIA_KEY_PREFIX}/${propertyId}`,
      asDocument,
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
