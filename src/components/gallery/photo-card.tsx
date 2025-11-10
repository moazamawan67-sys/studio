'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Clock, MessageSquare, Trash2, User as UserIcon } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import CommentSection from './comment-section';
import type { PhotoWithComments } from '@/lib/types';
import { deletePhoto, getUserDisplayName } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useUser } from '@/firebase';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, orderBy, query, type Comment as CommentType, type Timestamp } from 'firebase/firestore';


function formatDate(timestamp: Timestamp | string | Date): string {
    if (!timestamp) return '...';
    if (typeof timestamp === 'string') {
        return new Date(timestamp).toLocaleDateString('ur-PK');
    }
    if ('toDate' in timestamp) {
        return timestamp.toDate().toLocaleDateString('ur-PK');
    }
    return new Date(timestamp).toLocaleDateString('ur-PK');
}


export default function PhotoCard({ photo: initialPhoto }: { photo: PhotoWithComments }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [uploaderName, setUploaderName] = useState('صارف');
  
  const commentsQuery = useMemoFirebase(() => {
      if(!firestore) return null;
      return query(collection(firestore, 'photos', initialPhoto.id, 'comments'), orderBy('createdAt', 'asc'));
  }, [firestore, initialPhoto.id]);

  const { data: comments, isLoading: areCommentsLoading } = useCollection<CommentType>(commentsQuery);

  const photo = { ...initialPhoto, comments: comments || [] };

  useEffect(() => {
    const fetchUploaderName = async () => {
      if (user && photo.uploaderId === user.uid) {
        setUploaderName('آپ');
      } else {
        const name = await getUserDisplayName(photo.uploaderId);
        setUploaderName(name);
      }
    };
    fetchUploaderName();
  }, [photo.uploaderId, user]);


  if (!user) return null;

  const isOwner = photo.uploaderId === user.uid;
  const canDelete = isOwner; 

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deletePhoto(photo.id);
      toast({ title: "کامیابی", description: "تصویر کامیابی سے ڈیلیٹ ہو گئی!" });
    } catch (error: any) {
      toast({ title: "خرابی", description: error.message || "تصویر ڈیلیٹ نہیں ہو سکی۔", variant: 'destructive' });
    }
    setShowDeleteConfirm(false);
    setIsDeleting(false);
  };

  return (
    <>
      <Card className="bg-card/80 border-0 rounded-2xl shadow-lg overflow-hidden card-hover flex flex-col">
        <CardHeader className="p-0">
          <div className="relative h-64 w-full cursor-pointer" onClick={() => setIsZoomed(true)}>
            <Image
              src={photo.url}
              alt={photo.description}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint="gallery image"
            />
          </div>
        </CardHeader>
        <CardContent className="p-5 flex-grow flex flex-col">
          <CardTitle className="text-lg font-semibold mb-3 line-clamp-2 text-right">{photo.description}</CardTitle>
          
          <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <UserIcon className="h-4 w-4" />
              <Badge variant={isOwner ? "default" : "secondary"} className="text-xs">{uploaderName}</Badge>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{formatDate(photo.createdAt as any)}</span>
            </div>
          </div>
          
          {photo.tags && photo.tags.length > 0 && (
             <div className="flex flex-wrap gap-2 mb-4 justify-end">
                {photo.tags.slice(0, 5).map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                ))}
            </div>
          )}
          
          <div className="flex justify-between items-center mt-auto">
            {canDelete && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="btn-destructive text-white px-3 py-1.5 rounded-lg text-sm flex items-center gap-2"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
                <span>ڈیلیٹ</span>
              </button>
            )}
             <div className="text-muted-foreground text-sm flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>{areCommentsLoading ? '...' : photo.comments.length} کمنٹ</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-0">
           <CommentSection photoId={photo.id} comments={photo.comments} />
        </CardFooter>
      </Card>
      
      {/* Delete Confirmation Dialog */}
       <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="text-right">
          <AlertDialogHeader>
            <AlertDialogTitle>کیا آپ واقعی تصویر ڈیلیٹ کرنا چاہتے ہیں؟</AlertDialogTitle>
            <AlertDialogDescription>
              یہ کارروائی واپس نہیں لی جا سکتی۔ اس سے تصویر اور اس سے منسلک تمام کمنٹس مستقل طور پر حذف ہو جائیں گے۔
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row justify-end gap-2">
            <AlertDialogCancel>منسوخ کریں</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90" disabled={isDeleting}>
              {isDeleting ? 'ڈیلیٹ ہو رہی ہے...' : 'جی ہاں، ڈیلیٹ کریں'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Image Zoom Modal */}
      {isZoomed && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 fade-in"
          onClick={() => setIsZoomed(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh]" onClick={e => e.stopPropagation()}>
             <Image
                src={photo.url}
                alt={photo.description}
                width={1200}
                height={800}
                className="object-contain rounded-lg max-w-full max-h-[90vh]"
              />
            <button 
              className="absolute -top-2 -right-2 text-white text-2xl bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition"
              onClick={() => setIsZoomed(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
}
