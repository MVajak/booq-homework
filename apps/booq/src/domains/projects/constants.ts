import type { ProjectStatus } from './types';

/** Sentinel value for the "no industry filter" option. */
export const ALL_INDUSTRIES = 'all';

type BadgeVariant = 'success' | 'secondary';

export const projectStatusBadgeVariant: Record<ProjectStatus, BadgeVariant> = {
  active: 'success',
  archived: 'secondary',
};
