'use client';

import type { User } from './types';
import { collection, addDoc, serverTimestamp, deleteDoc, doc, getDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { generateImageTags } from '@/ai/flows/generate-image-tags';

async function getFirestoreInstance() {
  const { firestore } = initializeFirebase();
  return firestore;
}

export async function uploadPhoto(description: string, fileDataUrl: string, user: User) {
  if (!description || !fileDataUrl || !user || !user.uid) {
    throw new Error('Missing required fields or user not authenticated.');
  }

  let tags: string[] = [];
  try {
    const result = await generateImageTags({ photoDataUri: fileDataUrl });
    tags = result.tags;
  } catch (e) {
    console.error("AI tag generation failed:", e);
  }

  const firestore = await getFirestoreInstance();
  await addDoc(collection(firestore, 'photos'), {
    description,
    url: fileDataUrl,
    uploaderId: user.uid,
    tags,
    createdAt: serverTimestamp()
  });
}

export async function deletePhoto(photoId: string) {
  const firestore = await getFirestoreInstance();
  await deleteDoc(doc(firestore, 'photos', photoId));
}

export async function addComment(text: string, photoId: string, user: User) {
  if (!text || !photoId || !user || !user.uid) {
    throw new Error('Missing required fields or user not authenticated.');
  }

  const firestore = await getFirestoreInstance();
  await addDoc(collection(firestore, 'photos', photoId, 'comments'), {
    text,
    photoId,
    uploaderId: user.uid,
    createdAt: serverTimestamp()
  });
}

export async function deleteComment(commentId: string, photoId: string) {
  const firestore = await getFirestoreInstance();
  await deleteDoc(doc(firestore, 'photos', photoId, 'comments', commentId));
}

export async function getUserDisplayName(uid: string): Promise<string> {
    if (!uid) return 'صارف';
    try {
        const firestore = await getFirestoreInstance();
        const userDoc = await getDoc(doc(firestore, 'users', uid));
        if (userDoc.exists()) {
            return userDoc.data().displayName || 'صارف';
        }
        return 'صارف';
    } catch (error) {
        console.error("Error fetching user display name:", error);
        return 'صارف';
    }
}
