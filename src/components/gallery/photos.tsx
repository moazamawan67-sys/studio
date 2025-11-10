import PhotoGrid from '@/components/gallery/photo-grid';
import { getPhotosWithComments } from '@/lib/data';
import { Images } from 'lucide-react';
import type { Photo, Comment, PhotoWithComments } from '@/lib/types';
import { collection, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { getSdks } from '@/firebase';
import { headers } from 'next/headers';


async function getPhotos(): Promise<PhotoWithComments[]> {
    // This is a workaround to get the firestore instance on the server
    const heads = headers();
    const host = heads.get('host');
    // Dummy request to localhost to initialize firebase
    await fetch(`http://${host}/`, { cache: 'no-store' }).catch(() => {});
    const firestore = getSdks().firestore;
    
    const photosCollection = collection(firestore, 'photos');
    const photosQuery = query(photosCollection, orderBy('createdAt', 'desc'));
    const photoSnap = await getDocs(photosQuery);
    
    const photos: PhotoWithComments[] = [];
    for (const photoDoc of photoSnap.docs) {
        const photoData = photoDoc.data() as any;
        const photo: PhotoWithComments = {
            id: photoDoc.id,
            url: photoData.url,
            description: photoData.description,
            uploaderId: photoData.uploaderId,
            tags: photoData.tags || [],
             // Convert Firestore Timestamp to ISO string if it exists
            createdAt: photoData.createdAt?.toDate().toISOString() || new Date().toISOString(),
            comments: []
        };

        const commentsCollection = collection(firestore, 'photos', photo.id, 'comments');
        const commentsQuery = query(commentsCollection, orderBy('createdAt', 'asc'));
        const commentSnap = await getDocs(commentsQuery);
        
        photo.comments = commentSnap.docs.map(doc => {
            const commentData = doc.data() as any;
            return {
                id: doc.id,
                photoId: commentData.photoId,
                uploaderId: commentData.uploaderId,
                text: commentData.text,
                createdAt: commentData.createdAt?.toDate().toISOString() || new Date().toISOString()
            } as Comment;
        });
        photos.push(photo);
    }
    return photos;
}


// This is now a true Server Component
export default async function Photos() {
  const photos = await getPhotos();

  return (
     <section className="fade-in">
        <div className="glass-effect rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-6 text-center border-b border-white/30 pb-4 flex justify-center items-center">
            <Images className="ml-3" />
            سب کی شیئر کردہ تصاویر
          </h2>
          <PhotoGrid photos={photos} />
        </div>
      </section>
  );
}
