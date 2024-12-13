import { ProfessionsArgs } from '@/api/professions/dto';
import { Profession, ProfessionSelect } from '@/api/professions/models';
import { ProfessionService } from '@/api/professions/profession.service';
import { AuthUser } from '@/shared/auth/models';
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
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<ProfessionSelect>,
  ): Promise<Profession[]> {
    return this.professionService.findAll(args, fields, user);
  }
}
