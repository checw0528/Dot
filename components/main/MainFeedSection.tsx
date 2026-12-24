import { getCurrentUser } from '@/lib/auth';

import { MainFeed } from './MainFeed';
import { getCategories, getNearestDeadline } from './queries';

// 메인 화면에 필요한 데이터를 불러온다.
export async function MainFeedSection() {
  const [categories, user] = await Promise.all([getCategories(), getCurrentUser()]);
  const deadline = user ? await getNearestDeadline(user.id) : null;

  return <MainFeed categories={categories} deadline={deadline} isLoggedIn={user !== null} />;
}
