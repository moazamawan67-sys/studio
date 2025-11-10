'use client';

import React from 'react';
import type { User } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export default function Header({ user }: { user: User }) {
  const roleText = user.role === 'admin' ? 'ایڈمن' : 'عام صارف';
  const roleVariant = user.role === 'admin' ? 'destructive' : 'secondary';
  const shortId = user.id.substring(0, 15);

  return (
    <header className="glass-effect rounded-2xl shadow-lg p-6 mb-8 fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-right mb-4 md:mb-0">
          <h1 className="text-3xl font-bold text-white mb-2 font-headline">تصویر گیلری</h1>
          <p className="text-white/80">تصاویر اور کمنٹس کا اشتراک</p>
        </div>
        
        <div className="bg-white/10 rounded-xl p-3 text-white text-center">
          <p className="text-sm mb-2">آپ کا سیشن</p>
          <div className="font-semibold flex items-center gap-2">
            <span className="font-mono text-xs">{shortId}...</span>
            <Badge variant={roleVariant} className="text-xs">{roleText}</Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
