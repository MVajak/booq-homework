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
 * Mock "remove member" call. Swapping in a real API is a one-line change:
 *   apiFetch(`/projects/${projectId}/members/${userId}`, { method: 'DELETE' })
 */
async function removeMember(_userId: Member['user_id']): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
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

/**
 * Removes a member with an optimistic filter from the cached project. On failure
 * it rolls back. Like the add, there is intentionally no invalidate (the static
 * JSON has no persistence, so a refetch would resurrect the removed member).
 */
export function useRemoveMember(projectId: Project['id']) {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: removeMember,
    onMutate: async (userId: Member['user_id']) => {
      const key = projectQuery(projectId).queryKey;
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Project>(key);

      queryClient.setQueryData<Project>(key, (project) =>
        project ? { ...project, members: project.members.filter((m) => m.user_id !== userId) } : project
      );

      // The row is gone instantly (optimistic), so confirm immediately rather than after
      // the mock latency. If the call later fails, onError flips this same toast to an error.
      const toastId = toast.success(t('removeMember.success'));
      return { previous, key, toastId };
    },
    onError: (_error, _userId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(context.key, context.previous);
      }
      toast.error(t('removeMember.error'), context ? { id: context.toastId } : undefined);
    },
  });
}
