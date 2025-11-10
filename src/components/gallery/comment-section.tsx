'use client';

import React, { useRef, useState, useEffect } from 'react';
import type { Comment, User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Trash2 } from 'lucide-react';
import { addComment, deleteComment, getUserDisplayName } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import LoadingSpinner from '../ui/loading-spinner';
import { useUser } from '@/firebase';
import type { Timestamp } from 'firebase/firestore';

type CommentWithAuthor = Comment & { authorName?: string };

function formatCommentDate(timestamp: Timestamp | string | Date): string {
    if (!timestamp) return '...';
    const options: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };
    if (typeof timestamp === 'string') {
        return new Date(timestamp).toLocaleDateString('ur-PK', options);
    }
    if ('toDate' in timestamp) {
        return timestamp.toDate().toLocaleDateString('ur-PK', options);
    }
    return new Date(timestamp).toLocaleDateString('ur-PK', options);
}

export default function CommentSection({ photoId, comments: initialComments }: { photoId: string; comments: Comment[] }) {
  const { user } = useUser();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [newCommentText, setNewCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [comments, setComments] = useState<CommentWithAuthor[]>(initialComments);

  useEffect(() => {
    const fetchAuthors = async () => {
      const commentsWithAuthors = await Promise.all(
        initialComments.map(async (comment) => {
          if (comment.uploaderId === user?.uid) {
            return { ...comment, authorName: 'آپ' };
          }
          const authorName = await getUserDisplayName(comment.uploaderId);
          return { ...comment, authorName };
        })
      );
      setComments(commentsWithAuthors);
    };

    if (user) {
        fetchAuthors();
    }
  }, [initialComments, user]);


  if (!user) return null;
  
  const handleCommentSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newCommentText.trim()) return;
    
    setIsSubmitting(true);
    
    const tempId = Date.now().toString();
    const newCommentOptimistic: CommentWithAuthor = {
      id: tempId,
      photoId,
      text: newCommentText,
      uploaderId: user.uid,
      createdAt: new Date().toISOString(),
      authorName: 'آپ'
    };
    setComments(prev => [...prev, newCommentOptimistic]);

    try {
        await addComment(newCommentText, photoId, user);
        toast({ description: 'کمنٹ شامل ہو گیا!' });
        setNewCommentText('');
        formRef.current?.reset();
    } catch (error: any) {
        toast({ description: error.message || 'کمنٹ شامل نہیں کیا جا سکا۔', variant: 'destructive' });
        // Revert optimistic update
        setComments(prev => prev.filter(c => c.id !== tempId));
    } finally {
        setIsSubmitting(false);
    }
  }

  const handleCommentDelete = async (commentId: string) => {
    const commentToDelete = comments.find(c => c.id === commentId);
    if (commentToDelete?.uploaderId !== user.uid) {
        toast({ description: "آپ صرف اپنے کمنٹ ڈیلیٹ کر سکتے ہیں۔", variant: "destructive" });
        return;
    }
    
    const originalComments = comments;
    setComments(prev => prev.filter(c => c.id !== commentId));

    try {
        await deleteComment(commentId, photoId);
        toast({ description: 'کمنٹ ڈیلیٹ کر دیا گیا۔' });
    } catch (error: any) {
        toast({ description: error.message || 'کمنٹ ڈیلیٹ نہیں ہو سکا۔', variant: 'destructive' });
        setComments(originalComments);
    }
  }

  return (
    <div className="w-full p-4 border-t border-white/10">
      <div className="max-h-48 overflow-y-auto space-y-3 pr-2 mb-4">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-black/20 p-3 rounded-lg relative text-right">
            <div className="flex justify-between items-start mb-1">
                <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">
                        {formatCommentDate(comment.createdAt as any)}
                    </span>
                    {comment.uploaderId === user.uid && (
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive/70 hover:text-destructive" onClick={() => handleCommentDelete(comment.id)}>
                            <Trash2 className="h-3 w-3" />
                        </Button>
                    )}
                </div>
                <Badge variant={comment.uploaderId === user.uid ? "default" : "secondary"} className="text-xs">
                    {comment.authorName || 'صارف'}
                </Badge>
            </div>
            <p className="text-foreground/90 text-sm">{comment.text}</p>
          </div>
        ))}
      </div>

      <form ref={formRef} onSubmit={handleCommentSubmit} className="mt-4">
        <div className="flex items-center gap-2">
          <Button type="submit" size="icon" className="btn-primary shrink-0" disabled={isSubmitting}>
             {isSubmitting ? <LoadingSpinner className="h-4 w-4" /> : <Send className="h-4 w-4" />}
          </Button>
          <Input
            type="text"
            name="text"
            placeholder="اپنا کمنٹ لکھیں..."
            className="w-full p-2 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-primary text-right text-base text-black"
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            required
            disabled={isSubmitting}
          />
        </div>
      </form>
    </div>
  );
}
