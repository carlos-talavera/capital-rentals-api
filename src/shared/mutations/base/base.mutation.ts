import type { AuthUser } from '@/shared/auth/models';
import type { PrismaTransactionClient } from '@/shared/types';
import { deepMerge } from '@/shared/utils';

interface MutationData<TPrismaInput, TSelect> {
  data: TPrismaInput;
  select: TSelect;
}

export abstract class BaseMutation<
  TPrismaInput,
  TSelect extends { uuid?: boolean },
> {
  protected prisma: PrismaTransactionClient;
  protected data: Partial<TPrismaInput> = {};
  protected select: TSelect;
  protected user: AuthUser;

  constructor(
    prisma: PrismaTransactionClient,
    data: Partial<TPrismaInput>,
    select?: TSelect,
    user?: AuthUser,
  ) {
    this.prisma = prisma;
    this.data = data;
    this.select = select || ({ uuid: true } as TSelect);
    this.user = user || ({} as AuthUser);
  }

  public merge(newData: Partial<TPrismaInput>): this {
    this.data = deepMerge(this.data, newData);

    return this;
  }

  public build(): MutationData<TPrismaInput, TSelect> {
    return {
      data: this.data as TPrismaInput,
      select: this.select,
    };
  }
}
