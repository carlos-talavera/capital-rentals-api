import { AppointmentQuery } from '@/api/appointments/appointment.query';
import { AppointmentCreateInput } from '@/api/appointments/dto';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { TransactionValidator } from '@/api/transactions/transaction.validator';
import { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import { PrismaTransactionClient } from '@/shared/types';
import { Injectable } from '@nestjs/common';
import { GraphQLError } from 'graphql';

@Injectable()
export class AppointmentValidator {
  constructor(private readonly transactionValidator: TransactionValidator) {}

  public async ensureIsCreatable(
    data: AppointmentCreateInput,
    prisma: PrismaTransactionClient,
    transaction: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await this.transactionValidator.authorizeAccess(prisma, transaction, user);

    const query = new AppointmentQuery(
      ['uuid'],
      { scheduledAt: data.scheduledAt },
      user,
    );

    const appointment = await prisma.appointment.findFirst(query.build());

    if (appointment) {
      throw new GraphQLError(Errors.APPOINTMENT_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.APPOINTMENT_ALREADY_EXISTS.code,
        },
      });
    }
  }
}
