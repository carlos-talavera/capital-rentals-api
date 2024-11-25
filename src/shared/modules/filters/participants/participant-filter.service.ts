import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class ParticipantFilterService extends BaseFilterService<Prisma.ParticipantWhereInput> {}
