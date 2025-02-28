import { AppointmentResolver } from '@/api/appointments/appointment.resolver';
import { AppointmentService } from '@/api/appointments/appointment.service';
import { AppointmentValidator } from '@/api/appointments/appointment.validator';
import { TransactionModule } from '@/api/transactions/transaction.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [TransactionModule],
  providers: [AppointmentService, AppointmentResolver, AppointmentValidator],
})
export class AppointmentModule {}
