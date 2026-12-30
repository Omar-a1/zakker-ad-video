# إعلان ذكّر الترويجي (Zakker Ad Video)

إعلان موشن جرافيك احترافي لموقع **ذكّر** (`zakkerr.vercel.app`) مبني باستخدام **Remotion** بالمقاس العمودي **1080×1920 (9:16)**، مدة **30 ثانية (900 إطار @ 30fps)**.

## التشغيل

```bash
npm install
```

### المعاينة الحية
```bash
npx remotion preview src/ad-video/index.ts
```

### التصدير إلى MP4
```bash
npx remotion render src/ad-video/index.ts ZakkerAd out/zakker-ad.mp4
```

## ملاحظة حول الخطوط
خطوط `Thmanyah` تُحمَّل عبر CDN داخل `src/ad-video/fonts.css` مع `Amiri` و `Cairo` من Google Fonts كـ fallback، لذا يُنصح بوجود اتصال بالإنترنت أثناء الرندر.
