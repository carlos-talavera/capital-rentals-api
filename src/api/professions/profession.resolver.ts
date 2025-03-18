import { ProfessionsArgs } from '@/api/professions/dto';
import { Profession, ProfessionSelect } from '@/api/professions/models';
import { ProfessionService } from '@/api/professions/profession.service';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Profession)
export class ProfessionResolver {
  constructor(private readonly professionService: ProfessionService) {}

  @Query(() => [Profession])
  public async professions(
    @GraphQLWhere() @Args() args: ProfessionsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<ProfessionSelect>,
  ): Promise<Profession[]> {
    return this.professionService.findAll(args, fields);
  }
}
