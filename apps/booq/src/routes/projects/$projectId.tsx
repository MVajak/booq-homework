import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute, Link, useRouter } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { Badge, Button, Section } from '@booq/ui';

import { EntitiesTable } from '@/domains/entities/components/EntitiesTable';
import { AddMemberDialog } from '@/domains/members/components/AddMemberDialog';
import { MembersTable } from '@/domains/members/components/MembersTable';
import { ProjectMeta } from '@/domains/projects/components/ProjectMeta';
import { projectQuery } from '@/domains/projects/queries';
import { ErrorLayout } from '@/layouts/ErrorLayout';
import { LoadingLayout } from '@/layouts/LoadingLayout';
import { PageLayout } from '@/layouts/PageLayout';

export const Route = createFileRoute('/projects/$projectId')({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(projectQuery(params.projectId)),
  pendingComponent: () => <LoadingLayout />,
  errorComponent: () => <ProjectDetailError />,
  notFoundComponent: () => <ProjectNotFound />,
  component: ProjectDetailPage,
});

function ProjectDetailError() {
  const router = useRouter();
  return <ErrorLayout onRetry={() => void router.invalidate()} />;
}

function BackButton({ label }: { label: string }) {
  return (
    <Button asChild variant="outline" size="sm" iconLeft={<ArrowLeftIcon />}>
      <Link to="/projects">{label}</Link>
    </Button>
  );
}

function ProjectNotFound() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <div className="space-y-1">
        <p className="text-foreground text-title-small-bold">{t('projectDetail.notFound.title')}</p>
        <p className="max-w-sm text-body-small text-muted-foreground">{t('projectDetail.notFound.description')}</p>
      </div>
      <BackButton label={t('projectDetail.back')} />
    </div>
  );
}

function ProjectDetailPage() {
  const { t } = useTranslation();
  const { projectId } = Route.useParams();
  const { data: project } = useSuspenseQuery(projectQuery(projectId));

  // Archived projects are read-only — no member writes.
  const isArchived = project.status === 'archived';

  const title = (
    <span className="flex items-center gap-3">
      {project.project_name}
      {isArchived && <Badge variant="secondary">{t('projects.status.archived')}</Badge>}
    </span>
  );

  return (
    <PageLayout title={title} actions={<BackButton label={t('projectDetail.back')} />}>
      <div className="flex flex-col gap-8">
        <ProjectMeta project={project} />

        <Section
          title={t('projectDetail.members.title')}
          action={
            isArchived ? (
              <span className="text-body-small text-muted-foreground">{t('projectDetail.members.readOnly')}</span>
            ) : (
              <AddMemberDialog projectId={project.id} />
            )
          }
        >
          <div className="overflow-hidden rounded-xl border border-border">
            <MembersTable data={project.members} />
          </div>
        </Section>

        <Section title={t('projectDetail.entities.title')}>
          <div className="overflow-hidden rounded-xl border border-border">
            <EntitiesTable data={project.entities} />
          </div>
        </Section>
      </div>
    </PageLayout>
  );
}
