'use server';

import type { Photo, Comment, PhotoWithComments } from './types';

// In-memory store
let photos: Photo[] = [];
let comments: Comment[] = [];

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

// Initialize with some data for demonstration
const initData = () => {
    if (photos.length > 0) return; // Only init once

    const user1 = generateId();
    const user2 = generateId();

    const initialPhotos: Photo[] = [
        {
            id: 'photo1',
            url: 'https://picsum.photos/seed/p1/600/400',
            description: 'پہاڑوں میں ایک خوبصورت جھیل کا منظر۔',
            uploaderId: user1,
            tags: ['landscape', 'mountains', 'lake', 'nature'],
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
            id: 'photo2',
            url: 'https://picsum.photos/seed/p2/600/400',
            description: 'رات کے وقت شہر کی روشنیاں۔',
            uploaderId: user2,
            tags: ['city', 'night', 'lights', 'urban'],
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
    ];

    const initialComments: Comment[] = [
        {
            id: 'comment1',
            photoId: 'photo1',
            uploaderId: user2,
            text: 'واہ، کیا خوبصورت جگہ ہے!',
            createdAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
            id: 'comment2',
            photoId: 'photo2',
            uploaderId: user1,
            text: 'بہت عمدہ تصویر۔',
            createdAt: new Date().toISOString(),
        },
    ];

    photos = initialPhotos;
    comments = initialComments;
};

initData();

// --- Photo Functions ---
export const getPhotosWithComments = async (): Promise<PhotoWithComments[]> => {
    return photos
        .map(photo => ({
            ...photo,
            comments: comments.filter(c => c.photoId === photo.id).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
        }))
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const addPhoto = async (photoData: Omit<Photo, 'id' | 'createdAt'>): Promise<Photo> => {
    const newPhoto: Photo = {
        ...photoData,
        id: generateId(),
        createdAt: new Date().toISOString(),
    };
    photos.unshift(newPhoto); // Add to the beginning
    return newPhoto;
};

export const deletePhoto = async (photoId: string): Promise<boolean> => {
    const photoIndex = photos.findIndex(p => p.id === photoId);
    if (photoIndex === -1) return false;

    // Delete photo and its comments
    photos.splice(photoIndex, 1);
    comments = comments.filter(c => c.photoId !== photoId);
    return true;
};


// --- Comment Functions ---
export const addComment = async (commentData: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> => {
    const newComment: Comment = {
        ...commentData,
        id: generateId(),
        createdAt: new Date().toISOString(),
    };
    comments.push(newComment);
    return newComment;
};

export const deleteComment = async (commentId: string): Promise<boolean> => {
    const commentIndex = comments.findIndex(c => c.id === commentId);
    if (commentIndex === -1) return false;

    comments.splice(commentIndex, 1);
    return true;
};
