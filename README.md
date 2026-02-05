# Morocco Express Store 🇲🇦

مشروع متجر إلكتروني بنظام الدفع عند الاستلام (COD) مبني باستخدام React و Tailwind CSS.

## كيفية تشغيل المشروع محلياً (Locally)

1. تأكد من تثبيت NodeJS.
2. قم بإنشاء مشروع Vite جديد (إذا لم تقم بذلك):
   ```bash
   npm create vite@latest morocco-express -- --template react-ts
   cd morocco-express
   ```
3. انسخ ملفات الكود المقدمة إلى المجلدات المناسبة.
4. ثبت المكتبات المطلوبة:
   ```bash
   npm install react-router-dom
   ```
5. شغل المشروع:
   ```bash
   npm run dev
   ```

## كيفية رفع الموقع على GitHub وربطه بـ Vercel

### 1. رفع الكود على GitHub
1. اذهب إلى [GitHub](https://github.com) وأنشئ مستودعاً جديداً (New Repository) باسم `morocco-express`.
2. في جهازك، افتح التيرمينال داخل مجلد المشروع ونفذ الأوامر التالية:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/morocco-express.git
   git push -u origin main
   ```
   *(استبدل `YOUR_USERNAME` باسم مستخدم GitHub الخاص بك)*.

### 2. النشر على Vercel
1. اذهب إلى [Vercel](https://vercel.com) وسجل الدخول بحساب GitHub.
2. اضغط على زر **"Add New"** ثم **"Project"**.
3. اختر المستودع `morocco-express` واضغط **"Import"**.
4. في إعدادات البناء (Build Settings)، تأكد أن الـ Framework Preset هو **Vite**.
5. اضغط **"Deploy"**.

انتظر دقيقة، وسيصبح موقعك متاحاً على رابط مثل `https://morocco-express.vercel.app`.

## ملاحظات تقنية
- يستخدم هذا المشروع `HashRouter` لضمان عمل الروابط بشكل صحيح على الاستضافات الثابتة (Static Hosts) بدون إعدادات معقدة للسيرفر.
- الصور مستخدمة من Unsplash كعناصر نائبة.
- لا يوجد Backend فعلي، الطلبات تتم محاكاتها داخل المتصفح.