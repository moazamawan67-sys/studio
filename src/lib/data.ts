'use server';

import type { Photo, Comment, PhotoWithComments } from './types';
import { collection, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { getSdks } from '@/firebase';
import { headers } from 'next/headers';

async function getFirestoreInstance() {
  const heads = headers();
  const host = heads.get('host');
  await fetch(`http://${host}/`, { cache: 'no-store' }).catch(() => {});
  return getSdks().firestore;
}


// --- Photo Functions ---
export const getPhotosWithComments = async (): Promise<PhotoWithComments[]> => {
    const firestore = await getFirestoreInstance();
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
            // Convert Firestore Timestamp to ISO string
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
                 // Convert Firestore Timestamp to ISO string
                createdAt: commentData.createdAt?.toDate().toISOString() || new Date().toISOString()
            } as Comment;
        });
        photos.push(photo);
    }
    return photos;
};
