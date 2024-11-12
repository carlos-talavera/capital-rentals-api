import { Injectable } from '@nestjs/common';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { PrismaService } from 'src/shared/modules';
import { formatCitiesForConnection } from 'src/shared/utils';
import { LeadCreateInput } from './dto';

@Injectable()
export class LeadService {
  constructor(private prismaService: PrismaService) {}

  async create(
    data: LeadCreateInput,
    { select }: EntitySelect,
  ): Promise<Entity> {
    const { interests, ...leadData } = data;
    const { interestDetails, cities, moveInDate, ...interestData } = interests;

    const response = await this.prismaService.entity.create({
      data: {
        ...leadData,
        interests: {
          create: {
            ...interestData,
            moveInDate: new Date(moveInDate),
            interestDetails: {
              create: {
                ...interestDetails,
              },
            },
            cities: {
              create: formatCitiesForConnection(cities),
            },
          },
        },
      },
      select,
    });

    return response;
  }
}
