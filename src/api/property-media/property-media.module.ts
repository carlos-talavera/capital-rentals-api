import { Module } from '@nestjs/common';
import { PropertyMediaService } from './property-media.service';

@Module({
  imports: [],
  providers: [PropertyMediaService],
  exports: [PropertyMediaService],
})
export class PropertyMediaModule {}
