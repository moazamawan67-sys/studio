'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { getSdks } from '@/firebase';
import { generateImageTags } from '@/ai/flows/generate-image-tags';
import type { Photo, User, Comment } from '@/lib/types';
import { headers } from 'next/headers';

async function getFirestoreInstance() {
  // This is a workaround to get the firestore instance on the server
  const heads = headers();
  const host = heads.get('host');
  // Dummy request to localhost to initialize firebase
  await fetch(`http://${host}/`, { cache: 'no-store' }).catch(() => {});
  return getSdks().firestore;
}

export async function uploadPhotoAction(formData: FormData) {
  const description = formData.get('description') as string;
  const fileDataUrl = formData.get('fileDataUrl') as string;
  const userPayload = formData.get('user') as string;
  
  if (!description || !fileDataUrl || !userPayload) {
    return { success: false, message: 'Missing required fields.' };
  }

  const user: User = JSON.parse(userPayload);
  
  let tags: string[] = [];
  try {
    const result = await generateImageTags({ photoDataUri: fileDataUrl });
    tags = result.tags;
  } catch (e) {
    console.error("AI tag generation failed:", e);
  }

  const newPhotoData: Omit<Photo, 'id' | 'createdAt'> = {
    url: fileDataUrl,
    description,
    uploaderId: user.uid,
    tags,
  };

  const firestore = await getFirestoreInstance();
  await addDoc(collection(firestore, 'photos'), {
    ...newPhotoData,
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
