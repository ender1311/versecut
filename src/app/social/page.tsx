import { demoAwareAuth } from '@/lib/demo';
import App from '../../App';

export default async function SocialPage() {
  const { user } = await demoAwareAuth();
  return <App userEmail={user?.email ?? null} space="social" />;
}
