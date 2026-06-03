import { isNotFound, notFound } from '@tanstack/react-router';

import { fetchJson } from '@/domains/api/client';

import type { Project, ProjectsResponse } from './types';

/**
 * Flip to `true` to exercise the error state — it points the fetch at a path
 * that doesn't exist in `public/`, so the request fails with a 404.
 */
export const SIMULATE_ERROR = false;

const PROJECTS_ENDPOINT = SIMULATE_ERROR ? '/projects-does-not-exist.json' : '/projects.json';

async function fetchProjects(): Promise<Project[]> {
  const data = await fetchJson<ProjectsResponse>(PROJECTS_ENDPOINT);
  return data.projects;
}

export function projectsQuery() {
  return {
    queryKey: ['projects'] as const,
    queryFn: fetchProjects,
  };
}

export function projectQuery(id: Project['id']) {
  return {
    queryKey: ['projects', id] as const,
    // Single project is derived from the same source (find by id after fetch),
    // per the brief. Reusing the list query keeps one source of truth.
    queryFn: async (): Promise<Project> => {
      const projects = await fetchProjects();
      const project = projects.find((p) => p.id === id);
      if (!project) {
        // Unknown id is a 404, not a fetch failure — surface it as a router
        // `notFound` so the route renders its notFoundComponent instead of the
        // generic error state.
        throw notFound();
      }
      return project;
    },
    // A genuine 404 is deterministic — don't retry it like a transient network
    // error (which would also delay the not-found UI behind retry backoff).
    retry: (failureCount: number, error: unknown) => !isNotFound(error) && failureCount < 3,
  };
}
