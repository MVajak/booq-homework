import { ALL_INDUSTRIES } from './constants';
import type { Project } from './types';

/** Derive the industry filter options from the data (sorted, unique) + "All". */
export function deriveIndustries(projects: Project[]): Project['industry'][] {
  const unique = Array.from(new Set(projects.map((p) => p.industry))).sort((a, b) => a.localeCompare(b));
  return [ALL_INDUSTRIES, ...unique];
}

/** Member count is derived from the members array length. */
export function memberCount(project: Project): number {
  return project.members.length;
}
