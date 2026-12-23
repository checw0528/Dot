import { ConfirmActionButton } from './ConfirmActionButton';
import { releaseUser } from './user-actions';

import type { AdminUser } from './types';

type ReleaseButtonProps = {
  user: AdminUser;
  className: string;
};

export function ReleaseButton({ user, className }: ReleaseButtonProps) {
  return (
    <ConfirmActionButton
      text={{
        title: '정지를 해제할까요?',
        body: `${user.name} 님이 바로 다시 로그인하고 서비스를 이용할 수 있어요.`,
        confirmLabel: '정지 해제',
      }}
      doneMessage={`${user.name} 님의 정지를 해제했어요.`}
      action={releaseUser.bind(null, user.id)}
      className={className}
    >
      정지 해제
    </ConfirmActionButton>
  );
}
