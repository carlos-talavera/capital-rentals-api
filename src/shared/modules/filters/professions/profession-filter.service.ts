import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class ProfessionFilterService extends BaseFilterService<Prisma.ProfessionWhereInput> {}
