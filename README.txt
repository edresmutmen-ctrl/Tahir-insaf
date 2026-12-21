طاهر انصاف — د حوالو دفتر (Gmail ګډ آنلاین نسخه)

په ZIP کې موجود فایلونه د ویب‌سایټ د اصلي فولډر لپاره دي. د ZIP له Extract کولو وروسته د tahir_work دننه فایلونه د Netlify/GitHub د اصلي root فولډر ته پورته کړئ؛ index.html باید په root کې وي.

فایلونه:
- index.html: د اپلیکیشن اصلي مخ او منطق
- manifest.webmanifest، sw.js، icon.svg: د موبایل PWA برخې
- firestore.rules: د Firebase امنیتي قواعد

ځانګړتیاوې:
1) یوازې د Google/Gmail له لارې ننوتل؛ جلا پاسورډ نشته. په Android کې د Google ننوتلو لپاره redirect کارول کېږي.
2) هر Gmail کاروونکی په لومړي ننوتلو کې حساب جوړوي او ګډ سیستم ته داخلیږي.
3) ټول ننوتلي کاروونکي ګډ حوالې ویني او نوې حواله ثبتوي.
4) هر کارکوونکی خپلې حوالې سمولای شي؛ مدیر د ټولو حوالو سمون او حذف کولای شي.
5) حواله نمبر په اتومات ډول مسلسل جوړېږي؛ د سمون پر مهال یې بدلولای شئ، او تکراري نمبر نه منل کېږي.
6) دفتر نمبر د اپ په سر کې ښکاري؛ یوازې مدیر یې بدلولای شي.
7) یوازې د یورو مجموعه ښودل کېږي: د یورو مبلغ + د یورو کمېشن. د ډالرو او افغانیو مجموعې نه ښودل کېږي.
8) د لېږونکي، اخیستونکي، ټیلیفون، نېټې، ولایت او اسعارو معلومات ثبتېږي.
9) د حوالو لټون، شریکول او چاپ شته.
10) په Android او iPhone کې د ملاتړ شوي براوزر له لارې نصبېدونکی PWA دی؛ Play Store APK نه دی.

Firebase پروژه:
- projectId: hawala1app
- Firebase Console > Authentication > Sign-in method کې Google فعال کړئ.
- Authentication > Settings > Authorized domains کې د Netlify/GitHub Pages خپل domain اضافه کړئ.
- Firestore Database > Rules کې د دې ZIP د firestore.rules ټول متن خپور کړئ.
- د لومړي مدیر Gmail: Saifullahsafi788@gmail.com
- د پخواني مدیر UID هم د ملاتړ لپاره ساتل شوی.

د خپرولو مهم ګامونه:
1. ZIP Extract کړئ.
2. د tahir_work فولډر دننه ټول فایلونه د Netlify د deploy اصلي فولډر ته پورته کړئ. index.html باید د اصلي فولډر په سر کې وي، نه په بل فرعي فولډر کې.
3. په Firebase Authentication کې Google provider فعال کړئ.
4. د خپل Netlify ویب‌سایټ domain د Authorized domains لست ته اضافه کړئ.
5. Firestore rules خپاره کړئ.
6. ویب‌سایټ په Chrome کې خلاص کړئ او د Gmail له لارې ننوتل وازمویئ.

یادونه: که Google ننوتل لا هم کار ونه کړي، عموماً Google provider، Authorized domain، یا د Firebase Hosting/Auth تنظیمات نیمګړي وي. د دې ZIP جوړول په خپله د Firebase Console تنظیمات نه بدلوي.

د پخوانیو حوالو او counters ټولګې مه حذفوئ؛ زاړه معلومات به پاتې شي.
