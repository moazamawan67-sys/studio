'use client';

import React from 'react';
import type { User } from '@/lib/types';
import Header from '@/components/gallery/header';
import UploadForm from '@/components/gallery/upload-form';

// This component acts as a wrapper for the main application view.
// Since it's a client component, it can contain other client components that use hooks.
// It will be rendered by the root page when a user is logged in.

export default function MainAppShell({ user, children }: { user: User, children: React.ReactNode }) {
  // In a more complex app, we might fetch dynamic data here based on the user
  // but for now, we will fetch data in PhotoGrid which is a server component.
  return (
    <div id="main-app" className="min-h-screen pb-12">
      <div className="container mx-auto px-4 pt-8">
        <Header user={user} />
        <UploadForm user={user} />
        {children}
      </div>
      <footer className="text-center mt-12 text-white/70 text-sm">
        <p>تصویر گیلری - تصاویر اور کمنٹس کا اشتراک پلیٹ فارم</p>
      </footer>
    </div>
  );
}
