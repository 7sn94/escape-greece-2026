// ESCAPE — AL SHAER FAMILY — GREECE WINTER EXPERIENCE : all static data
const AREAS={ch:'خلكيدا وإيفيا',tr:'تريكالا وميتيورا',at:'أثينا',ar:'أراخوفا وبارناسوس'};
const HALA={E:'ممتاز لهالة',A:'مناسب',S:'مع إشراف',W:'حسب الطقس',N:'غير مناسب لعمر ٦'};
const TAGS={x:'كريسماس',k:'أطفال',i:'داخلي',s:'ثلج',h:'تسوق',f:'مجاني'};
// trip days: [from,to,area]
const LEGS=[['2026-12-15','2026-12-21','ch'],['2026-12-22','2026-12-24','tr'],['2026-12-25','2026-12-29','at'],['2026-12-30','2027-01-02','ar']];
const LOCS=[
 {k:'chalkida',ar:'خلكيدا',lat:38.4636,lon:23.5970},
 {k:'steni',ar:'ستيني (الجبل)',lat:38.5833,lon:23.8167},
 {k:'elati',ar:'إيلاتي (الجبل)',lat:39.5022,lon:21.5383},
 {k:'trikala',ar:'تريكالا',lat:39.5555,lon:21.7684},
 {k:'kalambaka',ar:'كالامباكا / ميتيورا',lat:39.7054,lon:21.6307},
 {k:'athens',ar:'أثينا',lat:37.9838,lon:23.7275},
 {k:'arachova',ar:'أراخوفا',lat:38.4798,lon:22.5864},
 {k:'parnassos',ar:'بارناسوس (كيلاريا)',lat:38.5547,lon:22.6100}]; // ponytail: parnassos elevation left to Open-Meteo DEM
