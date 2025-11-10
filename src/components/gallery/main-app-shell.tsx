'use client';

import React, { Suspense } from 'react';
import type { User } from '@/lib/types';
import Header from '@/components/gallery/header';
import UploadForm from '@/components/gallery/upload-form';
import PhotoGrid from '@/components/gallery/photo-grid';
import { Images } from 'lucide-react';
import LoadingSpinner from '../ui/loading-spinner';

function GridFallback() {
  return (
    <div className="text-center py-12">
      <LoadingSpinner className="mx-auto mb-4" />
      <p className="text-white text-lg">تصاویر لوڈ ہو رہی ہیں...</p>
    </div>
  );
}

// This component acts as a wrapper for the main application view.
// Since it's a client component, it can contain other client components that use hooks.
// It will be rendered by the root page when a user is logged in.

export default function MainAppShell({ user }: { user: User }) {
  // In a more complex app, we might fetch dynamic data here based on the user
  // but for now, we will fetch data in PhotoGrid which is a server component.
  return (
    <div id="main-app" className="min-h-screen pb-12">
      <div className="container mx-auto px-4 pt-8">
        <Header user={user} />
        <UploadForm user={user} />

        <section className="fade-in">
          <div className="glass-effect rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6 text-center border-b border-white/30 pb-4 flex justify-center items-center">
              <Images className="ml-3" />
              سب کی شیئر کردہ تصاویر
            </h2>
            <Suspense fallback={<GridFallback />}>
              {/* @ts-ignore: Async Server Component */}
              <PhotoGrid user={user} />
            </Suspense>
          </div>
        </section>
      </div>
      <footer className="text-center mt-12 text-white/70 text-sm">
        <p>تصویر گیلری - تصاویر اور کمنٹس کا اشتراک پلیٹ فارم</p>
      </footer>
    </div>
  );
}
