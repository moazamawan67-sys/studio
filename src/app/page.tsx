import GalleryClientWrapper from '@/components/gallery/gallery-client-wrapper';
import Photos from '@/components/gallery/photos';
import { Suspense } from 'react';
import Loading from './loading';

export default function Home() {
  return (
    <GalleryClientWrapper>
      <Suspense fallback={<Loading />}>
        {/* @ts-ignore: Async Server Component */}
        <Photos />
      </Suspense>
    </GalleryClientWrapper>
  );
}
