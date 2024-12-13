import { OfferResolver } from '@/api/offers/offer.resolver';
import { OfferService } from '@/api/offers/offer.service';
import { TransactionModule } from '@/api/transactions/transaction.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [TransactionModule],
  providers: [OfferService, OfferResolver],
  exports: [OfferService],
})
export class OfferModule {}
