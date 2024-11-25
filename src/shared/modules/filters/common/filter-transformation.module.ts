import { Global, Module } from '@nestjs/common';

import { FilterTransformationService } from './filter-transformation.service';

@Global()
@Module({
  providers: [FilterTransformationService],
  exports: [FilterTransformationService],
})
export class FilterTransformationModule {}
