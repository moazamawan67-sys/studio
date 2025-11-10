'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Camera, Info, ShieldCheck, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const ADMIN_SECRET = 'admin123';

export default function LoginScreen() {
  const { login } = useAuth();
  const { toast } = useToast();
  const [secret, setSecret] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!secret) {
        toast({
            title: 'خالی کوڈ',
            description: "ایڈمن کوڈ خالی ہے، براہ کرم 'بطور عام صارف' بٹن استعمال کریں اگر آپ ایڈمن نہیں ہیں۔",
            variant: 'destructive',
        });
        return;
    }
    setIsLoading(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (secret === ADMIN_SECRET) {
      login('admin');
      toast({
        title: 'کامیابی',
        description: 'ایڈمن کے طور پر کامیابی سے لاگ ان کیا!',
      });
    } else {
      toast({
        title: 'غلط کوڈ',
        description: 'ایڈمن کوڈ غلط ہے۔ براہ کرم دوبارہ کوشش کریں یا بطور عام صارف جاری رکھیں۔',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };
  
  const handleStandardLogin = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    login('standard');
    setIsLoading(false);
  }

  return (
    <div id="login-screen" className="min-h-screen flex flex-col justify-center items-center p-4">
      <div className="glass-effect rounded-3xl shadow-2xl p-6 sm:p-8 w-full max-w-md fade-in">
        <div className="text-center mb-8">
          <Camera className="mx-auto text-6xl text-white mb-4" />
          <h1 className="text-4xl font-bold text-white mb-2 font-headline">تصویر گیلری</h1>
          <p className="text-white/80 text-lg">تصاویر اور کمنٹس کا اشتراک</p>
        </div>

        <p className="text-white text-center mb-6 text-lg">اپنے کردار کے ساتھ سائن ان کریں:</p>

        <form onSubmit={handleAdminLogin} className="space-y-5">
          <Card className="bg-white/20 border-0">
            <CardContent className="p-4">
              <p className="text-white font-semibold text-lg mb-3 text-center border-b border-white/30 pb-2">بطور ایڈمن لاگ ان کریں:</p>
              <Input
                type="password"
                id="admin-secret-input"
                placeholder="ایڈمن کا خفیہ کوڈ (admin123)"
                className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                disabled={isLoading}
              />
              <Button type="submit" className="w-full btn-primary text-white py-4 h-auto rounded-xl text-lg font-bold mt-4" disabled={isLoading}>
                <ShieldCheck className="ml-2" />
                بطور ایڈمن سائن ان
              </Button>
            </CardContent>
          </Card>
        </form>
        
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-white/30"></div>
          <span className="flex-shrink mx-4 text-white/80">یا</span>
          <div className="flex-grow border-t border-white/30"></div>
        </div>

        <Button onClick={handleStandardLogin} className="w-full btn-success text-white py-4 h-auto rounded-xl text-lg font-bold shadow-lg" disabled={isLoading}>
          <User className="ml-2" />
          بطور عام صارف جاری رکھیں
        </Button>
        
        <div className="mt-6 p-4 bg-black/20 rounded-xl">
          <p className="text-white/90 text-sm text-center flex items-center justify-center">
            <Info className="ml-2 h-4 w-4 shrink-0" />
            عام صارف صرف اپنی تصاویر ڈیلیٹ کر سکتا ہے، جبکہ ایڈمن کوئی بھی مواد ڈیلیٹ کر سکتا ہے۔
          </p>
        </div>
      </div>
    </div>
  );
}
