# 🛍️ متجر صغير

متجر إلكتروني عربي صغير، مبني من الصفر خطوة بخطوة. مشروع بورتفوليو حقيقي مش ديمو.

## الحالة
- [x] صفحة البداية شغالة وبتعرض منتجات من JSON
- [ ] الأسبوع ١: السلة (localStorage)
- [ ] الأسبوع ٢: المنتجات من Supabase
- [ ] الأسبوع ٣: حفظ الطلبات
- [ ] الأسبوع ٤: لوحة تحكم + إطلاق

## التقنيات
HTML + CSS + JavaScript عادي، من غير فريمورك. Supabase (مجاني) من الأسبوع ٢. الاستضافة GitHub Pages.

## هيكل الملفات
```
index.html          الصفحة الرئيسية
css/style.css       التصميم
js/app.js           الكود
data/products.json  المنتجات (مؤقتاً لحد الأسبوع ٢)
images/             صور المنتجات
PLAN.md             خطة المشروع
```

## تشغيل محلي
افتح المجلد في VS Code وشغّل إضافة Live Server. (فتح index.html مباشرة مش هيحمّل المنتجات لأن fetch مش بيشتغل على file://)

## النشر
Settings ← Pages ← Source: Deploy from a branch ← main / root ← Save. الرابط: `https://USERNAME.github.io/small-store/`
