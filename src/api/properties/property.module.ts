import { Module } from '@nestjs/common';
import { PropertyFilterModule } from 'src/shared/modules';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

@Module({
  imports: [PropertyFilterModule],
  providers: [PropertyService, PropertyResolver],
})
export class PropertyModule {}
