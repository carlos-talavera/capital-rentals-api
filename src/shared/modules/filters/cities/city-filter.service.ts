import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class CityFilterService extends BaseFilterService<Prisma.CityWhereInput> {}
