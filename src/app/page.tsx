import GalleryClientWrapper from '@/components/gallery/gallery-client-wrapper';
import Photos from '@/components/gallery/photos';

export default function Home() {
  return (
    <GalleryClientWrapper>
      <Photos />
    </GalleryClientWrapper>
  );
}
