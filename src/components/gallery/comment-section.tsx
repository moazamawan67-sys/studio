'use client';

import React, { useRef, useState, useEffect } from 'react';
import type { Comment, User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Trash2 } from 'lucide-react';
import { addCommentAction, deleteCommentAction, getUserDisplayName } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import LoadingSpinner from '../ui/loading-spinner';
import { useUser } from '@/firebase';

type CommentWithAuthor = Comment & { authorName?: string };

export default function CommentSection({ photoId, comments: initialComments }: { photoId: string; comments: Comment[] }) {
  const { user } = useUser();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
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
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const text = formData.get('text') as string;
    
    // Optimistic update
    const newComment: CommentWithAuthor = {
      id: Date.now().toString(), // Temporary ID
      photoId,
      text,
      uploaderId: user.uid,
      createdAt: new Date().toISOString(),
      authorName: 'آپ'
    };
    setComments(prev => [...prev, newComment]);

    formData.append('user', JSON.stringify(user));

    const result = await addCommentAction(formData);

    if (result.success) {
      toast({ description: result.message });
      formRef.current?.reset();
    } else {
      toast({ description: result.message, variant: 'destructive' });
      // Revert optimistic update
      setComments(prev => prev.filter(c => c.id !== newComment.id));
    }
    setIsSubmitting(false);
  }

  const handleCommentDelete = async (commentId: string) => {
    const commentToDelete = comments.find(c => c.id === commentId);
    if (commentToDelete?.uploaderId !== user.uid) {
        toast({ description: "آپ صرف اپنے کمنٹ ڈیلیٹ کر سکتے ہیں۔", variant: "destructive" });
        return;
    }
    
    const originalComments = comments;
    // Optimistic update
    setComments(prev => prev.filter(c => c.id !== commentId));

    const result = await deleteCommentAction(commentId, photoId);
     if (result.success) {
      toast({ description: result.message });
    } else {
      toast({ description: result.message, variant: 'destructive' });
      // Revert
      setComments(originalComments);
    }
  }

  return (
    <div className="w-full p-4 border-t border-white/10">
      {/* Comments List */}
      <div className="max-h-48 overflow-y-auto space-y-3 pr-2 mb-4">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-black/20 p-3 rounded-lg relative text-right">
            <div className="flex justify-between items-start mb-1">
                <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">
                        {new Date(comment.createdAt).toLocaleDateString('ur-PK', { hour: '2-digit', minute: '2-digit' })}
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

      {/* Comment Form */}
      <form ref={formRef} onSubmit={handleCommentSubmit} className="mt-4">
        <input type="hidden" name="photoId" value={photoId} />
        <div className="flex items-center gap-2">
          <Button type="submit" size="icon" className="btn-primary shrink-0" disabled={isSubmitting}>
             {isSubmitting ? <LoadingSpinner className="h-4 w-4" /> : <Send className="h-4 w-4" />}
          </Button>
          <Input
            type="text"
            name="text"
            placeholder="اپنا کمنٹ لکھیں..."
            className="w-full p-2 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-primary text-right text-base text-black"
            required
            disabled={isSubmitting}
          />
        </div>
      </form>
    </div>
  );
}
