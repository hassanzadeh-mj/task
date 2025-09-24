# پروژه لیست ارزهای دیجیتال

این پروژه یک اپلیکیشن Next.js است که لیست ارزهای دیجیتال را از API CoinMarketCap دریافت و نمایش می‌دهد.

## ویژگی‌ها

- نمایش لیست ارزهای دیجیتال با pagination
- کش کردن داده‌ها با IndexedDB
- استفاده از React Query برای مدیریت state
- رابط کاربری responsive با Tailwind CSS
- پشتیبانی از RTL (راست به چپ)

## تکنولوژی‌های استفاده شده

- **Next.js 15** - فریمورک React
- **React Query** - مدیریت state و cache
- **Tailwind CSS** - استایل‌دهی
- **TypeScript** - تایپ‌گذاری
- **Axios** - درخواست‌های HTTP
- **IndexedDB** - کش محلی

## نصب و راه‌اندازی

ابتدا dependencies را نصب کنید:

```bash
npm install
```

سپس سرور development را اجرا کنید:

```bash
npm run dev
```

اپلیکیشن در [http://localhost:3000](http://localhost:3000) در دسترس خواهد بود.

## ساختار پروژه

```
src/
├── app/                    # صفحات Next.js
├── components/             # کامپوننت‌های React
├── lib/
│   └── crypto/            # منطق مربوط به کریپتو
│       ├── api/           # API calls و hooks
│       └── types/         # TypeScript types
└── shared/                # فایل‌های مشترک
    ├── api/               # تنظیمات Axios
    ├── styles/            # استایل‌های CSS
    └── utils/             # utility functions
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
