طاهر انصاف — د حوالو اپلیکیشن (PWA + Firebase)

مهم: دا د اپلیکیشن سرچینه ده، لا ستا Netlify سایټ ته نه ده پورته شوې. د ټیم فیچر د فعالېدو لپاره لاندې ترتیب حتمي دی.

1) ټول فایلونه په ZIP کې دي. Netlify Drop ته ټول ZIP مه اپلوډوه تر څو د zip د دننه فایلونو فولډر سم نه وي؛ ZIP extract کړه او د همدې فولډر فایلونه Netlify Drop ته پورته کړه.
2) Firebase Firebase Authentication > Sign-in method کې Email/Password فعال کړه. د Authentication Settings > Authorized domains کې د Netlify domain اضافه/تایید کړه. Phone provider نور اړتیا نه لري.
3) لومړی مدیر د Gmail او لږ تر لږه ۶ تورو پاسورډ په وسیله نوی حساب جوړ کړي. د app.js په سر کې ADMIN_UID تش دی. د لومړي مدیر UID د Firebase Authentication > Users څخه کاپي کړه او په app.js کې ADMIN_UID ته یې ولیکه، بیا یې Netlify ته بیا پورته کړه.
4) د firestore.rules فایل کې PASTE_ADMIN_UID_HERE د هماغه مدیر UID سره بدل کړه، بیا Firebase > Firestore > Rules کې ټول Rules متن Paste او Publish کړه.
5) بیا مدیر اپ ته ننوځي. نور کارکوونکي به لومړی Login کوي، خو تر منظوري مخکې نه شي داخلېدای. مدیر د کارکوونکو ټب کې هغوی منظوروي.
6) د دفتر ټیلیفون نمبر په Settings کې یو ځل ثبتېږي. د لومړي ثبت لپاره مدیر ته اړتیا ده. د ثبت وروسته په رسیدونو کې ښکاري.

د اپ مهمې ځانګړنې:
- د دفتر نمبر یو ځل ثبت او په رسیدونو کې اتومات ښودل
- Gmail/Password login
- د مدیر له خوا د کارکوونکو منظوري
- ګډ آنلاین Firestore حوالې او realtime list
- د ټولو کارکوونکو لپاره transaction-based مسلسل نمبر
- USD/EUR/AFN، د افغانستان ۳۴ ولایتونه
- رسید شریکول او چاپ
- د موبایل PWA نصب

امنیتي یادونه:
د Rules فایل کې د مدیر UID باید بدل شي. تر هغه مخکې د production لپاره Rules مه Publish کوئ. د Firestore counters write rules دلته د approved کارکوونکو لپاره ساده شوي؛ د لا قوي تولیدي امنیت لپاره Cloud Function یا server-side transaction مناسب دی. Firebase SMS په نوي پروژه کې ښايي د ورځې محدود کوټه ولري؛ د Firebase Console د SMS quota/billing شرطونه وګورئ.
