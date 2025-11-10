import { getPhotosWithComments } from '@/lib/data';
import type { User } from '@/lib/types';
import { Images } from 'lucide-react';
import PhotoCard from './photo-card';
import LoadingSpinner from '../ui/loading-spinner';
import React, { Suspense } from 'react';

async function Photos() {
  const photos = await getPhotosWithComments();

  if (photos.length === 0) {
    return (
      <div className="text-center py-12 bg-card/80 rounded-2xl shadow-lg fade-in">
        <Images className="mx-auto text-6xl text-muted-foreground mb-4" />
        <p className="text-muted-foreground text-xl mb-2">ابھی تک کوئی تصویر اپ لوڈ نہیں ہوئی ہے۔</p>
        <p className="text-muted-foreground/70">پہلی تصویر اپ لوڈ کرنے کے لیے اوپر والا فارم استعمال کریں۔</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}

export default function PhotoGrid({ user }: { user: User }) {
  return (
    <Suspense fallback={<GridFallback />}>
      {/* @ts-ignore: Async Server Component */}
      <Photos />
    </Suspense>
  );
}

function GridFallback() {
  return (
    <div className="text-center py-12">
      <LoadingSpinner className="mx-auto mb-4" />
      <p className="text-white text-lg">تصاویر لوڈ ہو رہی ہیں...</p>
    </div>
  );
}
