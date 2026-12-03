# MIRṢĀD — مرصد اليقظة المعلوماتية

نموذج تجريبي تفاعلي لدورة اليقظة المعلوماتية في المكتبات ومراكز الأرشيف.

## بنية المشروع

```
mirsad-deploy/
├── index.html       — غلاف التطبيق الوحيد
├── app.js           — منطق التطبيق + البيانات (SPA كامل)
├── styles.css       — النظام البصري (RTL + Dark Navy)
├── brand-mark.svg   — أيقونة MIRṢĀD (radar)
├── _redirects       — توجيه Cloudflare Pages للـ SPA
└── _headers         — headers الأمان والـ cache
```

## النشر على Cloudflare Pages

### الطريقة المباشرة (Drag & Drop)
1. افتح [pages.cloudflare.com](https://pages.cloudflare.com)
2. أنشئ مشروعاً جديداً → **Upload assets**
3. اسحب مجلد `mirsad-deploy` كاملاً وأفلته
4. اضغط **Deploy site**

### عبر GitHub
1. ارفع هذا المجلد إلى مستودع GitHub جديد
2. في Cloudflare Pages: **Connect to Git** → اختر المستودع
3. إعدادات البناء:
   - **Framework preset**: None
   - **Build command**: (فارغ)
   - **Build output directory**: `/` أو `.`
4. اضغط **Save and Deploy**

## ملاحظات
- جميع البيانات محلية (localStorage) — لا backend
- واجهة عربية RTL كاملة مع دعم الفرنسية والإنجليزية
- موسوم كنموذج تجريبي — لا يدّعي وظائف حية
