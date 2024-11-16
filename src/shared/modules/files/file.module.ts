import { Global, Module } from '@nestjs/common';

import { FileService } from './file.service';

@Global()
@Module({
  imports: [],
  providers: [FileService],
  exports: [FileService],
})
export class FileModule {}
