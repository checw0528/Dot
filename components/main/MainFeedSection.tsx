import { getCurrentUser } from '@/lib/auth';

import { MainFeed } from './MainFeed';
import { getCategories, getNearestDeadline } from './queries';

type MainFeedSectionProps = {
  isLoginModalOpen?: boolean;
};

// 메인 화면에 필요한 데이터를 불러온다. /feed와 카테고리 팝업 뒤 배경이 같이 쓴다.
export async function MainFeedSection({ isLoginModalOpen }: MainFeedSectionProps) {
  const [categories, user] = await Promise.all([getCategories(), getCurrentUser()]);
  const deadline = user ? await getNearestDeadline(user.id) : null;

  return (
    <MainFeed
      categories={categories}
      deadline={deadline}
      isLoggedIn={user !== null}
      isLoginModalOpen={isLoginModalOpen}
    />
  );
}