const AREALOC={ch:'chalkida',tr:'trikala',at:'athens',ar:'arachova'};
const DAYLOC={'2026-12-18':'steni','2026-12-24':'elati','2026-12-23':'kalambaka','2027-01-01':'parnassos','2026-12-31':'arachova'};
// places: id,en,ar,area,town,desc,tags(x k i s h f ; indoor via io),io(i/o/b),hala,wiki
const P=[
[1,'Chalkida Waterfront','واجهة خلكيدا البحرية','ch','Chalkida','ممشى على البحر مع مقاهي ومطاعم أسماك، حلو للمشي مساءً.','f','o','A','Chalcis'],
[2,'Old Evripos Bridge','جسر يوريبوس القديم','ch','Chalkida','جسر متحرك مشهور، والتيار يغيّر اتجاهه كل شوي. فرجة حلوة لهالة.','f k','o','A','Euripus_Strait'],
[3,'Karababa Castle','قلعة كاراباباس','ch','Chalkida','قلعة قديمة على تلة تطل على المدينة والبحر.','','o','S',null],
[4,'Steni Dirfyos','ستيني ديرفيوس','ch','Steni, Evia','قرية جبلية خضراء على جبل ديرفيس، جو بارد ومطاعم تقليدية.','','o','W','Steni,_Euboea'],
[5,'Eretria','إريتريا','ch','Eretria, Evia','بلدة ساحلية فيها آثار قديمة وكورنيش هادي.','f','o','A','Eretria'],
[6,'Nea Artaki','نيا أرتاكي','ch','Nea Artaki, Evia','بلدة ساحلية قريبة من خلكيدا، كورنيش ومحلات ومقاهي.','h f','b','A','Nea_Artaki'],
[7,'Prokopi','بروكوبي','ch','Prokopi, Evia','قرية في إيفيا معروفة بكنيسة القديس يوحنا الروسي.','','b','A',null],
[8,'Limni Evia','ليمني','ch','Limni, Evia','قرية صيادين على البحر، مناسبة للغداء والتصوير.','f','o','A','Limni,_Euboea'],
[9,'Loutra Edipsou','لوترا إديبسو','ch','Edipsos, Evia','منتجع ينابيع حارّة معدنية معروف من القدم.','','b','S','Edipsos'],
[10,'Drymonas Waterfalls','شلالات دريمونا','ch','Drymonas, Evia','شلالات بالغابة شمال إيفيا. الطريق ممكن يكون زلق بالشتاء.','','o','W',null],
[11,'Kymi','كيمي','ch','Kymi, Evia','بلدة على الجهة الشرقية لإيفيا، ميناء وإطلالات.','','o','A','Kymi,_Greece'],
[12,'Amarynthos','أمارينثوس','ch','Amarynthos, Evia','قرية ساحلية صغيرة قرب إريتريا.','f','o','A','Amarynthos'],
[13,'Mill of the Elves (Mylos ton Xotikon)','مطحنة الجنيات','tr','Trikala','عالم كريسماس للأطفال في تريكالا: أضواء وفعاليات وأجواء سحرية.','x k','b','E',null],
[14,'Meteora','ميتيورا','tr','Kalambaka','أديرة فوق صخور عملاقة، من أشهر مواقع اليونان.','','o','W','Meteora'],
[15,'Kastraki Village','قرية كاستراكي','tr','Kastraki, Kalambaka','قرية تحت صخور ميتيورا مباشرة، إطلالات ومطاعم.','f','o','A','Kastraki,_Trikala'],
[16,'Paleokarya Waterfall and Stone Bridge','شلال وجسر باليوكاريا الحجري','tr','Paleokarya, Trikala','شلال وجسر حجري قديم وسط الطبيعة.','f','o','W',null],
[17,'Pyli Stone Bridge (Porta Panagia area)','جسر بيلي الحجري','tr','Pyli, Trikala','من أقدم الجسور الحجرية، وقريب منه كنيسة بورتا بانايا.','f','o','A','Porta_Panagia'],
[18,'Elati Village','قرية إيلاتي','tr','Elati, Trikala','قرية جبلية بين الغابات، جو بارد وأحياناً ثلج.','s','o','W','Elati,_Trikala'],
[19,'Pertouli Meadows','مروج بيرتولي','tr','Pertouli, Trikala','مروج وغابات مرتفعة، وممكن ثلج بالشتاء.','s','o','W','Pertouli'],
[20,'Lithaios River and Central Bridge','نهر ليثايوس والجسر المركزي','tr','Trikala','ممشى على النهر وسط المدينة مع مقاهي.','f','o','A',null],
[21,'Varousi Old Town','حي فاروسي القديم','tr','Trikala','حي قديم ببيوت تقليدية وأزقة وكافيهات.','f','o','A',null],
[22,'Natural History Museum of Meteora and Mushroom Museum','متحف التاريخ الطبيعي في ميتيورا ومتحف الفطر','tr','Kalambaka','متحف داخلي، خيار زين لو الجو ماطر.','k','i','A',null],
[23,'Syntagma Square','ميدان سينتاغما','at','Athens','قلب أثينا: البرلمان وتبديل الحرس وأجواء الكريسماس.','x f','o','A','Syntagma_Square'],
[24,'Monastiraki Square','ميدان مونستيراكي','at','Athens','سوق شعبي وهدايا ومطاعم، وإطلالة على الأكروبوليس.','h f','o','A','Monastiraki'],
[25,'Plaka','بلاكا','at','Athens','أزقة قديمة تحت الأكروبوليس، محلات ومقاهي.','h x f','o','A','Plaka'],
[26,'Acropolis and Parthenon','الأكروبوليس والبارثينون','at','Athens','أهم موقع أثري بأثينا. يسكّر 25 و26 ديسمبر (تأكد قبل).','','o','W','Acropolis_of_Athens'],
[27,'Mount Lycabettus','جبل ليكابيتوس','at','Athens','أعلى نقطة بأثينا، إطلالة حلوة وقت الغروب.','f','o','W','Lycabettus'],
[28,'Piraeus Mikrolimano','ميكروليمانو','at','Piraeus, Athens','مرسى صغير بمطاعم أسماك على البحر.','','o','A',null],
[29,'Glyfada','غليفادا','at','Glyfada, Athens','منطقة ساحلية فيها محلات ومقاهي.','h','o','A','Glyfada'],
[30,'Little Kook','ليتل كوك','at','Psyrri, Athens','كافيه خيالي بديكور كريسماس، حلويات وكيك.','x k','i','E',null],
[31,'The Christmas Factory (Technopolis)','مصنع الكريسماس (تكنوبوليس)','at','Technopolis, Gazi, Athens','فعالية كريسماس كبيرة للأطفال، من ٢١ نوفمبر ٢٠٢٦ إلى ٦ يناير ٢٠٢٧.','x k','b','E',null],
[32,'XPLORE Entertainment Center (Golden Hall)','إكسبلور (غولدن هول)','at','Golden Hall, Maroussi, Athens','مركز ترفيه عائلي داخل المول.','k','i','E',null],
[33,'Museum of Illusions Athens','متحف الأوهام أثينا','at','Athens','متحف داخلي تفاعلي وتصوير ممتع.','k','i','A',null],
[34,'Attica Zoological Park','حديقة حيوان أتيكا','at','Spata, Athens','حديقة حيوان كبيرة، يحتاج وقت ومشي.','k','o','W','Attica_Zoological_Park'],
[35,'Stavros Niarchos Foundation Cultural Center','مركز ستافروس نياركوس الثقافي','at','Kallithea, Athens','حديقة كبيرة ومساحات للعب مع إطلالة على البحر.','f','b','A','Stavros_Niarchos_Foundation_Cultural_Center'],
[36,'Designer Outlet Athens','ديزاينر آوتلت أثينا','at','Spata, Athens','تسوق ماركات بأسعار مخفضة، فيه ماركات أطفال.','h k','b','A',null],
[37,'Smart Park','سمارت بارك','at','Spata, Athens','مجمع تسوق وترفيه (تفاصيله تتأكد قبل).','h k','b','A',null],
[38,'Golden Hall','غولدن هول','at','Maroussi, Athens','مول كبير داخلي.','h k','i','A',null],
[39,'The Mall Athens','ذا مول أثينا','at','Maroussi, Athens','مول كبير داخلي.','h','i','A','The_Mall_Athens'],
[40,'Ermou Street','شارع إرمو','at','Athens','شارع التسوق الرئيسي وسط أثينا.','h x f','o','A','Ermou_Street'],
[41,'Attica Department Store City Link','أتيكا سيتي لينك','at','Athens','متجر متعدد الأقسام وسط أثينا.','h','i','A',null],
[42,'Arachova Village','قرية أراخوفا','ar','Arachova','قرية جبلية مشهورة بالشتاء: محلات تقليدية وأجواء ثلج.','s h f','o','A','Arachova'],
[43,'Arachova Clock Tower','برج ساعة أراخوفا','ar','Arachova','معلم صغير بقلب القرية، مناسب للصور.','f','o','A',null],
[44,'Parnassos Ski Center','مركز بارناسوس للتزلج','ar','Parnassos Ski Center, Kellaria','تزلج وثلج ومدرسة تزلج للأطفال. يعتمد على الثلج والرياح.','k s','o','W',null],
[45,'Livadi Parnassos','ليفادي بارناسوس','ar','Livadi, Arachova','هضبة جبلية قريبة من المنتجع: ثلج ومطاعم.','k s f','o','W',null],
[46,'ATV and Buggy Experience','تجربة ATV وباجي','ar','Arachova, Parnassos','نشاط مغامرات. ما نفترض إنه مناسب لهالة (٦ سنوات).','','o','N',null],
[47,'Agoriani (Eptalofos)','أغورياني (إبتالوفوس)','ar','Agoriani, Fokida','قرية جبلية هادية.','f','o','A',null],
[48,'Agoriani Waterfall','شلال أغورياني','ar','Agoriani, Fokida','شلال طبيعي، الطريق ممكن يكون مبلل.','f','o','W',null],
[49,'Krya Springs Livadeia','ينابيع كريا ليفاديا','ar','Livadeia','منطقة ينابيع ومشي وسط ليفاديا.','f k','o','A',null],
[50,'Galaxidi','غالاكسيدي','ar','Galaxidi','بلدة بحرية قديمة بميناء جميل.','f','o','A','Galaxidi']
].map(r=>({id:r[0],en:r[1],ar:r[2],area:r[3],town:r[4],d:r[5],tags:r[6].split(' ').filter(Boolean).concat(r[7]=='i'?['i']:[]),io:r[7],hala:r[8],wiki:r[9]}));
// COORDS-BEGIN (generated by tools/geocode.py: Wikipedia/Nominatim, bbox-checked; missing id = no marker)
const COORDS={1:[38.4625,23.595],2:[38.46278,23.58944],3:[38.46517,23.58437],4:[38.58333,23.81667],5:[38.39806,23.79056],6:[38.51667,23.63333],7:[38.73498,23.49281],8:[38.76667,23.31667],9:[38.86667,23.05],10:[38.8723,23.29355],11:[38.63333,24.1],12:[38.387,23.9091],14:[39.71417,21.63111],15:[39.71683,21.6202],16:[39.4219,21.51316],17:[39.45993,21.60984],18:[39.50222,21.53833],19:[39.53333,21.46667],20:[39.58761,21.76223],22:[39.70167,21.63069],23:[37.97556,23.73472],24:[37.97639,23.72361],25:[37.97222,23.73056],26:[37.97167,23.72611],27:[37.97778,23.74167],28:[37.93737,23.66025],29:[37.86667,23.75],30:[37.97769,23.72449],31:[37.97794,23.71364],32:[38.03415,23.79225],33:[37.97682,23.72276],34:[37.98124,23.90738],35:[37.93972,23.69167],36:[37.98611,23.90997],37:[37.9845,23.91307],38:[38.03415,23.79225],39:[38.0446,23.79048],40:[37.97664,23.72572],41:[37.97756,23.73494],42:[38.48333,22.58333],43:[38.48013,22.58614],44:[38.55647,22.59335],45:[38.52353,22.5494],46:[38.52353,22.5494],47:[38.59636,22.49426],48:[38.59636,22.49426],50:[38.37667,22.38361]};
// COORDS-END
// verified prices only (EUR)
const PRICE={
 31:{eur:10,note:'دخول عام للشخص من ٢٣ ديسمبر إلى ٦ يناير. مجاني لين ٣ سنوات',src:'https://www.discovergreece.com/event/christmas-factory-2026'},
 26:{eur:30,note:'تذكرة كاملة (مخفّضة €15). مصادر متضاربة، تأكد من الموقع الرسمي',src:'https://www.athenstourism.org/acropolis-tickets/'},
 14:{eur:5,note:'لكل دير، كاش، الأطفال تحت ١٢ غالباً مجاناً',src:'https://visitmeteora.travel/faq/what-is-the-entrance-fee-for-the-monasteries-2/'}};
