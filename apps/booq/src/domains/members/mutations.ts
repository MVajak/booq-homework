import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { useTranslation } from '@booq/i18n';

import { projectQuery } from '@/domains/projects/queries';
import type { Project } from '@/domains/projects/types';

import type { Member, Role } from './types';

const MOCK_DELAY_MS = 800;

export interface AddMemberInput {
  name: string;
  email: string;
  role: Role;
}

/**
 * Mock "create member" call. There is no backend — we simulate latency and
 * return the new member. Swapping in a real API is a one-line change:
 *   apiFetch(`/projects/${projectId}/members`, { method: 'POST', body: input })
 * (`email` is collected for the future API but isn't part of the Member shape.)
 */
async function addMember(input: AddMemberInput): Promise<Member> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
  return { user_id: crypto.randomUUID(), name: input.name.trim(), role: input.role };
}

/**
 * Adds a member with an optimistic append to the cached project. On failure it
 * rolls back; there is intentionally no invalidate (a refetch of the static JSON
 * would drop the optimistic member, since the mock has no persistence).
 */
export function useAddMember(projectId: Project['id']) {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: addMember,
    onMutate: async (input: AddMemberInput) => {
      const key = projectQuery(projectId).queryKey;
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Project>(key);

      const optimisticMember: Member = {
        user_id: `temp-${crypto.randomUUID()}`,
        name: input.name.trim(),
        role: input.role,
      };
      queryClient.setQueryData<Project>(key, (project) =>
        project ? { ...project, members: [...project.members, optimisticMember] } : project
      );

      return { previous, key };
    },
    onError: (_error, _input, context) => {
      if (context?.previous) {
        queryClient.setQueryData(context.key, context.previous);
      }
      toast.error(t('addMember.error'));
    },
    onSuccess: () => {
      toast.success(t('addMember.success'));
    },
  });
}
