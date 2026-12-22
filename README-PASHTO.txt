طاهر انصاف — نوې نسخه

دا ZIP د GitHub Pages لپاره جوړ شوی.

۱) د GitHub په ریپو کې زاړه فایلونه مه ګډوئ؛ نوی خالي ریپو جوړول غوره دي.
۲) دا فایلونه د ریپو اصلي (root) برخه کې پورته کړئ:
   index.html, app.js, style.css, firestore.rules, manifest.webmanifest, sw.js
۳) Firebase Console > Authentication > Sign-in method کې Google فعال کړئ.
۴) Authentication > Settings > Authorized domains کې د نوي GitHub Pages ډومېن اضافه کړئ.
۵) Firestore Database > Rules ته لاړ شئ، د firestore.rules متن هلته واچوئ او Publish وکړئ.
۶) د GitHub ریپو Settings > Pages کې Deploy from branch او main / root وټاکئ.

مهم:
- دا نسخه د Google ننوتل کاروي او د Firebase Local persistence تنظیموي.
- Firebase project په app.js کې د موجوده hawala1app پروژې تنظیمات کاروي.
- ټول ننوتلي کارکوونکي ګډې حوالې لوستلای، ثبتولای، بدلولای او ړنګولای شي.
- تر Firebase Rules د Publish او Google Authorized Domain له تنظیم وروسته یې وازمویئ.
- د ویب پاڼې کوډ یوازې د اپلیکیشن لومړنۍ نسخه ده؛ د GitHub Pages پر ځای دلته په ZIP کې فایلونه جوړ شوي، په ریپو کې په اتومات ډول نه دي پورته شوي.
- د حقیقي پیسو/دفتر لپاره تر استعمال مخکې د معلوماتو د بیک اپ او امنیت جدي ازموینه وکړئ.
