import { useState } from 'react';
import { PlusIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { Button, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@booq/ui';

import type { Project } from '@/domains/projects/types';

import { AddMemberForm } from '../AddMemberForm';

interface AddMemberDialogProps {
  projectId: Project['id'];
}

export function AddMemberDialog({ projectId }: AddMemberDialogProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" iconLeft={<PlusIcon />}>
          {t('addMember.title')}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('addMember.title')}</DialogTitle>
        </DialogHeader>
        <AddMemberForm projectId={projectId} onSuccess={() => setOpen(false)} onCancel={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
