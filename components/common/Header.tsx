import { HeaderBar } from './HeaderBar';
import { getViewer } from './queries';

export async function Header() {
  const viewer = await getViewer();
  return <HeaderBar viewer={viewer} />;
}
