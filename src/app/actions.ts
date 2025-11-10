'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, getDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase/server-init'; // Use server-init
import { generateImageTags } from '@/ai/flows/generate-image-tags';
import type { Photo, User, Comment } from '@/lib/types';


async function getFirestoreInstance() {
  const { firestore } = initializeFirebase();
  return firestore;
}

export async function uploadPhotoAction(formData: FormData) {
  const description = formData.get('description') as string;
  const fileDataUrl = formData.get('fileDataUrl') as string;
  const userPayload = formData.get('user') as string;
  
  if (!description || !fileDataUrl || !userPayload) {
    return { success: false, message: 'Missing required fields.' };
  }

  const user: User = JSON.parse(userPayload);

  if (!user || !user.uid) {
      return { success: false, message: 'Authentication error. Please log in again.' };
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
    uploaderId: user.uid, // Ensure uploaderId is set correctly
    tags,
    createdAt: serverTimestamp()
  });

  revalidatePath('/');
  return { success: true, message: 'تصویر کامیابی سے اپ لوڈ ہو گئی!' };
}

export async function deletePhotoAction(photoId: string) {
  const firestore = await getFirestoreInstance();
  await deleteDoc(doc(firestore, 'photos', photoId));
  revalidatePath('/');
  return { success: true, message: 'تصویر کامیابی سے ڈیلیٹ ہو گئی!' };
}


export async function addCommentAction(formData: FormData) {
  const text = formData.get('text') as string;
  const photoId = formData.get('photoId') as string;
  const userPayload = formData.get('user') as string;

  if (!text || !photoId || !userPayload) {
    return { success: false, message: 'Missing required fields.' };
  }
  
  const user: User = JSON.parse(userPayload);

  const firestore = await getFirestoreInstance();
  await addDoc(collection(firestore, 'photos', photoId, 'comments'), {
    text,
    photoId,
    uploaderId: user.uid,
    createdAt: serverTimestamp()
  });

  revalidatePath('/');
  return { success: true, message: 'کمنٹ شامل ہو گیا!' };
}

export async function deleteCommentAction(commentId: string, photoId: string) {
  const firestore = await getFirestoreInstance();
  await deleteDoc(doc(firestore, 'photos', photoId, 'comments', commentId));
  revalidatePath('/');
  return { success: true, message: 'کمنٹ ڈیلیٹ کر دیا گیا۔' };
}

// New action to get user display name from server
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
