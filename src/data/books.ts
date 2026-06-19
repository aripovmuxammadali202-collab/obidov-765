import { Book } from "../types";

export const categories = [
  "Dasturlash",
  "Matematika",
  "Fizika",
  "Ingliz Tili",
  "Kimyo",
  "Moliyaviy Savodxonlik"
];

export const mockBooks: Book[] = [
  {
    id: "js-asoslari",
    title: "JavaScript va Zamonaviy Web Dasturlash",
    author: "Muxammadali Aripov",
    category: "Dasturlash",
    description: "Ushbu qo'llanma JavaScript tilini nol dan professional darajagacha o'rganishni istaganlar uchun mo'ljallangan. Unda tilning asosiy sintaksisi, DOM bilan ishlash, asinxron dasturlash va ES6+ standartlari batafsil tushuntirilgan.",
    rating: 4.8,
    coverGradient: "from-amber-400 via-orange-500 to-yellow-600",
    pages: 42,
    readingTime: 65,
    language: "O'zbekcha",
    difficulty: "Boshlang'ich",
    chapters: [
      {
        chapterTitle: "1-Bob: JavaScript Asoslari va O'zgaruvchilar",
        paragraphs: [
          "JavaScript (JS) - bu zamonaviy dasturlash olamidagi eng muhim va keng tarqalgan tillardan biridir. Dastlab brauzerlarni interaktiv qilish uchun yaratilgan bu til, hozirgi kunda serverlar (Node.js), mobil ilovalar va hatto sun'iy intellekt sohalarida ham faol qo'llanilmoqda.",
          "O'zgaruvchilarni e'lon qilish uchun bizda uchta kalit so'z mavjud: var, let, va const. Zamonaviy JavaScript standartlariga ko'ra, var-ni ishlatish tavsiya etilmaydi, chunki unda 'hosting' va global miqyos (scope) muammolari bor. Buning o'rniga qayta qiymat oladigan o'zgaruvchilar uchun 'let', o'zgarmas qiymatlar uchun esa 'const' qo'llaniladi.",
          "Masalan: const pi = 3.14159; let foydalanuvchiNomi = 'Muxammadali'; Ushbu let va const o'zgaruvchilari blok miqyosiga (block scope) ega, ya'ni ular faqat o'zlari e'lon qilingan jingalak qavslar ichidagina mavjud bo'ladi.",
          "Ma'lumotlar turlari (Data types) ikki toifaga bo'linadi: ibtidoiy (primitive) va murakkab (reference). Ibtidoiy turlarga: Number, String, Boolean, Undefined, Null, Symbol va BigInt kiradi. Reference turlar esa faqatgina Object (ob'ektlar, massivlar va funksiyalar) hisoblanadi."
        ]
      },
      {
        chapterTitle: "2-Bob: Asinxron Dasturlash va API-lar",
        paragraphs: [
          "JavaScript bir oqimli (single-threaded) dasturlash tili bo'lishiga qaramasdan, asinxron operatsiyalarni nihoyatda samarali bajara oladi. Buning sababi - Event Loop (Hodisalar aylanmasi) tizimidir.",
          "Asinxron kod yozishning uchta usuli bor: Callbacks (qayta qo'ng'iroq funksiyalari), Promises (vada-ob'ektlari), va eng yangi, qulay sintaksis hiroblangan async / await.",
          "Promise ob'ekti uch xil holatda bo'lishi mumkin: pending (kutilmoqda), fulfilled (muvaffaqiyatli bajarildi), va rejected (xato bilan tugadi). fetch() funksiyasi serverlar bilan muloqot qilish uchun ishlatilib, asinxron tarzda Promise qaytaradi.",
          "Masalan: async function malumotYukla() { try { const response = await fetch('https://api.example.com/data'); const data = await response.json(); return data; } catch (error) { console.error('Xatolik:', error); } } Bu yozuv asinxron operatsiyalarni go'yoki sinxron ko'rinishda yozish imkonini beradi."
        ]
      },
      {
        chapterTitle: "3-Bob: React Asoslari va Komponentlar",
        paragraphs: [
          "React - bu foydalanuvchi interfeyslarini (UI) yaratish uchun Facebook (Meta) tomonidan ishlab chiqilgan mashhur JavaScript kutubxonasidir. React component-based (komponentli) arxitekturaga asoslangan.",
          "Har bir komponent o'zining holati (State) va tashqaridan keladigan parametrlari (Props)ga ega bo'lishi mumkin. State o'zgarganda, React virtual DOM-ni solishtirib, faqat o'zgargan qismini real sahifaga tezkorlik bilan chizadi.",
          "React 16.8 versiyasidan boshlab joriy etilgan 'Hooks' (hujayra-funksiyalar) funksional komponentlarda holatlarni boshqarish (useState) va hayotiy sikllar bilan ishlash (useEffect) imkonini berdi."
        ]
      }
    ]
  },
  {
    id: "oliy-matematika",
    title: "Oliy Matematika: Chiziqli Algebra va Analiz",
    author: "Prof. Dilshod Qodirov",
    category: "Matematika",
    description: "Ushbu qo'llanmada oliy o'quv yurtlari talabalari va matematika ixlosmandlari uchun matritsalar, determinantlar, chiziqli tenglamalar tizimlari hamda matematik analiz kirishi (funksiya limitlari va hosilalar) yoritilgan.",
    rating: 4.9,
    coverGradient: "from-blue-600 via-indigo-600 to-violet-700",
    pages: 50,
    readingTime: 80,
    language: "O'zbekcha",
    difficulty: "Murakkab",
    chapters: [
      {
        chapterTitle: "1-Bob: Matritsalar va Determinantlar",
        paragraphs: [
          "Matritsa - bu m ta satr va n ta ustundan tashkil topgan sonlarning to'g'ri burchakli jadvalidir. Matritsalar dasturlashda, grafika va 3D modellashtirishda keng qo'llaniladi.",
          "Matritsalarni qo'shish va ayirish faqat ularning o'lchamlari bir xil bo'lgandagina amalga oshiriladi. Ko'paytirish uchun esa birinchi matritsaning ustunlar soni ikkinchi matritsaning satrlar soniga teng bo'lishi shart. Bu qoida o'ta muhimdir.",
          "Kvadrat matritsalarning determinantlari (aniqlovchilari) hisoblanadi. 2x2 va 3x3 matritsalarning determinantlarini sarrus (uchburchak) usuli yoki algebraik to'ldiruvchilar yordamida tezda aniqlash mumkin.",
          "Chiziqli tenglamalar sistemasini yechishning bir necha klassik usullari mavjud: Kramer usuli (determinantlar orqali), Matritsa usuli (teskari matritsa yordamida) va Gauss usuli (noma'lumlarni ketma-ket yo'qotish orqali)."
        ]
      },
      {
        chapterTitle: "2-Bob: Matematik Analiz: Limitlar va Uzluksizlik",
        paragraphs: [
          "Funksiya limiti (argument biror qiymatga yaqinlashganda funksiyaning o'zini tutishi) matematik analizning poydevoridir. Biz buni lim f(x) = L ko'rinishida yozamiz.",
          "Limitlarni hisoblayotganda ko'pincha noaniqliklarga duch kelamiz, masalan [0/0] yoki [∞/∞]. Ushbu noaniqliklarni ochish uchun ko'phadlarni ko'paytuvchilarga ajratish, Lopital qoidasini qo'llash yoki ajoyib limitlardan foydalanish kerak bo'ladi.",
          "Birinchi ajoyib limit: lim (sin x)/x = 1 (bunda x intiladi 0 ga). Ikkinchi ajoyib limit esa e sonini keltirib chiqaradi: lim (1 + 1/x)^x = e (bunda x intiladi cheksizlikka).",
          "Agar funksiyaning biror nuqtadagi limiti uning shu nuqtadagi xususiy qiymatiga teng bo'lsa, funksiya shu nuqtada uzluksiz deb ataladi. Aks holda u uzilish nuqtasiga ega bo'ladi."
        ]
      },
      {
        chapterTitle: "3-Bob: Hosila va Integral tushunchalari",
        paragraphs: [
          "Funksiyaning hosilasi (Derivative) uning o'zgarish tezligini ko'rsatadi. Geometrik nuqtai nazardan hosila - funksiya grafigiga o'tkazilgan urinmaning burchak koeffitsiyentidir.",
          "Hosilaning fizik ma'nosi esa yo'ldan vaqt bo'yicha olingan hosila tezlikka tengligidadir: s'(t) = v(t). Te妖likdan olingan navbatdagi hosila esa tezlanishni beradi: v'(t) = a(t).",
          "Integral - bu hosilaning teskari amali bo'lib, egri chiziqli trapetsiyaning yuzasini hisoblashda ishlatiladi. Nyuton-Leybnits formulasi aniq integralni hisoblashda eng asosiy bog'lovchi hisoblanadi."
        ]
      }
    ]
  },
  {
    id: "ielts-vocabulary",
    title: "IELTS Vocabulary & Grammar Masterclass",
    author: "Shaxzod Alimov",
    category: "Ingliz Tili",
    description: "IELTS imtihonidan 7.0+ va undan yuqori natijani ko'zlaganlar uchun maxsus qo'llanma. Bu kitobda Speaking, Writing, Reading hamda Listening bo'limlarida qiyinchilik tug'diradigan advanced so'zlar va murakkab grammatika qoidalari tizimli yoritilgan.",
    rating: 4.7,
    coverGradient: "from-teal-500 via-emerald-600 to-cyan-700",
    pages: 35,
    readingTime: 50,
    language: "Ingliz-O'zbek",
    difficulty: "O'rta",
    chapters: [
      {
        chapterTitle: "Chapter 1: Academic Writing Task 2 Vocabulary",
        paragraphs: [
          "To achieve a high band score in IELTS Writing Task 2, you must demonstrate a rich lexical resource. Instead of using overused words like 'good', 'bad', or 'important', you should opt for sophisticated academic synonyms.",
          "For instance, replace 'important' with words like 'crucial', 'indispensable', 'paramount', or 'pivotal'. Instead of saying 'a big problem', write 'a pressing issue' or 'a formidable challenge'.",
          "When expressing cause and effect, instead of 'because of this, people are...', try 'Consequently, individuals are...' or 'This phenomenon acts as a catalyst for...'. This displays control over cohesive devices.",
          "Useful collocation structures: 'play a vital role in', 'pave the way for future developments', 'exert a profound influence on', and 'mitigate the adverse effects of'."
        ]
      },
      {
        chapterTitle: "Chapter 2: Essential Advanced Grammar Structures",
        paragraphs: [
          "Grammatical Range and Accuracy (GRA) constitutes 25% of your writing and speaking score. To hit Band 7 or 8, you need to naturally embed complex sentence patterns such as Inversion, Cleft Sentences, and Conditionals.",
          "Inversion adds emphasis. For example: 'Not only do governments need to enforce stricter laws, but they also must educate the public.' Note that the auxiliary verb precedes the subject.",
          "Another high-scoring pattern is the Third Conditional (for past regrets/unreal actions) and Mixed Conditionals. Example: 'Had local authorities taken proactive measures earlier, the community would not be facing such environmental crises today.'"
        ]
      },
      {
        chapterTitle: "Chapter 3: Speaking Idioms and Natural Collocations",
        paragraphs: [
          "The speaking environment is less formal than writing. To sound like a natural native speaker, you should master idiomatic expressions but use them correctly within context.",
          "Expressions like 'over the moon' (juda xursand), 'once in a blue moon' (juda kamdan-kam), or 'at the end of the day' (yakuniy tahlilda) are standard but should not be forced excessively into every sentence.",
          "Instead, focus on natural phrase collocations: 'to have a profound impact', 'to keep my fingers crossed', 'to learn things the hard way', or 'to be on the fence' (ikkilanmoq, hali qaror qabul qilmagan bo'lmoq)."
        ]
      }
    ]
  },
  {
    id: "kvant-fizikasi",
    title: "Kvant Fizikasi va Koinot Sirlari",
    author: "Dr. Ergash Rustamov",
    category: "Fizika",
    description: "Kvant nazariyasi qanday paydo bo'lgan? Mikrodunyo qaysi qonuniyatlarga bo'ysunadi? Ushbu o'quv qo'llanma relyativistik mexanika, kvant superpozitsiyasi, Shredinger korobkasi va relyativistik koinot modelini sodda tilda tushuntiradi.",
    rating: 4.9,
    coverGradient: "from-purple-600 via-fuchsia-700 to-pink-800",
    pages: 48,
    readingTime: 75,
    language: "O'zbekcha",
    difficulty: "Murakkab",
    chapters: [
      {
        chapterTitle: "1-Bob: Kvant Inqilobi va Plank Doimiysi",
        paragraphs: [
          "XIX asr oxirida fiziklar tabiatdagi deyarli barcha hodisalar Nyuton mexanikasi va Maksvell elektromagnit nazariyasi bilan to'liq tushuntirildi deb o'ylashgan edi. Ammo mutlaq qora jismning nurlanishi muammosi klassik fizika inqirozini keltirib chiqardi.",
          "1900-yilda Maks Plank energiya uzluksiz emas, balki alohida porsiyalar - kvantlar (yoki paketlar) holatida tarqalishini taklif qildi. Bu energiya formulasini berdi: E = h·ν, bu yerda h - Plank doimiysi.",
          "Plank doimiysi h o'ta kichik miqdor bo'lib, uning qiymati taxminan 6.626 x 10^-34 J·s ga teng. Aynan ushbu doimiy mikrodunyodagi barcha kvant jarayonlarining o'lchamini belgilaydi."
        ]
      },
      {
        chapterTitle: "2-Bob: Superpozitsiya va Shredinger mushugi",
        paragraphs: [
          "Kvant fizikasining eng g'aroyib xususiyatlaridan biri bu Superpozitsiyadir. Mikrozarra bir vaqtning o'zida bir nechta holatda yoki nuqtada bo'lishi mumkin. Zarra faqat o'lchov (kuzatish) amalga oshirilgandagina muayyan bir holatni tanlaydi (to'lqin funksiyasi kollaps bo'ladi).",
          "Ervin Shredinger ushbu paradoksni ko'rgazmali qilish uchun o'zining mashhur xayoliy tajribasini taklif qilgan: Idish ichidagi mushuk, radioaktiv element parchalanishi sababli zahar solingan flakon bilan birga joylashgan. Zarra superpozitsiya holatida bo'lganda mushuk ham bir vaqtning o'zida ham tirik, ham o'lik holatida bo'ladi deb hisoblanadi."
        ]
      },
      {
        chapterTitle: "3-Bob: Kvant Chigalligi (Quantum Entanglement)",
        paragraphs: [
          "Kvant chigalligi - ikki yoki undan ortiq mikrozarraning o'zaro shunday bog'lanib qolishiki, ularning birini o'zgartirish, oraliq masofadan qat'i nazar (hatto koinotning ikki cheti bo'lsa ham), shu zahoti ikkinchisining holatiga ta'sir qiladi.",
          "Albert Eynshteyn buni dastlab rad etib, 'masofadagi g'aroyib ta'sir' (spooky action at a distance) deb atagan. Ammo zamonaviy kvant tajribalari bu hodisaning mutlaqo real ekanligini isbotladi va bugungi kunda bu kvant kompyuterlari hamda o'ta xavfsiz kvant aloqa tarmoqlarini yaratish uchun asos bo'lmoqda."
        ]
      }
    ]
  },
  {
    id: "moliya-asoslari",
    title: "Moliyaviy Savodxonlik va Shaxsiy Investitsiyalar",
    author: "Zoirbek Yo'ldoshev",
    category: "Moliyaviy Savodxonlik",
    description: "Nima uchun ba'zi odamlar doimiy qarzdorlikda yashaydi, boshqalari esa boyib boradi? Ushbu kitob aktivlar va passivlar farqi, inflyatsiyadan himoyalanish, shaxsiy byudjetni rejalashtirish va murakkab foizning kuchi haqida haqiqiy saboqlarni beradi.",
    rating: 4.6,
    coverGradient: "from-emerald-500 via-teal-600 to-indigo-700",
    pages: 38,
    readingTime: 45,
    language: "O'zbekcha",
    difficulty: "Boshlang'ich",
    chapters: [
      {
        chapterTitle: "1-Bob: Pul Psixologiyasi va Aktivlar/Passivlar",
        paragraphs: [
          "Moliyaviy mustaqillikka erishishning birinchi qadami pulga bo'lgan munosabatni va uning psixologik tabiatini o'zgartirishdir. Pul - bu shunchaki tovar ayirboshlash vositasi emas, balki erkinlikni sotib oladigan energiyadir.",
          "Robert Kiosakining ta'rifiga ko'ra: Aktiv - bu sizning cho'ntagingizga pul olib keladigan narsadir. Passiv esa sizning cho'ntagingizdan pul olib ketadigan narsadir. Ko'pchilik o'zining shaxsiy uyini aktiv deb o'ylaydi, aslida u soliqlari va ta'mirlash xarajatlari tufayli passiv hisoblanadi (agar u ijaraga berilmagan bo'lsa).",
          "Boy bo'lish uchun siz daromadlaringizni passivlarni ko'paytirishga emas, balki dividend, ijara haqi yoki biznes ulushlari keltiradigan haqiqiy aktivlarni sotib olishga sarflashingiz kerak."
        ]
      },
      {
        chapterTitle: "2-Bob: Murakkab Foiz va Inflyatsiya",
        paragraphs: [
          "Albert Eynshteyn murakkab foizni (Compound Interest) 'dunyoning sakkizinchi mo'jizasi' deb atagan edi. Kimki uning kuchini tushunsa pul ishlaydi, kim tushunmasa jarima (foiz) to'laydi.",
          "Murakkab foiz - bu foizdan hisoblangan navbatdagi foizlardir. Kichik miqdordagi pulni muntazam reinvestitsiya qilish uzoq muddatda ulkan boylikka aylanadi.",
          "Masalan, har oyda $100 dan uncha katta bo'lmagan summani 10% yillik daromadli aktivga qo'yib, dividends reinvestitsiya qilinsa, 30 yildan keyin bu jamg'arma astronomik summani tashkil etadi."
        ]
      },
      {
        chapterTitle: "3-Bob: Diversifikatsiya va Xavflarni boshqarish",
        paragraphs: [
          "Investitsiyada eng oltin qoida: 'Hamma tuxumlarni bitta savatga solmang.' Bu Diversifikatsiya deb ataladi. Mablag'ingizni bank depozitlari, aksiyalar, ko'chmas mulk va oltin o'rtasida taqsimlang.",
          "Investitsiya qilishdan oldin sizda kamida 6 oylik xarajatlaringizni qoplaydigan 'Xavfsizlik yostig'i' (emergency fund) bo'lishi lozim. Bu sizni kutilmagan iqtisodiy inqiroz yoki ishsiz qolish davlarida qiyinchilikdan asraydi."
        ]
      }
    ]
  },
  {
    id: "organik-kimyo",
    title: "Organik Kimyo sirlari va Reaksiyalar",
    author: "Noila To'rayeva",
    category: "Kimyo",
    description: "Kimyoning eng qiziqarli sohalaridan birining o'quv qo'llanmasi. Uglerod birikmalari, polimerlar sirlari, aminokislotalar va dorilar ishlab chiqarish formulalarining asosi tushunarli usullarda taqdim etiladi.",
    rating: 4.5,
    coverGradient: "from-rose-500 via-pink-600 to-red-700",
    pages: 40,
    readingTime: 55,
    language: "O'zbekcha",
    difficulty: "O'rta",
    chapters: [
      {
        chapterTitle: "1-Bob: Uglerod Atomining Mo'jizasi",
        paragraphs: [
          "Uglerod (C) davriy jadvalning 6-elementi bo'lib, hayotning poydevori hisoblanadi. U o'zining 4 ta valentli elektroni yordamida zanjirlar, halqalar hamda tarmoqlangan murakkab tuzilmalarni hosil qila oladi.",
          "Organik kimyoning eng oddiy vakillari - uglevodorodlardir. Ular to'yingan (alkanlar), to'yinmagan (alkenlar, alkinlar) va aromatik (arenlar) birikmalarga bo'linadi.",
          "Gibridlanish tushunchasi organik molekulalarning fazoviy tuzilishini tushuntiradi. sp3, sp2, va sp gibridlanishlar mos ravishda tetraedr, yassi uchburchak hamda chiziqli geometriyaga mos keladi."
        ]
      },
      {
        chapterTitle: "2-Bob: Funksional Guruhlar va Reaksiyalar",
        paragraphs: [
          "Molekuladagi biror aniq xususiyatni belgilaydigan guruh - Funksional guruh deyiladi. Masalan, spirtlarda gidroksil guruhi (-OH), aldegidlarda karbonil guruhi (-CHO), va karbon kislotalarda karboksil guruhi (-COOH) mavjud.",
          "Har bir guruh o'ziga xos kimyoviy reaksiyalarga kirishadi. Nukleofil o'rin almashinish (SN1/SN2) va elektrofil birikish (AdE) reaksiyalari mexanizmlari organik kimyoda asosiy poydevor hisoblanadi."
        ]
      },
      {
        chapterTitle: "3-Bob: Tabiiy Polimerlar va Hayot Kimyosi",
        paragraphs: [
          "Biz har kuni iste'mol qiladigan taomlarimiz - oqsillar, uglevodlar va yog'lar aslida murakkab organik birikmalardir. Oqsillar aminokislotalarning peptid bog'lanish yordamida hosil bo'lgan polimerlaridir.",
          "DNK (dezoksiribonuklein kislota) hamda RNK esa irsiy axborotimizni saqlaydigan nuklein kislotalar bo'lib, polimer zanjirlardan tashkil topadi. Ushbu tuzilmalarni tushunish zamonaviy bioinformatika va farmakologiyaning poydevoridir."
        ]
      }
    ]
  }
];

