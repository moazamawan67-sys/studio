'use client';

import { useAuth } from '@/context/auth-context';
import LoginScreen from '@/components/auth/login-screen';
import MainAppShell from '@/components/gallery/main-app-shell';
import LoadingSpinner from '@/components/ui/loading-spinner';

export default function GalleryClientWrapper({ children }: { children: React.ReactNode }) {
  const { user, isAuthReady } = useAuth();

  if (!isAuthReady) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-card p-8 rounded-2xl shadow-2xl flex flex-col items-center">
          <LoadingSpinner />
          <p className="text-foreground font-bold text-lg mt-4">براہ کرم انتظار کریں...</p>
          <p className="text-muted-foreground mt-2">سسٹم تیار ہو رہا ہے</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <MainAppShell user={user}>
      {children}
    </MainAppShell>
  );
}
