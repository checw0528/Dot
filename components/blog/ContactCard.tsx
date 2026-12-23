'use client';

import { Copy } from 'lucide-react';

import { Toast, useToast } from '@/components/common/Toast';

const DEFAULT_MESSAGE = '협업 제안이나, 포트폴리오 관련 문의가 있으시다면 편하게 연락해 주세요.';

export function ContactCard({ email, message }: { email: string; message: string }) {
  const { message: toast, showToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast('이메일 주소를 복사했어요.');
    } catch {
      showToast('복사하지 못했어요. 주소를 직접 선택해 복사해 주세요.');
    }
  };

  return (
    <div className="dtb-contact" id="contact">
      <div>
        <h2>Contact</h2>
        <p>{message || DEFAULT_MESSAGE}</p>
      </div>
      <span>{email}</span>
      <button type="button" className="dtb-line" onClick={handleCopy}>
        <Copy /> 이메일 복사하기
      </button>
      <Toast message={toast} />
    </div>
  );
}
