import { AuthUser } from 'src/shared/auth/models';
import { PrismaTransactionClient } from 'src/shared/types';

export interface SharedContext {
  prisma: PrismaTransactionClient;
  user: AuthUser;
}
