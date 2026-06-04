import { useMemo, useState } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute, useNavigate, useRouter } from '@tanstack/react-router';

import { useTranslation } from '@booq/i18n';

import { ProjectsTable } from '@/domains/projects/components/ProjectsTable';
import { ProjectsToolbar } from '@/domains/projects/components/ProjectsToolbar';
import { ALL_INDUSTRIES } from '@/domains/projects/constants';
import { projectsQuery } from '@/domains/projects/queries';
import type { Project } from '@/domains/projects/types';
import { deriveIndustries } from '@/domains/projects/utils';
import { ErrorLayout } from '@/layouts/ErrorLayout';
import { LoadingLayout } from '@/layouts/LoadingLayout';
import { PageLayout } from '@/layouts/PageLayout';

export const Route = createFileRoute('/projects/')({
  // Prefetch into the query cache (also runs on intent-preload).
  loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery()),
  pendingComponent: () => <LoadingLayout />,
  errorComponent: () => <ProjectsListError />,
  component: ProjectsListPage,
});

function ProjectsListError() {
  const router = useRouter();
  // Retry re-runs the loader, which refetches the failed query.
  return <ErrorLayout onRetry={() => void router.invalidate()} />;
}

function ProjectsListPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: projects } = useSuspenseQuery(projectsQuery());

  // Filters are local to the list (per the brief), not URL state.
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState<Project['industry']>(ALL_INDUSTRIES);

  const industries = useMemo(() => deriveIndustries(projects), [projects]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return projects.filter((p) => {
      const matchesSearch =
        !term || p.project_name.toLowerCase().includes(term) || p.client_name.toLowerCase().includes(term);
      const matchesIndustry = industry === ALL_INDUSTRIES || p.industry === industry;
      return matchesSearch && matchesIndustry;
    });
  }, [projects, search, industry]);

  const handleRowClick = (project: Project): void => {
    void navigate({ to: '/projects/$projectId', params: { projectId: project.id } });
  };

  return (
    <PageLayout title={t('projects.title')}>
      <div className="mb-4">
        <ProjectsToolbar
          search={search}
          onSearchChange={setSearch}
          industry={industry}
          onIndustryChange={setIndustry}
          industries={industries}
          resultCount={filtered.length}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <ProjectsTable data={filtered} emptyMessage={t('projects.empty.title')} onRowClick={handleRowClick} />
      </div>
    </PageLayout>
  );
}
