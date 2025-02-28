import { PropertyResolver } from '@/api/properties/property.resolver';
import { PropertyService } from '@/api/properties/property.service';
import { PropertyValidator } from '@/api/properties/property.validator';
import { PropertyAccessModule } from '@/api/property-accesses/property-access.module';
import { PropertyMediaModule } from '@/api/property-media/property-media.module';
import { PropertyOwnerModule } from '@/api/property-owners/property-owner.module';
import { TransactionModule } from '@/api/transactions/transaction.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    PropertyOwnerModule,
    PropertyMediaModule,
    PropertyAccessModule,
    TransactionModule,
  ],
  providers: [PropertyService, PropertyResolver, PropertyValidator],
})
export class PropertyModule {}
