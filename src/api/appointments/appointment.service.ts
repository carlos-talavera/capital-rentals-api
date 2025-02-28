import { AppointmentQuery } from '@/api/appointments/appointment.query';
import { AppointmentValidator } from '@/api/appointments/appointment.validator';
import {
  AppointmentArgs,
  AppointmentCreateInput,
  AppointmentsArgs,
} from '@/api/appointments/dto';
import { Appointment, AppointmentSelect } from '@/api/appointments/model';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppointmentService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly appointmentValidator: AppointmentValidator,
  ) {}

  public async findOne(
    { where }: AppointmentArgs,
    { select }: AppointmentSelect,
    user: AuthUser,
  ): Promise<Appointment> {
    const query = new AppointmentQuery(select, where, user);

    return this.prismaService.appointment.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: AppointmentsArgs,
    { select }: AppointmentSelect,
    user: AuthUser,
  ): Promise<Appointment[]> {
    const query = new AppointmentQuery(select, where, user, args);

    return this.prismaService.appointment.findMany(query.build());
  }

  public async create(
    data: AppointmentCreateInput,
    { select }: AppointmentSelect,
    user: AuthUser,
  ): Promise<Appointment> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.appointmentValidator.ensureIsCreatable(
        data,
        prisma,
        { uuid: data.transaction.connect.uuid },
        user,
      );

      const response = await prisma.appointment.create({
        data: {
          transaction: { connect: data.transaction.connect },
          scheduledAt: new Date(data.scheduledAt),
          entity: { connect: { uuid: user.entity.uuid } },
        },
        select,
      });
      return response;
    });
  }
}
