import { Args, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';
import { ProfessionService } from './profession.service';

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
