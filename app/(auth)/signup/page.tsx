import { SignupForm } from '@/components/auth/SignupForm';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '회원가입',
  description: '나만의 포트폴리오와 성장 기록을 시작해 보세요.',
};

export default function SignupPage() {
  return <SignupForm />;
}
