import { FileService } from '@/shared/modules/files/file.service';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [],
  providers: [FileService],
  exports: [FileService],
})
export class FileModule {}
