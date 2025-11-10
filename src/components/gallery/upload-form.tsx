'use client';

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { uploadPhoto } from '@/lib/data';
import { CloudUpload, Image as ImageIcon, PenLine, Upload } from 'lucide-react';
import type { User } from '@/lib/types';
import LoadingSpinner from '../ui/loading-spinner';

export default function UploadForm({ user }: { user: User }) {
  const { toast } = useToast();
  const [fileDataUrl, setFileDataUrl] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: 'فائل بہت بڑی ہے', description: 'تصویر کا سائز 5MB سے کم ہونا چاہیے۔', variant: 'destructive' });
        if (fileInputRef.current) fileInputRef.current.value = "";
        setFileDataUrl(null);
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        setFileDataUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fileDataUrl || !description) {
      toast({ title: 'فارم مکمل نہیں', description: 'براہ کرم فائل منتخب کریں اور تفصیل شامل کریں۔', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);
    
    try {
      await uploadPhoto(description, fileDataUrl, user);
      toast({ title: 'کامیابی', description: 'تصویر کامیابی سے اپ لوڈ ہو گئی!' });
      formRef.current?.reset();
      setFileDataUrl(null);
      setDescription('');
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error: any) {
      toast({ title: 'خرابی', description: error.message || 'تصویر اپ لوڈ نہیں ہو سکی۔', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="glass-effect rounded-2xl shadow-lg p-6 mb-8 fade-in">
      <h2 className="text-2xl font-bold text-white mb-4 text-center flex items-center justify-center">
        <CloudUpload className="ml-3" />
        نئی تصویر اپ لوڈ کریں
      </h2>
      
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white/10 rounded-xl p-4">
          <label htmlFor="file-input" className="block text-white font-medium mb-2 text-right flex items-center">
            <ImageIcon className="ml-2" />
            تصویر منتخب کریں:
          </label>
          <Input
            ref={fileInputRef}
            type="file"
            id="file-input"
            name="file"
            accept="image/*"
            className="w-full p-3 rounded-lg bg-white/90 text-black focus:outline-none focus:ring-2 focus:ring-white file:text-black"
            onChange={handleFileChange}
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <label htmlFor="description-input" className="block text-white font-medium mb-2 text-right flex items-center">
            <PenLine className="ml-2" />
            تصویر کی تفصیل:
          </label>
          <Input
            type="text"
            id="description-input"
            name="description"
            placeholder="اپنی تصویر کے بارے میں کچھ لکھیں..."
            className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            disabled={isSubmitting}
          />
        </div>
        
        <Button type="submit" className="w-full btn-primary text-white py-4 h-auto rounded-xl text-lg font-bold shadow-lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <LoadingSpinner className="ml-3 h-5 w-5 border-2" />
              اپ لوڈ ہو رہی ہے...
            </>
          ) : (
            <>
              <Upload className="ml-3" />
              تصویر اپ لوڈ کریں
            </>
          )}
        </Button>
      </form>
    </section>
  );
}
