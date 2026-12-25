# Portfolio — Hussien Habeeb

Next.js (App Router) · React · TypeScript · Tailwind CSS · GSAP ScrollTrigger · Lenis · Motion · shadcn/ui

## التشغيل
محتاج Node.js 20.9 أو أحدث.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # نسخة الإنتاج

## تعديل المحتوى
كله في `lib/content.ts`: البيانات الشخصية، النبذة، الخبرة، المشاريع، التكنولوجيز، وخطوات العمل.

- **اللينكات:** حط GitHub وLinkedIn وX في `profile.links`، ولينكات كل مشروع في `demo` و`code`. أي لينك فاضي بيظهر كزرار "soon" مقفول.
- **مشروع جديد:** ضيف عنصر في `projects` وحط `cover.webp` و`1.webp` و`2.webp` و`preview.mp4` في `public/images/projects/<slug>/`.
- **مشروع خلص:** غيّر `status` من `"soon"` لـ `"done"` وغيّر صوره.
- **تكنولوجي جديدة:** ضيف اسمها في `stack`. لو محتاج لوجو، ضيفه في `scripts/build-icons.mjs` وشغّل `node scripts/build-icons.mjs`.

## الصور والفيديو
كلها مرسومة بالكود (`scripts/make_assets.py`، محتاج Python + Pillow + ffmpeg)، فمفيش مشكلة حقوق.
صور المشاريع رسومات توضيحية، استبدلها بـ screenshots حقيقية من شغلك.
لو عايز فيديو شارع حقيقي، حط فيديو royalty-free مكان `public/video/hero.mp4` (و`hero-poster.webp`).

## النشر على Vercel
1. ارفع المشروع على GitHub repository.
2. من vercel.com اختار **Add New → Project** واختار الـ repo، وبعدين **Deploy** (من غير أي إعدادات).
3. للدومين: **Settings → Domains**.

ملحوظة: رقم تليفونك وإيميلك هيبقوا ظاهرين للعامة بعد النشر.
