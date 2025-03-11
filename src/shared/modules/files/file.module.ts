import { CloudinaryService } from '@/shared/datasource/cloudinary/cloudinary.service';
import { FileService } from '@/shared/modules/files/file.service';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [],
  providers: [FileService, CloudinaryService],
  exports: [FileService],
})
export class FileModule {}
