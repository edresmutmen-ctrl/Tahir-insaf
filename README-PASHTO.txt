طاهر انصاف – د حوالو دفتر

دا نسخه د موبایل لپاره نوې څو-صفحې بڼه لري:
- کور / ډشبورډ
- نوې حواله
- ټولې حوالې
- احصائیه
- د ټیم غړي
- پروفایل

د لاندې مېنو هره برخه خپل ځانګړی رنګ لري. د حوالو د ثبت، لټون، سمون، حذف، شریکولو او چاپ اصلي کړنې ساتل شوې دي.

د نصب او نشرولو لار:
1) ZIP خلاص کړئ.
2) ټول فایلونه د GitHub د Tahir-insaf ریپو main branch په root کې پورته کړئ.
3) GitHub Pages د main / root څخه فعال وساتئ.
4) Firebase Console کې Authentication > Sign-in method کې Google فعال کړئ.
5) Authentication > Settings > Authorized domains کې edresmutmen-ctrl.github.io اضافه کړئ.
6) Firestore Database > Rules کې د دې پروژې firestore.rules قواعد خپاره کړئ.

مهم:
- دا پروژه د hawala1app Firebase web config کاروي. د نشرولو مخکې په app.js کې config د خپل Firebase Web App له اصلي config سره پرتله کړئ.
- Google/Gmail یوازې د ننوتلو هویت دی؛ حوالې په Firestore cloud کې ساتل کېږي.
- د ټیم پاڼه د Firestore users ټول اسناد لولي؛ د کارکوونکو د لېست لپاره د users د لوستلو اجازه اړینه ده.
- د دې ZIP د فایلونو جوړښت او JavaScript syntax کتل شوي؛ خو Google login، د Firebase ژوندۍ اړیکه او د څو حسابونو ترمنځ همغږي په ژوندۍ ویبپاڼه کې نه دي ازمویل شوي.
- هر څوک چې د Google له لارې ننوتلی وي، د موجودو rules له مخې د حوالو د لوستلو، جوړولو، سمولو او حذف اجازه لري. یوازې باوري کارکوونکي شریک کړئ.
