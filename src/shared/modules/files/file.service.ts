/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

const FAKE_IMAGE_URLS = [
  'https://ap.rdcpix.com/abceffa3ceac0112a7fca6d45cdff96dl-m1501939433rd-w480_h360.jpg',
  'https://photos.zillowstatic.com/fp/13ae9dd56a5b424d1d5acbc99ebc0fda-cc_ft_960.jpg',
  'https://s1.rea.global/img/400x300-fit/realtor/mx/c62f613965da4dc7363641dab3dda8a9.jpg',
  'https://ar.rdcpix.com/2e155c5dd18d24d8e66591742152a1bac-f1613758814rd-w480_h360.jpg',
];

@Injectable()
export class FileService {
  public async uploadOne(
    file: GraphQLUpload,
    keyPrefix: string,
  ): Promise<string> {
    return new Promise((resolve) => resolve(FAKE_IMAGE_URLS[0]));
  }

  public async uploadMany(
    files: GraphQLUpload[],
    keyPrefix: string,
  ): Promise<string[]> {
    return new Promise((resolve) =>
      resolve(files.map((file, index) => FAKE_IMAGE_URLS[index])),
    );
  }
}
