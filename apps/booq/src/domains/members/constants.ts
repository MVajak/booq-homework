import type { Role } from './types';

type BadgeVariant = 'primary' | 'secondary';

export const roleBadgeVariant: Record<Role, BadgeVariant> = {
  OWNER: 'primary',
  MEMBER: 'secondary',
};

export const ROLE_OPTIONS: Role[] = ['OWNER', 'MEMBER'];
