import { demoAwareAuth } from '@/lib/demo';
import App from '../App';

export default async function Page() {
  const { user } = await demoAwareAuth();
  return <App userEmail={user?.email ?? null} />;
}
