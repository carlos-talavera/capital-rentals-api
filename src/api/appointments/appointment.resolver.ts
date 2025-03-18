import { AppointmentService } from '@/api/appointments/appointment.service';
import {
  AppointmentArgs,
  AppointmentCreateInput,
  AppointmentsArgs,
} from '@/api/appointments/dto';
import { Appointment, AppointmentSelect } from '@/api/appointments/model';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Appointment)
export class AppointmentResolver {
  constructor(private readonly appointmentService: AppointmentService) {}

  @UseGuards(AuthGuard)
  @Query(() => Appointment)
  public async appointment(
    @Args() args: AppointmentArgs,
    @GraphQLFields() { fields }: IGraphQLFields<AppointmentSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Appointment> {
    const response = await this.appointmentService.findOne(
      args,
      fields,
      session.metadata,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @UseGuards(AuthGuard)
  @Query(() => [Appointment])
  public async appointments(
    @GraphQLWhere() @Args() args: AppointmentsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<AppointmentSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Appointment[]> {
    return this.appointmentService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Appointment)
  public async createAppointment(
    @Args('data') data: AppointmentCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<AppointmentSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Appointment> {
    return this.appointmentService.create(data, fields, session.metadata);
  }
}
