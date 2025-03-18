import type { AuthUser } from '@/shared/auth/models';
import type { SessionContainer } from 'supertokens-node/recipe/session';

export interface SessionWithMetadata extends SessionContainer {
  metadata: AuthUser;
}