// extra kids pick (not counted in the 50)
const KIDS_EXTRA=[{id:'k1',en:'Playmobil FunPark Athens',ar:'بلايموبيل فن بارك أثينا',area:'at',town:'Kifisia, Athens',d:'مدينة ألعاب بلايموبيل داخلية وخارجية للأطفال في كيفيسيا. تأكد من المواعيد قبل.',tags:['k','i'],io:'b',hala:'E',wiki:null,src:'https://www.kidslovegreece.com/activity/playmobil-fun-park-athens/'}];
// shopping: id,pid(place id or null),en,ar,area,desc,what(only from official site),hours(as published; verified 2026-12-14),src,srcLabel,[lat,lon] (null pid only)
const OUTLETS=[
{id:'s1',pid:36,en:'Designer Outlet Athens',ar:'ديزاينر آوتلت أثينا (سباتا)',area:'at',town:'Spata, Athens',d:'أكبر آوتلت بأثينا قرب المطار، حوالي ٢٥ كم شرق وسط أثينا.',what:'أكثر من ١٠٠ ماركة مصممين حسب الموقع الرسمي، أقسام: نسائي، رجالي، أطفال، ومطاعم وكافيهات.',hours:'الإثنين–الجمعة ١٠:٠٠–٢١:٠٠، السبت ١٠:٠٠–٢٠:٠٠، الأحد ١٣/٢٠/٢٧ ديسمبر ١١:٠٠–٢٠:٠٠. مسكّر ٢٥ و٢٦ ديسمبر و١ يناير و٦ يناير (حسب الموقع الرسمي).',src:'https://designeroutletathens.gr/en',lab:'الموقع الرسمي'},
{id:'s2',pid:37,en:'Smart Park',ar:'سمارت بارك (سباتا)',area:'at',town:'Spata, Athens',d:'مجمع تسوق مفتوح وترفيه جنب سباتا (McArthurGlen Smart Park).',what:'',hours:'ساعات العمل غير مؤكدة: ما لقينا موقع رسمي. اتصل أو تأكد قبل الروحة (هاتف مذكور بالمصدر +30 210 663 5982).',src:'https://www.thisisathens.org/shopping/mcarthur-glen-smart-park',lab:'This is Athens (مصدر سياحي)'},
{id:'s3',pid:38,en:'Golden Hall',ar:'غولدن هول (ماروسي)',area:'at',town:'Maroussi, Athens',d:'مول كبير داخلي وفيه إكسبلور ومتحف أولمبي ومطاعم.',what:'متاجر، كافيهات، مطاعم، XPLORE، المتحف الأولمبي.',hours:'المتاجر الإثنين–الجمعة ١٠:٠٠–٢١:٠٠، السبت ١٠:٠٠–٢٠:٠٠، الأحد ٢٠/٢٧ ديسمبر ١١:٠٠–٢٠:٠٠. مسكّر ٢٥ و٢٦ ديسمبر و١ و٢ يناير (حسب الموقع الرسمي).',src:'https://www.goldenhall.gr/',lab:'الموقع الرسمي'},
{id:'s4',pid:39,en:'The Mall Athens',ar:'ذا مول أثينا (ماروسي)',area:'at',town:'Maroussi, Athens',d:'مول كبير داخلي: متاجر وفود كورت وسينما.',what:'أقسام: نسائي، رجالي، أطفال، منزل وتقنية، فود وسينما (حسب الموقع الرسمي).',hours:'المتاجر الإثنين–الجمعة ١٠:٠٠–٢١:٠٠، السبت ١٠:٠٠–٢٠:٠٠، الأحد ٢٠/٢٧ ديسمبر ١١:٠٠–٢٠:٠٠؛ الفود كورت يومياً ٠٨:٣٠–٢٣:٠٠. مواعيد ٢٥/٢٦ ديسمبر و١ يناير غير مذكورة بالصفحة: تأكد.',src:'https://themallathens.gr/en',lab:'الموقع الرسمي'},
{id:'s5',pid:40,en:'Ermou Street',ar:'شارع إرمو',area:'at',town:'Athens',d:'شارع التسوق المشاة الرئيسي من سينتاغما لمونستيراكي، محلات عالمية.',what:'',hours:'كل محل له مواعيده؛ أغلبها مسكّرة ٢٥ و٢٦ ديسمبر و١ يناير.',src:'https://en.wikipedia.org/wiki/Ermou_Street',lab:'Wikipedia'},
{id:'s6',pid:29,en:'Glyfada shopping',ar:'تسوق غليفادا',area:'at',town:'Glyfada, Athens',d:'منطقة ساحلية فيها شوارع تسوق ومقاهي جنوب أثينا.',what:'',hours:'كل محل له مواعيده؛ تأكد من أيام الأعياد.',src:'https://en.wikipedia.org/wiki/Glyfada',lab:'Wikipedia'},
{id:'s7',pid:41,en:'Attica City Link',ar:'أتيكا سيتي لينك',area:'at',town:'Panepistimiou 9, Athens',d:'متجر متعدد الأقسام وسط أثينا قرب سينتاغما، فيه خدمة تاكس فري لغير الأوروبيين حسب مصدر سياحي.',what:'',hours:'المصادر متضاربة بالمواعيد (١٠–٢١ أو ٩–٢٢). تأكد قبل الروحة.',src:'https://www.thisisathens.org/shopping/attica-department-store',lab:'This is Athens (مصدر سياحي)'},
{id:'s8',pid:null,en:'Fashion City Outlet Larissa',ar:'فاشن سيتي آوتلت لاريسا',area:'tr',town:'Larissa',d:'الأقرب لمنطقة تريكالا: آوتلت في لاريسا (حوالي ٥٠ كم من تريكالا، تأكد من المسافة بالخريطة).',what:'أكثر من ٧٠ ماركة حسب الموقع الرسمي، مع مطاعم وأنشطة ترفيه.',hours:'الموقع الرسمي ما ينشر الساعات بالصفحة الرئيسية. فروع المحلات (PEPCO جدول يناير ٢٠٢٦، Mango) تذكر ١٠:٠٠–٢١:٠٠. تأكد من أعياد ديسمبر.',src:'https://www.fashioncityoutlet.gr/en/',lab:'الموقع الرسمي',lat:39.60724,lon:22.44167,io:'i',tags:['h'],hala:'A'}];
const OUTX=OUTLETS.filter(o=>!o.pid).map(o=>({id:o.id,en:o.en,ar:o.ar,area:o.area,town:o.town,d:o.d,tags:o.tags,io:o.io,hala:o.hala,wiki:null,lat:o.lat,lon:o.lon}));
const VAT={src:'https://www.athenstourism.org/tax-free-shopping-vat-refund-athens/',aade:'https://www.aade.gr/en/getting-vat-refund-greece',txt:'تاكس فري لغير المقيمين بالاتحاد الأوروبي (ينطبق على عائلتكم): حسب دليل Athens Tourism الحد الأدنى ٥٠ يورو بالفاتورة الواحدة. اطلب نموذج Tax Free من المحل (مو كل المحلات تشارك)، وختمه من الجمارك بآخر نقطة خروج من الاتحاد الأوروبي (مطار أثينا) قبل ما تسجل الشنط. المدة: ٣ شهور من شهر الإصدار. المصدر دليل سياحي، وصفحة AADE الرسمية تغطي استرداد الشركات فقط، فتأكد من شروط المشغّل (Global Blue أو Planet) وقت الشراء.'};
const KIDS_IDS=[13,32,31,30,34,44,36]; // attraction ids on Hala's list
// restaurants (fields: id,en,area,town,meals,cuisine,band,halal,fam,src,note,[lat,lon]). halal: c=certified v=claimed by venue/listing s=seafood&veg u=unverified p=serves pork/alcohol
// meals: b l d c(coffee) s(dessert)
const V='2026-12-14';
const R=[
['r1','Diporto','at','Sokratous 9, Psyrri, Athens','l','تقليدي (قبو، غداء فقط)','€','u',1,'https://thisisathens.org/restaurants/diporto','طاولات مشتركة، الغداء فقط. المطبخ فيه لحم، اسأل.'],
['r2','Zonar\'s','at','Voukourestiou 9, Athens','b c s l','كافيه / بريزري','€€','u',1,'https://www.inyourpocket.com/athens/zonars-le-cafe-dathenes_36315v','كافيه تاريخي من ١٩٣٩ تقريباً.'],
['r3','Little Kook','at','Karaiskaki 17, Psyrri, Athens','c s b','كافيه / حلويات','€€','u',1,'https://www.thisisathens.org/cafes-bakeries/little-kook','ديكور كريسماس مبهر.'],
['r4','Hard Rock Cafe Athens','at','Adrianou 52, Monastiraki, Athens','l d','أمريكي','€€€','p',1,'https://www.hardrock.com/cafes/athens/','يقدّم لحم خنزير وكحول. اطلب خيارات بدونها.'],
['r5','Namaste Indian Restaurant','at','Lempesi 12, Acropolis area, Athens','l d','هندي','€€','v',0,'https://www.zabihah.com/restaurants/cb64f142-7767-11ef-95ae-6045bdeb9f57/namaste-athina-attica','Zabihah: اللحم من مورّد حلال حسب إفادة المطعم، ويقدّم كحول. اسأل قبل الطلب.'],
['r6','Spicy Fast Food & Restaurant','at','Voulgari St, near Omonia, Athens','l d','شرق أوسطي / هندي','€','v',0,'https://www.zabihah.com/biz/Athina/Spicy-Fast-Food-amp-Restaurant/UvIIndboAk','Zabihah: ملاك مسلمين وكل الأكل حلال حسب القائمة (مو شهادة رسمية).'],
['r7','Milan Sweets & Bakers','at','Kerameikou, near Omonia, Athens','s c b','حلويات ومخبز','€','v',0,'https://zabihah.com/restaurants/ca3ada03-7767-11ef-95ae-6045bdeb9f57/milan-sweets-bakers-athens-attica','حلويات: حسب Zabihah حلال (إفادة المحل).'],
['r8','Meteoron Panorama','tr','Patriarchou Dimitriou 54, Kalambaka','l d','تقليدي يوناني','€€','u',1,'https://fodors.com/world/europe/greece/epirus-and-thessaly/restaurants/reviews/meteoron-panorama-restaurant-484176','إطلالة على ميتيورا. بعض المصادر تحطه بكاستراكي.'],
['r9','Valia Calda','tr','Trikalon 91, Kalambaka','l d','تقليدي يوناني','€€','u',1,'https://santorinidave.com/best-restaurants-meteora','تافيرنا بأكلات المنطقة.'],
['r10','Meteora Restaurant','tr','Trikalon 2, Kalambaka','l d','تقليدي يوناني','€€','u',1,'https://santorinidave.com/best-restaurants-meteora','عائلي من ١٩٢٥ حسب المصدر.'],
['r11','Patisserie Rompos','tr','Kalambaka','b c s','حلويات ومخبز','€','u',1,'https://santorinidave.com/best-restaurants-meteora','مكتوب Rompos بالمصدر (مو Rombos). مخبز قديم بكالامباكا.'],
['r12','Taverna Christos','ar','Livadi, Arachova','l d','تقليدي يوناني','€€','u',1,'https://greeka.com/sterea/arachova/eat-drink/restaurants/livadi/christos','من ١٩٨٩، إطلالة على ليفادي.'],
['r13','Taverna Karaouli','ar','Livadi, Arachova','l d','تقليدي يوناني','€€','u',1,'https://onparnassos.gr/en/bar-restaurant/taverna-karaouli/','وسط ليفادي.'],
['r14','Babis Tavern','ar','Livadi, Arachova','l d','تقليدي يوناني','€€','u',1,'https://onparnassos.gr/en/bar-restaurant/babis-tavern/','صالة واسعة وإطلالة على الهضبة.'],
['r15','Kalyva (Traditional Grill)','ar','Livadi, Arachova','l d','مشاوي / أبريه سكي','€€','u',1,'https://travelfoodpeople.com/arachova-traditional-grill-and-apres-ski-at-kalyva','مشاوي، الحلال غير مؤكد.'],
['r16','Dasargyris','ar','Arachova town','l d','تقليدي يوناني (تاريخي)','€€','u',1,'https://www.travelgo.gr/en/food/309199/dasargyris-arachovas-historic-taverna-century-of-history','تافيرنا تاريخية من ١٩١٨.'],
['r17','Delfon','ar','Arachova town','l d','تقليدي يوناني','€€','u',1,'https://www.fodors.com/world/europe/greece/attica-and-delphi/arachova/restaurants','Fodor\'s: الحجز ضروري بعطل الشتاء.'],
['r18','To Agnantio','ar','Arachova','l d','تقليدي يوناني','€€','u',1,'https://onparnassos.gr/en/bar-restaurant/to-agnantio/','من ١٩٨٩.'],
['r19','Zampas Kafeneio','ar','Arachova town','b c','كافيه تقليدي','€','u',1,'https://www.travelgo.gr/en/food/501934/zampas-kafeneio-storied-place-heart-of-arachova','قهوة تقليدية من ١٩٣٨ حسب المصدر.'],
['r20','Ouzeri Evripos','ch','Near Old Bridge, Chalkida','l d','مأكولات بحرية / أوزيري','€€','s',1,'https://wanderlog.com/place/details/2735786/ouzeri-evripos','على بعد ~٥٠م من الجسر القديم.'],
['r21','Giannis Fish Tavern','ch','Near Old Bridge, Chalkida','l d','مأكولات بحرية','€€','s',1,'https://wanderlog.com/place/details/2735804/giannis-fish-tavern','تافيرنا سمك قرب الجسر.'],
['r22','Alati','ch','Evripos waterfront, Chalkida','l d','مأكولات بحرية','€€€','s',1,'https://amazingevia.com/en/leisure/food-and-drink-evia/oi-kalyteres-epiloges-gia-fagito-sti-chalkida/','فوق الماء، إطلالة على الجسر.'],
['r23','Le Souk','ch','Chalkida','l d','مأكولات بحرية','€€€','s',1,'https://amazingevia.com/en/leisure/food-and-drink-evia/oi-kalyteres-epiloges-gia-fagito-sti-chalkida/','الشيف يستخدم سمك خليج إيفيا حسب المصدر.'],
['r24','Ouzeri Hara','ch','Seafront, Chalkida','l d','مأكولات بحرية','€€','s',1,'https://amazingevia.com/en/leisure/food-and-drink-evia/oi-kalyteres-epiloges-gia-fagito-sti-chalkida/','مطعم سمك كلاسيكي على الكورنيش.'],
['r25','Kapetanios','ch','South of centre, Chalkida','l d','مأكولات بحرية','€€','s',1,'https://amazingevia.com/en/leisure/food-and-drink-evia/oi-kalyteres-epiloges-gia-fagito-sti-chalkida/','إطلالة على الجسر وحوض السفن.'],
['r26','To Steki tou Psara','ch','Eretria','l d','أسماك','','s',0,'https://www.lastminute.de/reisen/gr_griechenland/eretria-d1173149601','مأكولات بحرية طازجة'],
['r27','Taverna Anemomylos','ch','Eretria','l d','مزة يونانية','','u',0,'https://www.lastminute.de/reisen/gr_griechenland/eretria-d1173149601','مزة ومأكولات محلية'],
['r28','Nea Psara','ch','Artemidos Amarisias 6, Eretria','l d','أسماك ومأكولات بحرية','€€','s',0,'https://tripaligner.com/countries/greece-2/destinations/chalkida-4348/places/nea-psara-13384902','مأكولات بحرية في إريتريا'],
['r29','Taverna Kissos','ch','Steni Dirfyos','l d','مشاوي جبلية','','p',0,'https://wanderlog.com/place/details/3223020/taverna-kissos','مشهورة بالخروف والكونتوسوفلي (خنزير)'],
['r30','Neromylos','ch','Agia Kyriaki, Steni Dirfyos','l d','مشاوي ومأكولات جبلية','','u',0,'https://www.travelgo.gr/en/eyboia/427840/steni-evia-lovers-of-nature-and-good-food','بين الأشجار قرب النهر'],
['r31','Zacharoplasteia Giannis','tr','Asklipiou 8, Trikala','c s','حلويات ومعجنات','€','u',0,'https://tripaligner.com/countries/greece-2/destinations/trikala-8197/places/zacharoplasteia-giannis-23770616','حلويات عائلية منذ 1945'],
['r32','ApoKat','tr','Stefanou Sarafi, Trikala','b c','فطور وقهوة','','u',0,'https://wolt.com/en/grc/trikala/restaurant/apokat','يفتح الساعة 7 صباحاً'],
['r33','Kiveleia Pampiris','tr','Trikala','c s','حلويات تقليدية','','u',0,'https://tripaligner.com/countries/greece-2/destinations/trikala-8197/places/kiveleia-pampiris-10516596','محل حلويات منذ 1926'],
['r34','Taverna To Chani','tr','Trikala','l d','مأكولات يونانية','','u',0,'https://wanderlog.com/place/details/2738979/taverna-to-chani','فطائر ولحوم محلية'],
['r36','Taverna Papanastasiou','tr','Elati','l d','مشاوي يونانية','','u',0,'https://tripaligner.com/countries/greece-2/destinations/trikala-8197/places/taverna-papanastasiou-5602754','في فندق Papanastasiou'],
['r37','Taverna Gardenia','tr','Main street, Kastraki','l d','مأكولات يونانية منزلية','','u',1,'https://www.happycow.net/reviews/taverna-gardenia-kastraki-472984','عائلية منذ 1998، فيها خيارات نباتية'],
['r38','Taverna tou Zioga','tr','Kastraki','l d','مأكولات محلية','','u',0,'https://uk.trip.com/restaurant/greece/kastraki/detail/taverna-tou-zioga-19761667','في كاستراكي'],
['r39','Stefanos Meteora Tavern','tr','Kastraki','l d','مأكولات يونانية','','u',0,'https://au.trip.com/restaurant/greece/kastraki/detail/stefanos-meteora-tavern-19761661','قرب صخور ميتيورا'],
// OSM-ROWS-BEGIN (generated by tools/fetch_osm.py; field 12 = [lat,lon]; ids r26-r45 reserved for another list)
["r46","Metochiatis","ch","Messapion 14, Chalkida","b l d","يوناني / مشاوي",'',"p",0,"https://www.openstreetmap.org/node/7856719517","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://metoxiatis.gr/",[38.46456, 23.60337]],
["r47","Thealos","ch","Eretria","b l d","يوناني",'',"u",0,"https://www.openstreetmap.org/way/853746029","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.thealos.com.gr/",[38.39324, 23.78267]],
["r48","Special Food","ch","Papastrati 30, Chalkida","b l d","وجبات سريعة",'',"u",0,"https://www.openstreetmap.org/node/12493037280","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://specialfood.gr/el",[38.45839, 23.59643]],
["r49","Coffee Graffiti","ch","Papastrati 22, Chalkida","b c s","قهوة / ساندويتش",'',"u",0,"https://www.openstreetmap.org/node/10249195809","مصدر OpenStreetMap — تأكد من المواعيد",[38.45817, 23.59575]],
["r50","Namas","ch","Voydoyri 10, Chalkida","b c s","قهوة / آيس كريم",'',"u",0,"https://www.openstreetmap.org/node/5109135719","مصدر OpenStreetMap — تأكد من المواعيد",[38.46329, 23.59053]],
["r51","Net food cafe","ch","Farmakidoy 1, Chalkida","b c s","قهوة / ساندويتش",'',"u",0,"https://www.openstreetmap.org/node/7856719398","مصدر OpenStreetMap — تأكد من المواعيد",[38.46429, 23.59233]],
["r52","UP","ch","Arethoysis 143, Chalkida","b c s","قهوة / كريب",'',"u",0,"https://www.openstreetmap.org/node/7856719090","مصدر OpenStreetMap — تأكد من المواعيد",[38.46111, 23.60455]],
["r53","GeMa","ch","Artemidos Amarisias 64, Eretria","l d","بيتزا",'',"u",0,"https://www.openstreetmap.org/node/4302238729","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.facebook.com/gema.pizzeriacreperie",[38.39183, 23.79457]],
["r54","La Fiamma (Pizzeria)","ch","Per. Stayroy 2, Chalkida","l d","يوناني / إيطالي",'',"u",0,"https://www.openstreetmap.org/node/8401828221","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: http://www.lafiamma gr",[38.46739, 23.59393]],
["r55","Meraklidiko","ch","Tziardini, Chalkida","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/7262123719","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://meraklidiko.business.site/",[38.46726, 23.59387]],
["r56","O Kibaris","ch","Georgioy Chaina 68, Chalkida","l d","دجاج / يوناني",'',"u",0,"https://www.openstreetmap.org/node/6434188579","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://kimparis.gr/",[38.46927, 23.60596]],
["r57","Spitiko Edesma","ch","Voydoyri 18, Chalkida","l d","يوناني / متوسطي",'',"u",0,"https://www.openstreetmap.org/node/7856719695","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.spitikoedesma.gr/",[38.46441, 23.59214]],
["r58","Stamatoukos","ch","Artemidos Amarisias, Eretria","l d","برغر / تقليدي",'',"p",0,"https://www.openstreetmap.org/node/4302238730","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: http://www.stamatoukos-eretria.com.gr",[38.39079, 23.79348]],
["r59","Pas Gyreyodas","ch","Chalkida","l d","يوناني / مشاوي",'',"p",0,"https://www.openstreetmap.org/node/7262131579","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: http://www.pasgureuontas.gr",[38.46668, 23.59359]],
["r60","Sxolarxeio","ch","Chalkida","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/7262140686","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://mezedopoleio-scholarhio.gr/",[38.46679, 23.59363]],
["r61","Padopoleio 1922","ch","Al. Vaki 19, Chalkida","l d","قهوة / يوناني",'',"u",0,"https://www.openstreetmap.org/node/7862300698","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://pantopolio1922.com/",[38.4605, 23.59196]],
["r62","To Steki Toy Barba Leyteri","ch","M. Frizi 4, Chalkida","l d","مأكولات بحرية / ساندويتش",'',"s",0,"https://www.openstreetmap.org/node/10072432495","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.facebook.com/tostekitoumparmpaleuteri",[38.46134, 23.59366]],
["r63","Alla kolpa","ch","Arethoysis 143, Chalkida","l d","يوناني / مشاوي",'',"p",0,"https://www.openstreetmap.org/node/7856719500","مصدر OpenStreetMap — تأكد من المواعيد",[38.46106, 23.60473]],
["r64","Dell Arte (Pizzeria)","ch","Katsikogianni 18, Chalkida","l d","باستا / بيتزا",'',"u",0,"https://www.openstreetmap.org/node/6838403212","مصدر OpenStreetMap — تأكد من المواعيد",[38.469, 23.60034]],
["r65","Batalogianni Taverna","tr","Kalambaka","b l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/5578976021","مصدر OpenStreetMap — تأكد من المواعيد",[39.71626, 21.61997]],
["r66","Artopoieio \" O Pyrgos\"","tr","Trikala - Kefalovryso, Trikala","b c s","مخبز / حلويات",'',"u",0,"https://www.openstreetmap.org/node/5143560121","مصدر OpenStreetMap — تأكد من المواعيد",[39.56102, 21.74787]],
["r67","28 Grills & Spirits","tr","Androytsoy 5, Trikala","l d","برغر",'',"u",0,"https://www.openstreetmap.org/node/13579795822","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://wolt.com/en/grc/trikala/restaurant/28-grills-spirits-trik",[39.55685, 21.7663]],
["r68","Stefanos Tavern","tr","Kalambaka","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/4925625821","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: http://stefanostavern.gr/",[39.71411, 21.61597]],
["r69","Gorilla - one is enough","tr","Vyronos 5, Trikala","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/11225233937","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://e-gorilla.gr/",[39.55471, 21.76696]],
["r70","Mirtilo Coffee and Food","tr","Trikala","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/13779939524","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://mirtilo.inorder.gr/",[39.56282, 21.75292]],
["r71","Taverna Gardenia Plakias","tr","Kalambaka","l d","محلي",'',"u",0,"https://www.openstreetmap.org/node/5976966921","مصدر OpenStreetMap — تأكد من المواعيد",[39.71648, 21.61989]],
["r72","Elia's Garden Taverna","tr","Trikalon 149, Kalambaka","l d","مطعم",'',"u",0,"https://www.openstreetmap.org/node/3833804775","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: http://www.gardenrestaurant.gr",[39.6996, 21.63871]],
["r73","Mezedopoleio Madeio","tr","Apollonos 5, Trikala","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/6790325110","مصدر OpenStreetMap — تأكد من المواعيد",[39.55429, 21.76804]],
["r74","Pizza Corner","tr","Eleytherioy Venizeloy &, Vasili Tsitsani 4, Trikala","l d","بيتزا",'',"u",0,"https://www.openstreetmap.org/node/12765935888","مصدر OpenStreetMap — تأكد من المواعيد",[39.55487, 21.76862]],
["r75","Protrato","tr","Patriarchoy Dimitrioy 17, Kalambaka","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/13061017301","مصدر OpenStreetMap — تأكد من المواعيد",[39.71716, 21.61779]],
["r76","Taksimi","tr","Deligianni 3, Kalambaka","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/11694909969","مصدر OpenStreetMap — تأكد من المواعيد",[39.70363, 21.62847]],
["r77","Thanasis","at","Mitropoleos 69, Athens center","b l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/2475212272","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://souvlaki-othanasis.gr/",[37.97626, 23.72636]],
["r78","Cartone","at","Persefonis 41, Athens center","b c s","عالمي",'',"u",0,"https://www.openstreetmap.org/node/3205784414","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://cartonegazi.gr",[37.97816, 23.71162]],
["r79","OM Namaste","at","Athens center","l d","هندي",'',"v",0,"https://www.openstreetmap.org/node/5580003025","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://namasterestaurant.gr/",[37.96772, 23.73006]],
["r80","Abibayio","at","Irakleidon 3, Athens center","l d","سمك / يوناني",'',"p",0,"https://www.openstreetmap.org/node/4367945390","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.abibayio.gr/",[37.97506, 23.71858]],
["r81","Aerides","at","Diogenoys 3, Athens center","b l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/13705389501","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.aeridesplaka.gr",[37.97441, 23.72815]],
["r82","Annie - Fine Cooking","at","Menaichmoy 4, Athens center","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/12400460601","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://anniefinecooking.gr/",[37.96492, 23.73076]],
["r83","Archaeon Gastronomia -  Archaion Gastronomia","at","Karori 8, Athens center","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/9258994378","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.archaeongastronomia.gr",[37.97751, 23.72774]],
["r84","Artensis Restaurant","at","Pireos 2, Athens center","b l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/14453737282","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: http://www.athenstiarehotel.com/",[37.98393, 23.72736]],
["r85","Atitamos","at","Solonos 2, Athens center","l d","يوناني / محلي",'',"u",0,"https://www.openstreetmap.org/node/4406473625","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.facebook.com/atitamos",[37.98614, 23.73241]],
["r86","Avocado","at","Nikis 30, Athens center","l d","متوسطي",'',"u",0,"https://www.openstreetmap.org/node/4755933422","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://avocadoathens.com",[37.97383, 23.73284]],
["r87","Brunello","at","Loykianoy 21, Athens center","l d","إيطالي",'',"u",0,"https://www.openstreetmap.org/node/13682096509","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://brunelloathens.com/",[37.9778, 23.74344]],
["r88","Dyo Dekares I Oka","at","Anastasioy Zinni 29-31, Athens center","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/node/4052286806","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://dyodekaresioka.gr",[37.96387, 23.72352]],
["r89","East Pearl","at","Apollonos 2, Athens center","l d","سوشي",'',"u",0,"https://www.openstreetmap.org/node/4053568412","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.furin-kazan.com/",[37.97476, 23.73301]],
["r90","Ekiben Kitchen","at","Skoyfoy 15, Athens center","l d","مطعم",'',"u",0,"https://www.openstreetmap.org/node/12480494803","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.ekibenkitchen.com/",[37.97383, 23.73271]],
["r91","Exberg Burger","at","Themistokleoys 56, Athens center","l d","برغر",'',"u",0,"https://www.openstreetmap.org/node/13439628701","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://linktr.ee/exberg",[37.98574, 23.73372]],
["r92","F* Smashing District","at","Miltiadoy 11, Athens center","l d","برغر",'',"u",0,"https://www.openstreetmap.org/node/13649210969","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.i-host.gr/reservations/new?restaurant=2681&lang=el&channel=website",[37.97863, 23.72932]],
["r93","Granello","at","Perikleous 18, Athens center","l d","إيطالي / بيتزا",'',"u",0,"https://www.openstreetmap.org/node/9668183275","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://granellopizza.gr",[37.97668, 23.73177]],
["r94","Gyristroula","at","Plateia Agion Asomaton 9, Athens center","l d","سوفلاكي",'',"p",0,"https://www.openstreetmap.org/node/3463573908","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://gyristroula.gr/",[37.97707, 23.72128]],
["r95","Happy Blender","at","Ifaistoy 39, Athens center","b c s","فطور / قهوة",'',"u",0,"https://www.openstreetmap.org/node/5338960422","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://happyblender.gr/",[37.97634, 23.72333]],
["r96","Hard Rock Cafe","at","Adrianoy 52, Athens center","b l d","أمريكي",'',"p",0,"https://www.openstreetmap.org/way/223578260","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.hardrockcafe.com/location/athens/",[37.97563, 23.72528]],
["r97","Pame Plateia","at","Vasileos Payloy 104, Spata","l d","سوفلاكي",'',"p",0,"https://www.openstreetmap.org/way/1172230165","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://pameplateiaspata.gr/",[37.96205, 23.91415]],
["r98","Spitiko Apla","at","Lazaraki 15, Glyfada","l d","يوناني",'',"u",0,"https://www.openstreetmap.org/way/170250579","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://spitikoapla.gr/",[37.86402, 23.74782]],
["r99","Yi (Gi)","at","Grigorioy Labraki 69, Glyfada","b l d","بيتزا / برغر",'',"u",0,"https://www.openstreetmap.org/node/3659686317","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://yiathens.gr/",[37.86775, 23.75708]],
["r100","Brunchy Risto","at","Spata","b l d","بيتزا / باستا",'',"u",0,"https://www.openstreetmap.org/node/5424881023","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: brunchy.gr",[37.98484, 23.91327]],
["r101","Ramino","at","Dimarchoy Aggeloy Metaxa 38, Glyfada","l d","إيطالي / بيتزا",'',"u",0,"https://www.openstreetmap.org/node/10156807808","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://raminoresto.gr",[37.85985, 23.75415]],
["r102","Astakos","at","Diadochoy Payloy 45, Glyfada","l d","مأكولات بحرية",'',"s",0,"https://www.openstreetmap.org/way/142781387","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://astakos-restaurant.gr",[37.86162, 23.74677]],
["r103","BIBO Cafe Glyfada","at","Plateia Chariton, Glyfada","b c s","كافيه",'',"u",0,"https://www.openstreetmap.org/way/168854228","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://www.bibo.gr/",[37.86413, 23.75519]],
["r104","Crudo","at","Poseidonos 70, Glyfada","l d","مطعم",'',"u",0,"https://www.openstreetmap.org/node/6725479049","مصدر OpenStreetMap — تأكد من المواعيد · الموقع: https://crudo.gr",[37.86597, 23.74303]],
["r105","Kalofagas","at","Vasileos Payloy 131, Spata","l d","سوفلاكي",'',"p",0,"https://www.openstreetmap.org/way/1172230168","مصدر OpenStreetMap — تأكد من المواعيد",[37.96197, 23.915]],
["r106","SUMMIT","ar","EO Livadias Amfissas 44, Arachova","b c s","ساندويتش / مخبز",'',"u",0,"https://www.openstreetmap.org/node/14457264188","مصدر OpenStreetMap — تأكد من المواعيد",[38.4826, 22.58853]],
["r107","Bello Panini Bar","ar","Plateia Papaioannoy, Arachova","b c s","ساندويتش / قهوة",'',"u",0,"https://www.openstreetmap.org/way/1107030669","مصدر OpenStreetMap — تأكد من المواعيد",[38.48007, 22.58433]],
["r108","BARILE","ar","Plateia Lakkas, Arachova","b c s","كافيه",'',"u",0,"https://www.openstreetmap.org/node/12136549205","مصدر OpenStreetMap — تأكد من المواعيد",[38.47924, 22.58294]],
["r109","I Taverna toy Kaplani","ar","Plateia Tropeon, Arachova","l d","مطعم",'',"u",0,"https://www.openstreetmap.org/node/11064920799","مصدر OpenStreetMap — تأكد من المواعيد",[38.48186, 22.5804]],
["r110","Pomodori","ar","Arachova","l d","بيتزا / إيطالي",'',"u",0,"https://www.openstreetmap.org/node/5294227759","مصدر OpenStreetMap — تأكد من المواعيد",[38.48052, 22.58496]],
["r111","Papastathi","ar","Arachova","b c s","مخبز / حلويات",'',"u",0,"https://www.openstreetmap.org/node/12136549206","مصدر OpenStreetMap — تأكد من المواعيد",[38.4795, 22.58251]],
["r112","Archodiko","ar","Arachova","l d","مطعم",'',"u",0,"https://www.openstreetmap.org/node/3751475828","مصدر OpenStreetMap — تأكد من المواعيد",[38.48133, 22.58764]],
["r113","Belleview","ar","Arachova","b c s","كافيه",'',"u",0,"https://www.openstreetmap.org/node/12598136102","مصدر OpenStreetMap — تأكد من المواعيد",[38.48013, 22.58457]],
["r114","Celena","ar","Arachova","b c s","كافيه",'',"u",0,"https://www.openstreetmap.org/node/5294187079","مصدر OpenStreetMap — تأكد من المواعيد",[38.47956, 22.58304]],
["r115","Fterolakka","ar","Arachova","l d","مطعم",'',"u",0,"https://www.openstreetmap.org/node/5294227750","مصدر OpenStreetMap — تأكد من المواعيد",[38.48029, 22.58453]],
// OSM-ROWS-END
].map(r=>({id:r[0],en:r[1],area:r[2],town:r[3],meals:r[4].split(' '),cuisine:r[5],band:r[6],halal:r[7],fam:!!r[8],src:r[9],note:r[10],lat:r[11]?r[11][0]:null,lon:r[11]?r[11][1]:null}));
R.forEach(r=>{r.q=r.en+', '+r.town});
const HALALTXT={c:'شهادة حلال موثقة',v:'حلال حسب إفادة المطعم/الموقع',s:'بحري وخضار (بدون ضمان حلال)',u:'غير مؤكد',p:'يقدّم خنزير/كحول'};
const MEALS={b:'فطور',l:'غداء',d:'عشاء',c:'قهوة',s:'حلى'};
// seed suggestion per day (place ids)
const SEED={'2026-12-15':[1,2],'2026-12-16':[3,6],'2026-12-17':[5,12],'2026-12-18':[4],'2026-12-19':[7,8],'2026-12-20':[10],'2026-12-21':[6],'2026-12-22':[13],'2026-12-23':[14,15],'2026-12-24':[17,18],'2026-12-25':[23,25],'2026-12-26':[24,30],'2026-12-27':[38,32],'2026-12-28':[34,36],'2026-12-29':[26,31],'2026-12-30':[49,42],'2026-12-31':[45],'2027-01-01':[44],'2027-01-02':[47,48]};
const HOLIDAYS=[
['24 ديسمبر','محلات ومواقع كثيرة تسكّر بدري. تحقق من ساعات العمل.'],
['25 ديسمبر','عيد الميلاد: أغلب المحلات والمتاحف والمواقع الأثرية مسكّرة. الأكروبوليس مسكّر. المطاعم قليلة ومحجوزة، احجز بدري.'],
['26 ديسمبر','الأكروبوليس مسكّر. محلات ومواقع كثيرة مسكّرة أو بدوام مخفّض.'],
['31 ديسمبر','دوام مخفّض ومواقع تسكّر بدري. المطاعم مزدحمة، احجز.'],
['1 يناير','رأس السنة: أغلب المحلات والمواقع الأثرية مسكّرة. تحقق قبل.']];
const PACK={
 common:['جوازات السفر','حجوزات الفنادق والسيارة','محوّل كهرباء أوروبي + شواحن','باوربانك','أدوية شخصية وأدوية أطفال','يورو كاش + بطاقة','تأمين سفر','رخصة قيادة دولية','مظلة'],
 'محمد':['جاكيت ثقيل','طبقات حرارية','قفازات + قبعة + شال','جوارب صوف','حذاء مقاوم للماء','ملابس ثلج للتزلج'],
 'الزوجة':['جاكيت ثقيل','طبقات حرارية','قفازات + قبعة + شال','جوارب صوف','حذاء مقاوم للماء','ملابس ثلج للتزلج'],
 'هالة':['جاكيت ثلج','بنطلون ثلج','طبقات حرارية (٣)','قفازات احتياط (٢ زوج)','جوارب احتياط (٤)','قبعة + شال','حذاء ثلج','ألعاب/كتب للسيارة']};
