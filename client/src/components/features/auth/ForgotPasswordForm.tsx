import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type z from 'zod';

import { INPUT_PLACEHOLDER } from '@/lib/constants/messages';
import { ForgotPasswordSchema } from '@/lib/schemas/auth.schema';

import Button from '@/components/ui/buttons/Button';
import Input from '@/components/ui/inputs/Input';

type FormInput = z.infer<typeof ForgotPasswordSchema>;

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(ForgotPasswordSchema) });

  function onSubmit(data: FormInput) {
    return data;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col gap-6"
    >
      <Input
        {...register('email')}
        label="Email"
        placeholder={INPUT_PLACEHOLDER.email}
        error={errors.email?.message}
        icon="email"
        autoComplete="email"
      />
      <Button type="submit" variant="primary" size="form">
        Send reset link
      </Button>
    </form>
  );
}
