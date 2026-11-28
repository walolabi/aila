/* =========================================================
   منتجات متجر Aila Boutique — هذا هو الملف الوحيد الذي يُعدَّل لإضافة منتج أو تغيير سعر
   ---------------------------------------------------------
   المصدر: منشورات حساب تيك توك @aila.5555 (الأسعار والوصف كما كُتبت في المنشورات، نوفمبر 2026).
   لإضافة منتج: انسخ منتجاً كاملاً { ... }, والصقه داخل products ثم غيّر الحقول:
     cat      الفئة: bags | wear | shoes | gifts
     icon     الرسمة: bag | cross | tote | moon | backpack | jacket | set | cardigan | shoe | box | scarf
     tone     لون خلفية البطاقة (لون القطعة الأساسي)
     price    السعر بالريال رقماً، أو null فيظهر «اسألي عن السعر»
     options  خيارات يختارها العميل (لون/مقاس/موديل) وتدخل في رسالة واتساب
     tiktok   رابط المنشور على تيك توك (يظهر زر «شاهدي القطعة»)
     tags     مجموعات يظهر فيها المنتج: winter | occasion (اختياري)
     img      صورة المنتج (مجلد img/، مقاس 800×1000 WebP). بدونها تظهر بطاقة ملوّنة برسمة.
              ولصورة خاصة بكل لون: أضف مسار الصورة كعنصر رابع في خيار اللون.
   ========================================================= */
