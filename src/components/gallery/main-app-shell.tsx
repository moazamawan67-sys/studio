'use client';

import React from 'react';
import type { User } from '@/lib/types';
import Header from '@/components/gallery/header';
import UploadForm from '@/components/gallery/upload-form';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';

export default function MainAppShell({ user, children }: { user: User, children: React.ReactNode }) {
  const auth = useAuth();
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div id="main-app" className="min-h-screen pb-12">
      <div className="container mx-auto px-4 pt-8">
        <Header user={user} onLogout={handleLogout} />
        <UploadForm user={user} />
        <main className="mt-8">{children}</main>
      </div>
      <footer className="text-center mt-12 text-white/70 text-sm">
        <p>تصویر گیلری - تصاویر اور کمنٹس کا اشتراک پلیٹ فارم</p>
      </footer>
    </div>
  );
}