export const mockForumInitial: any[] = [
  {
    id: "post-1",
    bookId: "js-asoslari",
    username: "Akbarjon",
    userAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Akbarjon",
    text: "Menga bu kitobdagi asinxronlikni tushuntirish bobidagi misollar juda ham ma'qul keldi. 'Event Loop' tushunchasini nihoyat chuqur anglab yetdim. Tushunmaganlar bo'lsa yozinglar, birga muhokama qilamiz!",
    date: "2026-06-18T10:15:00-07:00",
    likes: 5,
    likedBy: ["Muxammadali"],
    replies: [
      {
        id: "rep-1",
        username: "Laziza",
        userAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Laziza",
        text: "Menga ham 2-bob juda yoqdi! Ayniqsa async/await bo'limi tushunarli yozilgan ekan.",
        date: "2026-06-18T11:30:00-07:00"
      }
    ]
  },
  {
    id: "post-2",
    bookId: "oliy-matematika",
    username: "Sherzod_Dev",
    userAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sherzod_Dev",
    text: "Matritsalarni ko'paytirish bo'yicha amaliy mashqlarni qayerdan topsak bo'ladi? Qo'llanma juda ajoyib yozilgan, ammo ko'proq formula va hisob-kitoblar kerak.",
    date: "2026-06-17T14:22:00-07:00",
    likes: 3,
    likedBy: [],
    replies: [
      {
        id: "rep-2",
        username: "Prof. Dilshod",
        userAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Dilshod",
        text: "Salom Sherzod! Yaqin kunlarda kitobga qo'shimcha amaliy hisoblash topshiriqlari va PDF yuklamalarini qo'shishni rejalashtirmoqdamiz. Kuzatib boring!",
        date: "2026-06-17T16:05:00-07:00"
      }
    ]
  },
  {
    id: "post-3",
    bookId: "ielts-vocabulary",
    username: "Madina_IELTS",
    userAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Madina_IELTS",
    text: "Inversion va Cleft sentences bo'yicha IELTS Writing Task 2 da qo'llaganlar bormi? Haqiqatan ham ball ko'tarilishiga yordam beradimi?",
    date: "2026-06-19T06:40:00-07:00",
    likes: 8,
    likedBy: ["Akbarjon"],
    replies: [
      {
        id: "rep-3",
        username: "Jasur_7.5",
        userAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Jasur",
        text: "Ha albatta! Men o'z imtihonimda ikkita gapda Inversion va bitta Cleft sentence ishlatganman. GRA (Grammar) bo'yicha 8.0 berishgan.",
        date: "2026-06-19T07:15:00-07:00"
      }
    ]
  }
];
