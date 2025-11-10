'use client';

import PhotoGrid from '@/components/gallery/photo-grid';
import { Images } from 'lucide-react';
import type { PhotoWithComments } from '@/lib/types';
import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import Loading from '@/app/loading';


// This is now a Client Component
export default function Photos() {
  const firestore = useFirestore();
  const { user, isUserLoading: isAuthLoading } = useUser();
  
  // Memoize the query to prevent re-renders.
  // CRITICAL: The query is only created when we are sure the user is authenticated and services are available.
  const photosQuery = useMemoFirebase(() => {
    // Do not attempt to create the query until auth has settled and we have a firestore instance.
    if (isAuthLoading || !user || !firestore) return null;
    return query(collection(firestore, 'photos'), orderBy('createdAt', 'desc'));
  }, [firestore, user, isAuthLoading]);

  // The hook will now wait until photosQuery is not null.
  const { data: photos, isLoading: arePhotosLoading, error } = useCollection<PhotoWithComments>(photosQuery);

  // The useCollection hook handles permission errors and emits them globally.
  // We just need to handle the loading and final states here.
  
  // Show a loading state if auth is still checking or if photos are fetching.
  if (isAuthLoading || (user && arePhotosLoading && !photos)) {
    return <Loading />;
  }
  
  // Note: The permission error will be caught by the FirebaseErrorListener,
  // so we don't need to render a specific error message here for that case.
  // The error overlay will appear if the permission error persists.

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
