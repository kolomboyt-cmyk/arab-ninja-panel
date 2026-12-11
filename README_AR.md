# ARAB NINJA — نشر مجاني مبدئي
## الموجود
- واجهة عربية متجاوبة وخلفية Node.js/Express.
- `/api/health` لفحص الخلفية.
- `/api/nitrado/service` لمحاولة قراءة سجل الخدمة فقط؛ لا يغيّر إعدادات السيرفر.

## النشر من هاتف Android
1. فك ضغط الملف.
2. أنشئ مستودع GitHub خاصًا من المتصفح وارفع الملفات ومجلد `public`.
3. افتح Render وسجّل الدخول عبر GitHub.
4. اختر New → Web Service واربط المستودع.
5. Build Command: `npm install`
6. Start Command: `npm start`
7. اختر Free إن كان متاحًا، ثم Deploy.
8. افتح `https://اسم-الخدمة.onrender.com/api/health` وتأكد من `ok: true`.

## إعداد السر
بعد تجهيز بيانات API الصحيحة والصلاحيات المناسبة، افتح Render → الخدمة → Environment وأضف `NITRADO_TOKEN` كقيمة سرية و`NITRADO_SERVICE_ID` بمعرّف الخدمة. لا تضع الرمز في HTML أو GitHub أو المحادثات. اختبر القراءة فقط أولًا.

الخطة المجانية لها حدود وقد تدخل الخدمة في وضع السكون. لا تعتمد عليها لتشغيل دائم. احتفظ بنسخة احتياطية من إعدادات ARK.
