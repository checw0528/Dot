import { MOCK_RESET_EMAIL } from '@/components/auth/mock-data';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';

export default function ResetPasswordPage() {
  return <ResetPasswordForm email={MOCK_RESET_EMAIL} />;
}
