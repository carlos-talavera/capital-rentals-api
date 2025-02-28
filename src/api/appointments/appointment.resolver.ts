import { AppointmentService } from '@/api/appointments/appointment.service';
import {
  AppointmentArgs,
  AppointmentCreateInput,
  AppointmentsArgs,
} from '@/api/appointments/dto';
import { Appointment, AppointmentSelect } from '@/api/appointments/model';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Appointment)
export class AppointmentResolver {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Query(() => Appointment)
  public async appointment(
    @Args() args: AppointmentArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AppointmentSelect>,
  ): Promise<Appointment> {
    const response = await this.appointmentService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Appointment])
  public async appointments(
    @GraphQLWhere() @Args() args: AppointmentsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AppointmentSelect>,
  ): Promise<Appointment[]> {
    return this.appointmentService.findAll(args, fields, user);
  }

  @Mutation(() => Appointment)
  public async createAppointment(
    @Args('data') data: AppointmentCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AppointmentSelect>,
  ): Promise<Appointment> {
    return this.appointmentService.create(data, fields, user);
  }
}