window.AILA = {
  whatsapp: "966509232807",
  tiktok: "https://www.tiktok.com/@aila.5555",
  tiktokHandle: "@aila.5555",
  snapchat: "https://www.snapchat.com/add/ailainchina",
  snapchatHandle: "ailainchina",

  categories: {
    bags:  { ar: "شنط",              en: "Bags" },
    wear:  { ar: "ملابس",            en: "Clothing" },
    shoes: { ar: "أحذية",            en: "Shoes" },
    gifts: { ar: "إكسسوارات وهدايا", en: "Accessories & gifts" }
  },

  /* مجموعات الصفحة الرئيسية (بنرات). type:"newest" = أحدث منشورات تيك توك تلقائيًا،
     type:"tag" = المنتجات التي فيها tags: ["<الاسم>"]. imgs = صورتا البنر. */
  collections: {
    new:      { type: "newest", count: 8, imgs: ["img/a06.webp","img/a09.webp"],
                ar: "وصل حديثًا", en: "Just in",
                sub: "آخر القطع التي نزلت على حسابنا في تيك توك.", sub_en: "The latest pieces posted on our TikTok." },
    winter:   { type: "tag", imgs: ["img/w05.webp","img/s04.webp"],
                ar: "دفء الشتاء", en: "Winter warmth",
                sub: "كارديغانات وجواكيت وبوتات بفرو لموسم البرد.", sub_en: "Cardigans, jackets and fur-lined boots for the cold season." },
    occasion: { type: "tag", imgs: ["img/s02.webp","img/a11.webp"],
                ar: "إطلالة المناسبات", en: "Occasion looks",
                sub: "شنط سهرة وكعوب دانتيل وساتان لمناسباتك.", sub_en: "Evening bags and lace and satin heels for your occasions." }
  },

  /* «أبرز المنتجات» في الصفحة الرئيسية — بالترتيب */
  featured: ["a02","w01","a04","a10","w03","a11","a12","w04"],

  /* صورة كل قسم في مربعات الأقسام */
  categoryImg: { bags: "img/a03.webp", wear: "img/w02.webp", shoes: "img/s03.webp", gifts: "img/g02.webp" },

  products: [
    { id: "a01", tags: ["occasion"], img: "img/a01.webp", cat: "bags", icon: "tote", tone: "#1F1B19", price: 1950,
      name: "شنطة يد بتفاصيل ذهبية", name_en: "Handbag with gold details",
      note: "مقابض أنيقة وجيب أمامي بسحّاب ذهبي، تصميم واسع للعمل والسفر والمناسبات.",
      note_en: "Elegant handles and a front gold zip pocket; roomy for work, travel and occasions.",
      options: { colour: [["أسود","Black","#1F1B19"],["عنابي","Burgundy","#6E1F2B"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712847484179008775" },

    { id: "a02", img: "img/a02.webp", cat: "bags", icon: "moon", tone: "#B9783F", price: 1650,
      name: "حقيبة جملي انسيابية", name_en: "Camel curved bag",
      note: "تفاصيل ذهبية، جيب خلفي بسحّاب وحزام كتف.",
      note_en: "Gold details, back zip pocket and shoulder strap.",
      options: { size: [["25 × 13 × 5 سم","25 × 13 × 5 cm"],["46 × 19 × 10 سم","46 × 19 × 10 cm"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7711633640148438290" },

    { id: "a03", img: "img/a03.webp", cat: "bags", icon: "bag", tone: "#CDB89B", price: 2600,
      name: "شنطة شامواه ناعم", name_en: "Soft suede bag",
      note: "تُحمل باليد أو على الكتف، بتفاصيل ذهبية ومساحة داخلية عملية.",
      note_en: "Carry by hand or on the shoulder; gold details and a practical interior.",
      options: { colour: [["بيج","Beige","#CDB89B"],["رمادي","Grey","#8F8D8A"],["عنابي","Burgundy","#6E1F2B"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712413300411125010" },

    { id: "a04", cat: "bags", icon: "cross", tone: "#7A4B32", price: 750,
      name: "شنطة كروس جلد أصلي", name_en: "Genuine leather crossbody",
      note: "للسفر والمشاوير، بجيب أمامي يقرّب أغراضك الصغيرة.",
      note_en: "For travel and errands, with a front pocket for small things.",
      options: { colour: [["بني","Brown","#7A4B32","img/a04-brown.webp"],["زيتي","Olive","#6B6A45","img/a04-olive.webp"],["وردي فاتح","Light pink","#E9C9C3","img/a04-pink.webp"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7713009233297526023" },

    { id: "a05", img: "img/a05.webp", cat: "bags", icon: "moon", tone: "#25211F", price: 1600,
      name: "شنطة نصف القمر", name_en: "Half-moon bag",
      note: "أسود كلاسيكي بلمسات ذهبية، واسعة للدوام والسفر. المقاس 46 × 19 × 10 سم.",
      note_en: "Classic black with gold touches, roomy for work and travel. 46 × 19 × 10 cm.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/video/7712766747262192904" },

    { id: "a06", tags: ["occasion"], img: "img/a06.webp", cat: "bags", icon: "cross", tone: "#2A2522", price: 1400,
      name: "شنطة بسلسلة وقفل ذهبي", name_en: "Bag with gold chain and clasp",
      note: "تقسيمات داخلية مرتبة، للإطلالات اليومية والسهرات.",
      note_en: "Neat inner compartments; for everyday looks and evenings.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712771645613624594" },

    { id: "a07", img: "img/a07.webp", cat: "bags", icon: "bag", tone: "#D8C6A8", price: 1400,
      name: "شنط بلون شامبين لامع", name_en: "Shimmering champagne bags",
      note: "ثلاثة موديلات بتفاصيل معدنية، اختاري الموديل.",
      note_en: "Three models with metal details; pick your model.",
      options: { model: [["شنطة يد","Handbag"],["بقفل أمامي","Front clasp"],["بسحّاب","Zip top"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7713011473294839047" },

    { id: "a08", img: "img/a08.webp", cat: "bags", icon: "tote", tone: "#2B2724", price: 1450,
      name: "شنطة سوداء بلمسات ذهبية", name_en: "Black bag with gold touches",
      note: "بتفاصيل جانبية مميزة. المقاس 25 × 17 × 12 سم.",
      note_en: "Distinctive side details. 25 × 17 × 12 cm.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/video/7712778770532404487" },

    { id: "a09", img: "img/a09.webp", cat: "bags", icon: "backpack", tone: "#9E2B2B", price: 1850, priceBy: "size",
      name: "شنطة ظهر", name_en: "Backpack",
      note: "جيوب متعددة وأحزمة قابلة للتعديل، للسفر والتسوق.",
      note_en: "Several pockets and adjustable straps; for travel and shopping.",
      options: {
        colour: [["أحمر","Red","#9E2B2B"],["أسود","Black","#1F1B19"]],
        size: [["30 سم","30 cm",1850],["38 سم","38 cm",1950]]
      },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712755934870768903" },

    { id: "a10", tags: ["winter"], img: "img/a10.webp", cat: "bags", icon: "bag", tone: "#C79A6B", price: null,
      name: "شنطة شامواه بحواف فرو", name_en: "Suede bag with fur trim",
      note: "لون جملي دافئ مع حواف فرو أبيض، للإطلالات الشتوية.",
      note_en: "Warm camel with white fur trim, for winter looks.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7711624430744538376" },

    { id: "a11", tags: ["occasion"], img: "img/a11.webp", cat: "bags", icon: "cross", tone: "#EDE6DA", price: null,
      name: "شنطة بيضاء مبطّنة بحبيبات ذهبية", name_en: "White quilted bag with gold studs",
      note: "تصميم مربعات مبطّن، قفل أمامي ذهبي وسلسلة ذهبية للحمل، للمناسبات والطلعات.",
      note_en: "Quilted design, gold front clasp and gold chain; for occasions and outings.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7711340901532011783" },

    { id: "a12", img: "img/a12.webp", cat: "bags", icon: "bag", tone: "#1F1B19", price: 2800,
      name: "شنطة سوداء بسلسلة فضية", name_en: "Black bag with silver chain",
      note: "جلد أسود ناعم مع سلسلة فضية وحزام بني، قطعة تكمّل الإطلالة.",
      note_en: "Soft black leather with a silver chain and brown strap.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7711339250460921089" },

    { id: "w05", tags: ["winter"], img: "img/w05.webp", cat: "wear", icon: "cardigan", tone: "#E7B9BE", price: null,
      name: "كارديغان كشمير وردي", name_en: "Pink cashmere cardigan",
      note: "تطريز ورود ناعمة ولمسات لؤلؤية، 99% كشمير حسب المنشور.",
      note_en: "Soft rose embroidery and pearl touches; 99% cashmere per the post.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7710961164653530376" },

    { id: "w01", img: "img/w01.webp", cat: "wear", icon: "set", tone: "#A3262A", price: 950,
      name: "طقم جاكيت وتنورة", name_en: "Jacket and skirt set",
      note: "قطعتان: جاكيت بأزرار ذهبية وتنورة طويلة انسيابية.",
      note_en: "Two pieces: gold-button jacket and a long flowing skirt.",
      options: { size: [["S","S"],["M","M"],["L","L"],["XL","XL"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712404990333111559" },

    { id: "w02", tags: ["winter"], img: "img/w02.webp", cat: "wear", icon: "jacket", tone: "#1E1C1C", price: 1200,
      name: "جاكيت تويد أسود", name_en: "Black tweed jacket",
      note: "أزرار حمراء وأربعة جيوب أمامية، ببطانة من الحرير حسب بطاقة الخامة.",
      note_en: "Red buttons and four front pockets; silk lining per the fabric label.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712036309866466567" },

    { id: "w03", tags: ["winter"], img: "img/w03.webp", cat: "wear", icon: "cardigan", tone: "#26408B", price: 650,
      name: "كارديغان أزرق ملكي", name_en: "Royal blue cardigan",
      note: "تفاصيل محبوكة بارزة وأزرار ذهبية وحواف بيضاء.",
      note_en: "Raised knit details, gold buttons and white trims.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712400201448721682" },

    { id: "w04", tags: ["winter"], img: "img/w04.webp", cat: "wear", icon: "jacket", tone: "#8E8C8A", price: 650,
      name: "جاكيت شتوي رمادي", name_en: "Grey winter jacket",
      note: "بقبعة وسحّاب أمامي وجيوب، بحواف بيضاء.",
      note_en: "Hooded, front zip and pockets, with white trims.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712395981467258119" },

    { id: "s02", tags: ["occasion"], img: "img/s02.webp", cat: "shoes", icon: "shoe", tone: "#8E1F2A", price: null,
      name: "كعب أحمر بالدانتيل والساتان", name_en: "Red lace and satin heels",
      note: "دانتيل ناعم مع مقدّمة ساتان، للسهرات والمناسبات.",
      note_en: "Soft lace with a satin toe, for evenings and occasions.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7711334506581773576" },

    { id: "s03", tags: ["occasion"], img: "img/s03.webp", cat: "shoes", icon: "shoe", tone: "#E9DDD0", price: null,
      name: "كعب مدبّب بالدانتيل ولمسة ذهبية", name_en: "Pointed lace heels with gold tip",
      note: "تصميم أنثوي بتفاصيل دانتيل ومقدّمة ذهبية، بأربعة ألوان.",
      note_en: "Feminine design with lace details and a gold tip, in four colours.",
      options: { colour: [["عنابي","Burgundy","#6E1F2B"],["وردي","Pink","#E9B8BE"],["أسود","Black","#1F1B19"],["أوف وايت","Off-white","#EFE9DF"]] },
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7711317361264971026" },

    { id: "s04", tags: ["winter"], img: "img/s04.webp", cat: "shoes", icon: "shoe", tone: "#D9C3A5", price: null,
      name: "بوت شتوي بفرو", name_en: "Fur-lined winter boots",
      note: "بوت دافئ بفرو من الداخل وأربطة، من تشكيلة الشتاء — اسألي عن الألوان المتوفرة.",
      note_en: "Warm fur-lined laced boots from the winter range — ask for available colours.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7710945365251394834" },

    { id: "s06", img: "img/s06.webp", cat: "shoes", icon: "shoe", tone: "#24211F", price: null,
      name: "بوت رجالي جلد أسود", name_en: "Men's black leather boots",
      note: "بوت رجالي برقبة وأربطة ونعل متين، فخامة بدون مبالغة.",
      note_en: "Men's lace-up ankle boots with a sturdy sole.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7710942572511825170" },

    { id: "s07", img: "img/s07.webp", cat: "shoes", icon: "shoe", tone: "#3B3F52", price: null,
      name: "حذاء رجالي رياضي محبوك", name_en: "Men's knit sneakers",
      note: "خفيف ومريح بخامة محبوكة، بعدة ألوان — اختر لونك في رسالة الطلب.",
      note_en: "Light, comfortable knit sneakers in several colours — name yours in the order message.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/video/7710940294413323528" },

    { id: "s01", img: "img/s01.webp", cat: "shoes", icon: "shoe", tone: "#D9C7B4", price: 850,
      name: "حذاء شامواه مفتوح من الخلف", name_en: "Suede backless loafer",
      note: "شامواه ناعم بتفاصيل معدنية، سهل اللبس، بألوان متعددة.",
      note_en: "Soft suede with metal details, easy to wear, in several colours.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712032095429774600" },

    { id: "g01", cat: "gifts", icon: "box", tone: "#6B4A33", price: 2500,
      name: "صندوق مجوهرات", name_en: "Jewellery box",
      note: "تقسيمات للساعات والخواتم والأساور بتفاصيل ذهبية، هدية راقية.",
      note_en: "Compartments for watches, rings and bracelets with gold details; a fine gift.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/photo/7712390935853813010" },

    { id: "g02", tags: ["winter"], img: "img/g02.webp", cat: "gifts", icon: "scarf", tone: "#B9A895", price: 850,
      name: "طقم شال وقبعة", name_en: "Scarf and cap set",
      note: "ملمس ناعم بألوان شتوية سهلة التنسيق — السعر للطقم.",
      note_en: "Soft touch in easy winter colours — price is for the set.",
      options: {},
      tiktok: "https://www.tiktok.com/@aila.5555/video/7712416320716803335" }
  ]
};
