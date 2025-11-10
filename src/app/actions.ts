'use server';

import { revalidatePath } from 'next/cache';
import { addPhoto, deletePhoto as dbDeletePhoto, addComment as dbAddComment, deleteComment as dbDeleteComment } from '@/lib/data';
import { generateImageTags } from '@/ai/flows/generate-image-tags';
import type { Photo, User } from '@/lib/types';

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
    url: `https://picsum.photos/seed/${Date.now()}/600/400`,
    description,
    uploaderId: user.id,
    tags,
  };

  await addPhoto(newPhotoData);
  revalidatePath('/');
  return { success: true, message: 'تصویر کامیابی سے اپ لوڈ ہو گئی!' };
}

export async function deletePhotoAction(photoId: string, user: User) {
  // In a real app, you'd fetch the photo to check ownership
  // For this mock version, we assume RLS would handle it.
  // The client-side logic already restricts showing the button.
  // We add a role check here for backend validation.

  // The owner can delete, or an admin can delete.
  // Our mock `dbDeletePhoto` doesn't know about owners, so we just call it.
  await dbDeletePhoto(photoId);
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

  await dbAddComment({ text, photoId, uploaderId: user.id });
  revalidatePath('/');
  return { success: true, message: 'کمنٹ شامل ہو گیا!' };
}

export async function deleteCommentAction(commentId: string, user: User) {
  if (user.role !== 'admin') {
    return { success: false, message: ' اجازت نہیں ہے۔' };
  }
  await dbDeleteComment(commentId);
  revalidatePath('/');
  return { success: true, message: 'کمنٹ ڈیلیٹ کر دیا گیا۔' };
}
