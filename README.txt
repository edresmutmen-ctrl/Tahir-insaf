طاهر انصاف - د حوالو اپلیکیشن (Tahir Insaf Hawala App)
==================================================

په دې ZIP کڅوړه کې د اپلیکیشن ټول بشپړ فایلونه چمتو شوي دي:
1. index.html      -> د اپلیکیشن اصلي مخ او ټولې برخې
2. manifest.json   -> د Android او iOS نصبولو (PWA) تنظیمات
3. sw.js           -> آفلاین کار کولو فایل (Service Worker)
4. icon-512.png    -> د اپلیکیشن لوګو / آیکون
5. capacitor.config.json -> د Android APK جوړولو تنظیمات

د کارولو لارښود:
- اصلي مدیر جی میل: admin@gmail.com
- اصلي پاسورډ: 1234

د Android APK جوړولو دوه اسانه لارې:
الف) مستقیم د موبایل براوزر (PWA):
   دا فولډر په Netlify یا GitHub Pages کې اپلوډ کړئ، بیا یې په موبایل Chrome کې خلاص کړئ او پر "Add to Home Screen / Install App" کلیک وکړئ؛ سمدلاسه به ستاسو په موبایل کې د اصلي اپلیکیشن په بڼه نصب شي.

ب) د Android Studio یا PWABuilder له لارې APK جوړول:
   1. دا فولډر آنلاین کړئ او لینک یې په PWABuilder.com کې ورکړئ ترڅو مستقیم Android APK درته جوړ کړي.
   2. یا د Capacitor له لارې:
      npm init -y
      npm install @capacitor/core @capacitor/cli @capacitor/android
      npx cap add android
      (فایلونه په www فولډر کې واچوئ)
      npx cap sync
      npx cap open android
