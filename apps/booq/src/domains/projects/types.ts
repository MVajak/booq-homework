import type { Entity } from '@/domains/entities/types';
import type { Member } from '@/domains/members/types';

export interface ProjectDetails {
  fte_bucket: string; // e.g. "100-500", "1000+"
  revenue_bucket: string; // e.g. "€100M-€500M", "€500M+"
}

export type ProjectStatus = 'active' | 'archived';

export interface Project {
  id: string; // e.g. "p_001"
  project_name: string;
  client_name: string;
  target_name: string;
  industry: string; // Logistics | Manufacturing | Software | Food & Beverage | Healthcare
  status: ProjectStatus;
  details: ProjectDetails;
  members: Member[];
  entities: Entity[];
}

export interface ProjectsResponse {
  projects: Project[];
}
