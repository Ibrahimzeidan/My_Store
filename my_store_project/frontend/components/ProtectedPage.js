import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { getAccessToken } from '../services/api';
import MessageBox from './MessageBox';
import Loader from './Loader';

export default function ProtectedPage({ children }) {
  const router = useRouter();
  const hasToken = typeof window !== 'undefined' && Boolean(getAccessToken());

  useEffect(() => {
    if (!hasToken) {
      router.replace(`/login?next=${encodeURIComponent(router.asPath)}`);
    }
  }, [hasToken, router]);

  if (!hasToken) {
    return (
      <div className="space-y-4">
        <Loader label="Checking your session..." />
        <MessageBox>Please log in to continue.</MessageBox>
      </div>
    );
  }

  return children;
}
