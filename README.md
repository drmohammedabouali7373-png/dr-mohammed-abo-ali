# dr-mohammed-abo-ali

الموقع الرسمي للدكتور محمد أبو علي — معلم قرآن كريم بالتجويد والتفسير والقراءات، مجاز بالقراءات العشر والمتون العلمية.

Official website of Dr. Mohammed Abu Ali — Qur'an teacher (tajweed, tafsir and the ten qira'at).

## ما في المستودع

| المسار | الوظيفة |
| --- | --- |
| `index.html` | الصفحة الوحيدة، عربية واتجاهها من اليمين إلى اليسار (`lang="ar" dir="rtl"`)، وفيها بيانات schema.org للشخص والخدمة. |
| `assets/css/style.css` | كل الأنماط، والخطوط مضمّنة في أوّله بـ `@font-face`. |
| `assets/fonts/` | خطّا Noto Naskh Arabic و Noto Kufi Arabic مستضافان محليًّا (لا طلبات على خدمات خارجية). |
| `assets/img/` | الأيقونة وصورة المشاركة `og-image.png` (1200×630). |
| `sitemap.xml` | خريطة الموقع. |
| `robots.txt` | تعليمات الزحف، وفيها مسار خريطة الموقع. |
| `.nojekyll` | يمنع معالجة Jekyll للملفات على GitHub Pages. |

## النشر على GitHub Pages

1. Settings → Pages.
2. Source: **Deploy from a branch**، والفرع `main`، والمجلد `/ (root)`.
3. Save. يظهر الموقع بعد دقيقة أو دقيقتين على:
   `https://drmohammedabouali7373-png.github.io/dr-mohammed-abo-ali/`

## قبل النشر

- إضافة الصورة الشخصية مكان الموضع المؤقت في أعلى الصفحة (`portrait-frame`).
- إضافة اسم المجيز وتاريخ الإجازة في قسم «الإجازة العلمية»، أو حذف السطر المؤقت.
- لو وصل رابط يوتيوب: يُضاف كزر رابع في قائمة `socials` داخل قسم «تواصل» (الموضع معلَّم بتعليق PLACEHOLDER في `index.html`)، ويُضاف إلى `sameAs` في بيانات schema.org.
- لو أُضيف نطاق خاص (Custom domain): استبدال `https://drmohammedabouali7373-png.github.io/dr-mohammed-abo-ali/` في `index.html` و`sitemap.xml` و`robots.txt`، وإضافة ملف `CNAME`.

## تعديل الهوية

الألوان والخطوط كلها متغيّرات في أوّل `:root` داخل `assets/css/style.css`. الأقسام في `index.html` مستقلة بعضها عن بعض، فيمكن حذف قسم أو إضافة آخر دون لمس الباقي.
