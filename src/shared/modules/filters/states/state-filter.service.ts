import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class StateFilterService extends BaseFilterService<Prisma.StateWhereInput> {}
