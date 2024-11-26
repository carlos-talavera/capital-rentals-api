import { Module } from '@nestjs/common';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

@Module({
  imports: [],
  providers: [PropertyService, PropertyResolver],
})
export class PropertyModule {}
