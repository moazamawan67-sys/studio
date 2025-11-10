# تصویر گیلری - Next.js اور Firebase

یہ ایک تصویر گیلری ایپلی کیشن ہے جو Next.js، TypeScript، Tailwind CSS، ShadCN UI، اور Firebase کے ساتھ بنائی گئی ہے۔ صارفین تصاویر اپ لوڈ کر سکتے ہیں، تفصیلات شامل کر سکتے ہیں، اور دوسری تصاویر پر تبصرے کر سکتے ہیں۔

## خصوصیات

- **صارف کی تصدیق:** ای میل/پاس ورڈ اور گوگل سائن ان کے ذریعے۔
- **تصویر اپ لوڈ:** صارفین تصاویر اپ لوڈ کر سکتے ہیں۔
- **تصویر گیلری:** تمام صارفین کی طرف سے اپ لوڈ کردہ تصاویر کا گرڈ ڈسپلے۔
- **تبصرے کا نظام:** صارفین تصاویر پر تبصرے شامل اور حذف کر سکتے ہیں۔
- **AI ٹیگنگ:** تصاویر کو اپ لوڈ کرنے پر خودکار طور پر متعلقہ ٹیگز لگ جاتے ہیں۔
- **جوابدہ ڈیزائن:** تمام ڈیوائسز پر کام کرتا ہے۔

## ٹیکنالوجی اسٹیک

- **Next.js:** ری ایکٹ فریم ورک
- **Firebase:** تصدیق، کلاؤڈ فائر اسٹور (ڈیٹا بیس)
- **TypeScript:** ٹائپ سیفٹی کے لیے
- **Tailwind CSS:** اسٹائلنگ کے لیے
- **ShadCN UI:** UI اجزاء کے لیے
- **Genkit:** AI سے چلنے والی خصوصیات کے لیے

## شروع کرنے کے لیے

اس پروجیکٹ کو مقامی طور پر چلانے کے لیے درج ذیل اقدامات پر عمل کریں۔

### 1. پروجیکٹ کو کلون کریں

سب سے پہلے، اس ریپوزٹری کو اپنے مقامی مشین پر کلون کریں:

```bash
git clone <your-repository-url>
cd <repository-name>
```

### 2. انحصار کو انسٹال کریں (Install Dependencies)

پروجیکٹ کے روٹ ڈائرکٹری میں، پیکیج مینیجر کا استعمال کرتے ہوئے تمام ضروری انحصار کو انسٹال کریں:

```bash
npm install
```

### 3. ماحول کی متغیرات کو سیٹ اپ کریں (Setup Environment Variables)

پروجیکٹ کے روٹ میں `.env.local` نامی ایک فائل بنائیں۔ `.env` فائل سے مواد کاپی کریں اور اسے `.env.local` میں پیسٹ کریں۔

آپ کی `.env.local` فائل اس طرح نظر آنی چاہیے:

```
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-auth-domain"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
```

**نوٹ:** اپنی فائر بیس کنفیگریشن حاصل کرنے کے لیے، اپنے فائر بیس پروجیکٹ کی ترتیبات (Project Settings) > General ٹیب پر جائیں اور "Your apps" سیکشن سے ویب ایپ کنفیگریشن کاپی کریں۔

### 4. ڈیولپمنٹ سرور چلائیں

اب آپ ڈیولپمنٹ سرور شروع کرنے کے لیے تیار ہیں:

```bash
npm run dev
```

ایپلی کیشن اب `http://localhost:9002` پر دستیاب ہوگی۔

## GitHub پر پش کرنا

اب آپ محفوظ طریقے سے اپنے کوڈ کو GitHub پر پش کر सकते ہیں۔ `.gitignore` فائل پہلے سے ہی `.env.local` اور `node_modules` जैसी फाइलों کو نظر انداز کرنے کے لیے ترتیب دی گئی ہے۔

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```
