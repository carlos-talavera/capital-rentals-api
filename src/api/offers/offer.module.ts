import { Module } from '@nestjs/common';
import { TransactionModule } from '../transactions/transaction.module';
import { OfferResolver } from './offer.resolver';
import { OfferService } from './offer.service';

@Module({
  imports: [TransactionModule],
  providers: [OfferService, OfferResolver],
  exports: [OfferService],
})
export class OfferModule {}
