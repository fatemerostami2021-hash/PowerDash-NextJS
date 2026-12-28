# PowerDash Next.js Portfolio

نسخه قابل اجرا و قابل ویرایش داشبورد آموزشی Power BI با **Next.js + TypeScript**.

## اجرای پروژه در VS Code

```bash
npm install
npm run dev
```

سپس مرورگر را روی `http://localhost:3000` باز کنید.

## ساخت نسخه production

```bash
npm run build
npm start
```

## قرار دادن روی GitHub

```bash
git init
git add .
git commit -m "Create PowerDash Next.js dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## ساختار پروژه

- `app/page.tsx`: رابط داشبورد و تعاملات اصلی
- `app/globals.css`: طراحی فارسی RTL، کارت‌ها، نمودارها و responsive layout
- `app/layout.tsx`: متادیتا و تنظیمات زبان صفحه
- `package.json`: وابستگی‌ها و اسکریپت‌های اجرای پروژه

## نکته درباره داده‌ها

اعداد این پروژه نمونه و ساختگی هستند و از سناریوی داشبورد فاکتور/فروش قبلی گرفته شده‌اند. برای اتصال به داده واقعی می‌توانید بعداً API، فایل Excel/CSV یا دیتابیس اضافه کنید.
