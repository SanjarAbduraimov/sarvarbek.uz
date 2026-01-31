# Dr. Sarvarbek - Pediatrician Landing Page

Zamonaviy, ishonchli va quvnoq shaxsiy landing page erkak bolalar shifokori uchun.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** - Styling
- **Framer Motion** - Animatsiyalar
- **Lucide React** - Ikonkalar
- **i18n** - O'zbek va Rus tillari qo'llab-quvvatlash

## O'rnatish

```bash
npm install
```

## Ishga tushirish

Development server:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## Telegram Bot Integration

Formadan kelgan ma'lumotlarni Telegram orqali qabul qilish uchun:

1. `.env.local` faylini yarating va quyidagi o'zgaruvchilarni qo'shing:
   ```
   NEXT_PUBLIC_TELEGRAM_BOT_TOKEN=your_bot_token_here
   NEXT_PUBLIC_TELEGRAM_CHAT_ID=your_chat_id_here
   ```

2. Telegram Bot Token olish uchun [@BotFather](https://t.me/botfather) ga murojaat qiling
3. Chat ID ni olish uchun [@userinfobot](https://t.me/userinfobot) yoki o'zingizning botingiz orqali oling

## Xususiyatlar

- ✅ Responsive dizayn (Mobile-first)
- ✅ Ikkita til qo'llab-quvvatlash (O'zbek/Rus)
- ✅ Smooth animatsiyalar
- ✅ Telegram Bot integratsiyasi
- ✅ Sticky call button (mobil uchun)
- ✅ Interaktiv xarita
- ✅ Reviews carousel
- ✅ Booking form

## Dizayn Ranglar

- **Primary Blue**: #A2D2FF
- **Primary Pink**: #FFC8DD
- **Primary Green**: #7FB069

## Struktura

```
├── app/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
│   ├── Header.js
│   ├── Hero.js
│   ├── TrustSection.js
│   ├── Services.js
│   ├── BlogSection.js
│   ├── Reviews.js
│   ├── BookingForm.js
│   ├── Location.js
│   ├── Footer.js
│   └── StickyCallButton.js
├── contexts/
│   └── LanguageContext.js
├── lib/
│   ├── i18n.js
│   └── utils.js
└── package.json
```

