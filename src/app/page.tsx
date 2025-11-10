'use client';

import { useAuth } from '@/context/auth-context';
import LoginScreen from '@/components/auth/login-screen';
import MainAppShell from '@/components/gallery/main-app-shell';
import LoadingSpinner from '@/components/ui/loading-spinner';
import PhotoGrid from '@/components/gallery/photo-grid';
import { Suspense } from 'react';
import { Images } from 'lucide-react';
import { getPhotosWithComments } from '@/lib/data';
import type { PhotoWithComments, User } from '@/lib/types';


function GridFallback() {
  return (
    <div className="text-center py-12">
      <LoadingSpinner className="mx-auto mb-4" />
      <p className="text-white text-lg">تصاویر لوڈ ہو رہی ہیں...</p>
    </div>
  );
}

// This is a new Server Component to fetch data
async function Photos() {
  const photos = await getPhotosWithComments();
  return <PhotoGrid photos={photos} />;
}


export default function Home() {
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
      <section className="fade-in">
        <div className="glass-effect rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-6 text-center border-b border-white/30 pb-4 flex justify-center items-center">
            <Images className="ml-3" />
            سب کی شیئر کردہ تصاویر
          </h2>
          <Suspense fallback={<GridFallback />}>
            {/* @ts-ignore: Async Server Component */}
            <Photos />
          </Suspense>
        </div>
      </section>
    </MainAppShell>
  );
}