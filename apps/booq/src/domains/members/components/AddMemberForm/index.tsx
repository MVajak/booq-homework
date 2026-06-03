import { Controller, useForm } from 'react-hook-form';

import { useTranslation } from '@booq/i18n';
import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@booq/ui';

import type { Project } from '@/domains/projects/types';

import { ROLE_OPTIONS } from '../../constants';
import { type AddMemberInput, useAddMember } from '../../mutations';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface AddMemberFormProps {
  projectId: Project['id'];
  /** Called after a member is added (e.g. to close a hosting dialog). */
  onSuccess?: () => void;
  /** When provided, renders a Cancel button (e.g. to dismiss a hosting dialog). */
  onCancel?: () => void;
}

export function AddMemberForm({ projectId, onSuccess, onCancel }: AddMemberFormProps) {
  const { t } = useTranslation();
  const addMember = useAddMember(projectId);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddMemberInput>({
    defaultValues: { name: '', email: '', role: 'MEMBER' },
    // Validate on submit (per the brief), not on blur — blur-validation would insert an
    // error line and shift the footer between mousedown/mouseup, eating the Cancel click.
    mode: 'onSubmit',
  });

  const onSubmit = (values: AddMemberInput) => {
    addMember.mutate(values, {
      onSuccess: () => {
        reset();
        onSuccess?.();
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="member-name">{t('addMember.fields.name')}</FieldLabel>
        <Input
          id="member-name"
          placeholder={t('addMember.fields.namePlaceholder')}
          aria-invalid={!!errors.name}
          {...register('name', { required: t('addMember.errors.nameRequired') })}
        />
        {errors.name && <FieldError>{errors.name.message}</FieldError>}
      </Field>

      <Field>
        <FieldLabel htmlFor="member-email">{t('addMember.fields.email')}</FieldLabel>
        <Input
          id="member-email"
          type="email"
          placeholder={t('addMember.fields.emailPlaceholder')}
          aria-invalid={!!errors.email}
          {...register('email', {
            required: t('addMember.errors.emailRequired'),
            pattern: { value: EMAIL_PATTERN, message: t('addMember.errors.emailInvalid') },
          })}
        />
        {errors.email && <FieldError>{errors.email.message}</FieldError>}
      </Field>

      <Field>
        <FieldLabel htmlFor="member-role">{t('addMember.fields.role')}</FieldLabel>
        <Controller
          control={control}
          name="role"
          rules={{ required: t('addMember.errors.roleRequired') }}
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="member-role" aria-invalid={!!errors.role}>
                <SelectValue placeholder={t('addMember.fields.role')} />
              </SelectTrigger>
              <SelectContent>
                {ROLE_OPTIONS.map((role) => (
                  <SelectItem key={role} value={role}>
                    {t(`addMember.roles.${role.toLowerCase()}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.role && <FieldError>{errors.role.message}</FieldError>}
      </Field>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            {t('addMember.cancel')}
          </Button>
        )}
        <Button type="submit" loading={addMember.isPending} disabled={addMember.isPending}>
          {addMember.isPending ? t('addMember.submitting') : t('addMember.submit')}
        </Button>
      </div>
    </form>
  );
}
