import { PropertyMediaService } from '@/api/property-media/property-media.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [PropertyMediaService],
  exports: [PropertyMediaService],
})
export class PropertyMediaModule {}
