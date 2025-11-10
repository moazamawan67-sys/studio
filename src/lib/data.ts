'use server';

import type { Comment, PhotoWithComments } from './types';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase/server-init'; // Use server-init
import { headers } from 'next/headers';

async function getFirestoreInstance() {
  const { firestore } = initializeFirebase();
  return firestore;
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
