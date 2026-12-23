import { ProfileCard } from './ProfileCard';
import { getMyProfile } from './queries';

export async function MyProfileCard() {
  const profile = await getMyProfile();
  return <ProfileCard profile={profile} />;
}
