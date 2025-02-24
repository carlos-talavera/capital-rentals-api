import { OfferResolver } from '@/api/offers/offer.resolver';
import { OfferService } from '@/api/offers/offer.service';
import { OfferValidator } from '@/api/offers/offer.validator';
import { TransactionModule } from '@/api/transactions/transaction.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [TransactionModule],
  providers: [OfferService, OfferResolver, OfferValidator],
  exports: [OfferService],
})
export class OfferModule {}
