طاهر انصاف — د حوالو دفتر

دا ZIP د GitHub Pages لپاره د اپلیکیشن فایلونه لري. ټول فایلونه د ZIP په اصلي (root) برخه کې دي:
- index.html: اصلي اپلیکیشن
- firestore.rules: د ګډ Firestore ډیټابېس قواعد
- manifest.webmanifest، sw.js، icon.svg: د موبایل PWA فایلونه

د GitHub اپلوډ:
1) ZIP په موبایل یا کمپیوټر کې Extract کړئ.
2) د ZIP دننه ټول فایلونه وټاکئ (نه خپله فولډر) او GitHub ریپو ته یې Upload کړئ:
   https://github.com/edresmutmen-ctrl/Tahir-insaf/upload/main
3) Commit changes وکړئ. نوی index.html به د پخواني index.html ځای ونیسي.
4) په Firebase Console کې Firestore Database > Rules ته لاړ شئ؛ د firestore.rules ټول متن Paste او Publish کړئ.
5) Firebase Authentication کې Google provider فعال او edresmutmen-ctrl.github.io د Authorized domains په لېست کې وساتئ.

مهم: د کارکوونکو ګډ معلومات په Firebase Firestore کې ساتل کېږي؛ د قواعدو Publish کول ضروري دي. GitHub Pages یوازې ویب پاڼه کوربه کوي.
