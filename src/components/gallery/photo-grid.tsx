'use client';

import type { PhotoWithComments } from '@/lib/types';
import { Images } from 'lucide-react';
import PhotoCard from './photo-card';
import { useAuth } from '@/context/auth-context';

export default function PhotoGrid({ photos }: { photos: PhotoWithComments[] }) {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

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
