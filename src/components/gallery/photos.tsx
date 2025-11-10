import PhotoGrid from '@/components/gallery/photo-grid';
import { getPhotosWithComments } from '@/lib/data';
import { Suspense } from 'react';
import LoadingSpinner from '../ui/loading-spinner';
import { Images } from 'lucide-react';

function GridFallback() {
  return (
    <div className="text-center py-12">
      <LoadingSpinner className="mx-auto mb-4" />
      <p className="text-white text-lg">تصاویر لوڈ ہو رہی ہیں...</p>
    </div>
  );
}

// This is now a true Server Component
export default async function Photos() {
  const photos = await getPhotosWithComments();

  return (
     <section className="fade-in">
        <div className="glass-effect rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-6 text-center border-b border-white/30 pb-4 flex justify-center items-center">
            <Images className="ml-3" />
            سب کی شیئر کردہ تصاویر
          </h2>
          <Suspense fallback={<GridFallback />}>
            <PhotoGrid photos={photos} />
          </Suspense>
        </div>
      </section>
  )
}
