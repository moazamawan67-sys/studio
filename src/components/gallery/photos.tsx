'use client';

import PhotoGrid from '@/components/gallery/photo-grid';
import { Images } from 'lucide-react';
import type { PhotoWithComments } from '@/lib/types';
import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import Loading from '@/app/loading';


// This is now a Client Component
export default function Photos() {
  const firestore = useFirestore();
  
  // Memoize the query to prevent re-renders
  const photosQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'photos'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: photos, isLoading, error } = useCollection<PhotoWithComments>(photosQuery);

  // The useCollection hook handles permission errors and emits them globally.
  // We just need to handle the loading and final states here.

  if (isLoading) {
    return <Loading />;
  }
  
  // Note: The permission error will be caught by the FirebaseErrorListener,
  // so we don't need to render a specific error message here for that case.
  // The error overlay will appear.

  return (
     <section className="fade-in">
        <div className="glass-effect rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-6 text-center border-b border-white/30 pb-4 flex justify-center items-center">
            <Images className="ml-3" />
            سب کی شیئر کردہ تصاویر
          </h2>
          <PhotoGrid photos={photos || []} />
        </div>
      </section>
  );
}
