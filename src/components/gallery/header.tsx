'use client';

import React from 'react';
import type { User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export default function Header({ user, onLogout }: { user: User, onLogout: () => void }) {
  return (
    <header className="glass-effect rounded-2xl shadow-lg p-6 mb-8 fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-right mb-4 md:mb-0">
          <h1 className="text-3xl font-bold text-white mb-2 font-headline">تصویر گیلری</h1>
          <p className="text-white/80">تصاویر اور کمنٹس کا اشتراک</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="bg-white/10 rounded-xl p-3 text-white text-right">
            <p className="text-sm mb-1">{user.displayName || 'صارف'}</p>
            <p className="text-xs text-white/70 truncate max-w-[150px]">{user.email}</p>
          </div>
          <Avatar>
            <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
            <AvatarFallback>{user.displayName?.charAt(0) ?? 'U'}</AvatarFallback>
          </Avatar>
          <Button onClick={onLogout} variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white h-12 w-12 rounded-full">
            <LogOut />
            <span className="sr-only">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