const GREEK=[
['لا لحم خنزير ولا بيكون ولا هام ولا شحم خنزير، لو سمحت.','Χωρίς χοιρινό, μπέικον, ζαμπόν και λαρδί, παρακαλώ.'],
['بدون كحول في الطبخ، لو سمحت.','Χωρίς αλκοόλ στο μαγείρεμα, παρακαλώ.'],
['هل اللحم حلال؟','Το κρέας είναι χαλάλ;'],
['ما نأكل خنزير لأسباب دينية.','Δεν τρώμε χοιρινό για θρησκευτικούς λόγους.'],
['عندكم سمك أو خضار؟','Έχετε ψάρι ή λαχανικά;']];

// booking need per place: lv 2 = must book ahead, 1 = better online / confirm first. No entry = no booking. Checked 2026-12-16.
const BOOK={
 26:{lv:2,t:'الدخول بوقت محدد، لازم تشتري التذكرة أونلاين قبل. احجز قبلها بكم يوم.',u:'https://hhticket.gr/',ul:'التذاكر'},
 46:{lv:2,t:'لازم حجز مع الشركة. اسأل عن التأمين وأقل عمر.'},
 44:{lv:2,t:'احجز مدرسة التزلج لهالة والمعدات قبل، وتأكد إن المركز فاتح (يعتمد على الثلج).',u:'https://www.parnassos-ski.gr/',ul:'موقع المركز'},
 9:{lv:1,t:'إذا تبون السبا، اتصل واحجز واسأل عن عمر الأطفال.'},
 13:{lv:1,t:'الدخول كان مجاني السنة اللي فاتت. تأكد من مواعيد هالسنة قبل لا تروح.'},
 30:{lv:1,t:'زحمة وايد في الكريسماس. اسأل عن الحجز أو روح بدري.'},
 31:{lv:1,t:'التذكرة ١٠ يورو في هالفترة. تأكد من ساعات اليوم قبل لا تروح.',u:'https://www.thisisathens.org/events/dei-christmas-factory-2026-christmas-without-borders',ul:'تفاصيل'},
 32:{lv:1,t:'التذاكر أونلاين أو من المكان. الأحد يفتح ١١ لين ٧ (الألعاب Adventure مواعيدها غير).',u:'https://www.x-plore.gr/faq.asp?lang=en',ul:'الموقع الرسمي'},
 34:{lv:1,t:'التذكرة أونلاين تخليك تتخطى الطابور. يفتح من ٩ الصبح لين الغروب.',u:'https://www.atticapark.com/',ul:'الموقع الرسمي'},
 33:{lv:1,t:'ما تأكدنا من نظام التذاكر. شوف موقعهم قبل.'},
 22:{lv:1,t:'ما تأكدنا من مواعيد الأعياد. اتصل قبل.'},
 k1:{lv:1,t:'ما تأكدنا إنه فاتح هالفترة. اتصل قبل لا تروح.'}};
