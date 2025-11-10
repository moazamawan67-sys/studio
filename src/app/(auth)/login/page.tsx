'use client';
import { useState, useEffect } from 'react';
import { useUser, useAuth } from '@/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  signInAnonymously,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Camera, Mail, Key, User as UserIcon, Eye, EyeOff, Ghost } from 'lucide-react';
import LoadingSpinner from '@/components/ui/loading-spinner';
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

export default function LoginPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);


  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let userCredential;
      if (isSignUp) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName });
        await setDoc(doc(firestore, 'users', userCredential.user.uid), {
          uid: userCredential.user.uid,
          displayName,
          email,
          photoURL: userCredential.user.photoURL,
          createdAt: serverTimestamp(),
        }, { merge: true });

      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }
      toast({ title: 'کامیابی', description: isSignUp ? 'اکاؤنٹ بن گیا!' : 'کامیابی سے لاگ ان ہو گئے!' });
      router.push('/');
    } catch (error: any) {
      toast({
        title: 'خرابی',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      toast({
        title: 'ای میل درکار ہے',
        description: 'براہ کرم اپنا ای میل ایڈریس درج کریں۔',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: 'ای میل بھیج دی گئی',
        description: 'پاس ورڈ ری سیٹ کرنے کے لیے ہدایات آپ کے ای میل پر بھیج دی گئی ہیں۔',
      });
      setShowForgotPassword(false);
    } catch (error: any) {
      toast({
        title: 'خرابی',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
       await setDoc(doc(firestore, 'users', user.uid), {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          createdAt: serverTimestamp(),
        }, { merge: true });
      toast({ title: 'کامیابی', description: 'گوگل کے ساتھ کامیابی سے سائن ان کیا!' });
      router.push('/');
    } catch (error: any) {
      toast({
        title: 'خرابی',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAnonymousSignIn = async () => {
    setIsLoading(true);
    try {
      const result = await signInAnonymously(auth);
      const user = result.user;
      await setDoc(doc(firestore, 'users', user.uid), {
          uid: user.uid,
          displayName: 'Anonymous User',
          createdAt: serverTimestamp(),
        }, { merge: true });
      toast({ title: 'کامیابی', description: 'گمنام صارف کے طور پر سائن ان کیا!' });
      router.push('/');
    } catch (error: any) {
       toast({
        title: 'خرابی',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
        setIsLoading(false);
    }
  };


  if (isUserLoading || user) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-card p-8 rounded-2xl shadow-2xl flex flex-col items-center">
                <LoadingSpinner />
                <p className="text-foreground font-bold text-lg mt-4">براہ کرم انتظار کریں...</p>
            </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="glass-effect rounded-3xl shadow-2xl p-6 sm:p-8 w-full max-w-md fade-in">
        <div className="text-center mb-8">
          <Camera className="mx-auto text-6xl text-white mb-4" />
          <h1 className="text-4xl font-bold text-white mb-2 font-headline">{isSignUp ? 'اکاؤنٹ بنائیں' : 'لاگ ان کریں'}</h1>
          <p className="text-white/80 text-lg">تصویر گیلری میں خوش آمدید</p>
        </div>

        <form onSubmit={handleAuthAction} className="space-y-4">
          {isSignUp && (
            <div className="relative">
              <UserIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="نام"
                className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black pr-10"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              type="email"
              placeholder="ای میل"
              className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black pr-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {!isSignUp && (
            <div className="relative">
              <Key className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="پاس ورڈ"
                className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black pr-10 pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2">
                  {showPassword ? <EyeOff className="text-gray-400"/> : <Eye className="text-gray-400"/>}
              </button>
            </div>
          )}
           {isSignUp && (
            <div className="relative">
              <Key className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="پاس ورڈ"
                className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black pr-10 pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2">
                  {showPassword ? <EyeOff className="text-gray-400"/> : <Eye className="text-gray-400"/>}
              </button>
            </div>
          )}


          <Button type="submit" className="w-full btn-primary text-white py-4 h-auto rounded-xl text-lg font-bold mt-4" disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : (isSignUp ? 'سائن اپ کریں' : 'لاگ ان کریں')}
          </Button>
        </form>
        
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-white/30"></div>
          <span className="flex-shrink mx-4 text-white/80">یا</span>
          <div className="flex-grow border-t border-white/30"></div>
        </div>

        <div className="space-y-4">
            <Button onClick={handleGoogleSignIn} className="w-full bg-white text-black py-4 h-auto rounded-xl text-lg font-bold shadow-lg hover:bg-gray-200" disabled={isLoading}>
            <svg className="ml-2 h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12.5C5,8.75 8.36,5.73 12.19,5.73C15.22,5.73 17.09,7.34 17.09,7.34L19.05,5.45C19.05,5.45 16.72,3.54 12.19,3.54C6.59,3.54 2,7.99 2,12.5C2,17.01 6.59,21.46 12.19,21.46C18.1,21.46 22,17.45 22,12.21C22,11.64 21.35,11.1 21.35,11.1Z"></path></svg>
            گوگل کے ساتھ جاری رکھیں
            </Button>
            <Button onClick={handleAnonymousSignIn} className="w-full bg-gray-700 text-white py-4 h-auto rounded-xl text-lg font-bold shadow-lg hover:bg-gray-600" disabled={isLoading}>
                <Ghost className="ml-2 h-5 w-5" />
                گمنام کے طور پر جاری رکھیں
            </Button>
        </div>

        <div className="mt-8 text-center">
             <Button variant="link" onClick={() => setIsSignUp(!isSignUp)} className="text-white/90">
                {isSignUp ? 'پہلے سے اکاؤنٹ ہے؟ لاگ ان کریں' : 'اکاؤنٹ نہیں ہے؟ سائن اپ کریں'}
             </Button>
             {!isSignUp && (
                 <Button variant="link" onClick={() => setShowForgotPassword(true)} className="text-white/90">
                    پاس ورڈ بھول گئے؟
                </Button>
             )}
        </div>

      </div>
      
      <AlertDialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
        <AlertDialogContent className="text-right">
          <AlertDialogHeader>
            <AlertDialogTitle>پاس ورڈ ری سیٹ کریں</AlertDialogTitle>
            <AlertDialogDescription>
              اپنا ای میل ایڈریس درج کریں، ہم آپ کو پاس ورڈ ری سیٹ کرنے کے لیے ایک لنک بھیجیں گے۔
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="relative">
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              type="email"
              placeholder="ای میل"
              className="w-full p-4 h-auto rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-white text-right text-base text-black pr-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <AlertDialogFooter className="flex-row justify-end gap-2">
            <AlertDialogCancel>منسوخ کریں</AlertDialogCancel>
            <AlertDialogAction onClick={handlePasswordReset} className="bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? 'بھیجا جا رہا ہے...' : 'ری سیٹ لنک بھیجیں'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
