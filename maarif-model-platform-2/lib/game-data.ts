export const literaturePeriods = [
  { id: "islamiyet-oncesi", name: "İslamiyet Öncesi Türk Edebiyatı", icon: "🏛️", color: "cyan" },
  { id: "halk-edebiyati", name: "Halk Edebiyatı", icon: "🎭", color: "green" },
  { id: "divan-edebiyati", name: "Divan Edebiyatı", icon: "🕌", color: "purple" },
  { id: "tanzimat", name: "Tanzimat Edebiyatı", icon: "📖", color: "amber" },
  { id: "servet-i-funun", name: "Servet-i Fünun", icon: "✍️", color: "rose" },
  { id: "fecr-i-ati", name: "Fecr-i Ati", icon: "🌅", color: "pink" },
  { id: "milli-edebiyat", name: "Millî Edebiyat", icon: "🇹🇷", color: "red" },
  { id: "cumhuriyet", name: "Cumhuriyet Edebiyatı", icon: "📚", color: "orange" },
]

export const writersByPeriod = {
  "islamiyet-oncesi": [
    { name: "Dede Korkut", works: ["Dede Korkut Hikâyeleri"] },
    { name: "Orhun Yazıtları", works: ["Kültigin Yazıtı", "Bilge Kağan Yazıtı"] },
    { name: "Kaşgarlı Mahmut", works: ["Dîvânu Lugâti't-Türk"] },
    { name: "Yusuf Has Hacib", works: ["Kutadgu Bilig"] },
  ],
  "halk-edebiyati": [
    { name: "Yunus Emre", works: ["Risâletü'n-Nushiyye", "Dîvân"] },
    { name: "Karacaoğlan", works: ["Çeşitli Türküler"] },
    { name: "Köroğlu", works: ["Köroğlu Destanı"] },
    { name: "Pir Sultan Abdal", works: ["Çeşitli Nefesler"] },
    { name: "Âşık Veysel", works: ["Uzun İnce Bir Yoldayım", "Kara Toprak"] },
  ],
  "divan-edebiyati": [
    { name: "Fuzuli", works: ["Leylâ vü Mecnun", "Beng ü Bâde", "Dîvân"] },
    { name: "Baki", works: ["Dîvân"] },
    { name: "Nef'i", works: ["Dîvân", "Sihamü'l-Kazâ"] },
    { name: "Nedim", works: ["Dîvân"] },
    { name: "Şeyh Galip", works: ["Hüsn ü Aşk", "Dîvân"] },
  ],
  tanzimat: [
    { name: "Namık Kemal", works: ["İntibah", "Vatan Yahut Silistre", "Cezmi"] },
    { name: "Şinasi", works: ["Şair Evlenmesi"] },
    { name: "Ziya Paşa", works: ["Terkib-i Bend", "Terci-i Bend"] },
    { name: "Ahmet Mithat Efendi", works: ["Felatun Bey ile Rakım Efendi", "Hasan Mellah"] },
    { name: "Recaizade Mahmut Ekrem", works: ["Araba Sevdası"] },
  ],
  "servet-i-funun": [
    { name: "Tevfik Fikret", works: ["Şermin", "Haluk'un Bayramı", "Sis"] },
    { name: "Halit Ziya Uşaklıgil", works: ["Mai ve Siyah", "Aşk-ı Memnu", "Kırık Hayatlar"] },
    { name: "Cenap Şahabettin", works: ["Peri Kızı", "Sahil"] },
    { name: "Mehmet Rauf", works: ["Eylül", "Genç Kız Kalbi"] },
  ],
  "fecr-i-ati": [
    { name: "Ahmet Haşim", works: ["Piyale", "Göl Saatleri"] },
    { name: "Yakup Kadri Karaosmanoğlu", works: ["Sodom ve Gomore", "Yaban", "Kiralık Konak"] },
    { name: "Refik Halit Karay", works: ["Memleket Hikâyeleri", "İstanbul'un Bir Yüzü"] },
  ],
  "milli-edebiyat": [
    { name: "Mehmet Emin Yurdakul", works: ["Ben Bir Türk'üm", "Tan Sesleri"] },
    { name: "Ziya Gökalp", works: ["Kızıl Elma", "Altın Işık"] },
    { name: "Ömer Seyfettin", works: ["Primo Türk Çocuğu", "Bomba", "Kaşağı"] },
    { name: "Halide Edip Adıvar", works: ["Sinekli Bakkal", "Ateşten Gömlek", "Vurun Kahpeye"] },
  ],
  cumhuriyet: [
    { name: "Yahya Kemal Beyatlı", works: ["Kendi Gök Kubbemiz", "Açık Deniz"] },
    { name: "Ahmet Hamdi Tanpınar", works: ["Huzur", "Saatleri Ayarlama Enstitüsü", "Beş Şehir"] },
    { name: "Orhan Veli Kanık", works: ["Garip", "Vazgeçemediğim", "Karşı"] },
    { name: "Necip Fazıl Kısakürek", works: ["Çile", "Kaldırımlar"] },
    { name: "Sait Faik Abasıyanık", works: ["Alemdağ'da Var Bir Yılan", "Medarı Maişet Motoru"] },
    { name: "Yaşar Kemal", works: ["İnce Memed", "Yer Demir Gök Bakır", "Binboğalar Efsanesi"] },
    { name: "Attilâ İlhan", works: ["Sisler Bulvarı", "Sokaktaki Adam"] },
    { name: "Nazım Hikmet", works: ["835 Satır", "Memleketimden İnsan Manzaraları"] },
  ],
}

export const famousPoems = [
  {
    title: "Memleketimden İnsan Manzaraları",
    author: "Nazım Hikmet",
    lines: [
      "Memleket elden gidiyor deme paşam",
      "Memleket bizim elimizde sayın paşam",
      "Liman kömür yüklü",
      "demiryolları yeni döşeli",
    ],
    missing: [1, 3],
  },
  {
    title: "Sessiz Gemi",
    author: "Yahya Kemal",
    lines: [
      "Geçer gökte yığın yığın bulutlar",
      "Seyrederken alakalı dalgaları",
      "Vuruldum bir titreyişle derinlerde",
      "Derinde karanlıklar inen geminin",
    ],
    missing: [0, 2],
  },
  {
    title: "Ben Bir Ağacım",
    author: "Orhan Veli",
    lines: ["Ben bir ağacım", "Yapraklarımı dökersem", "Sonbaharda ölmem için", "Baharda yeşil yapraklar açarım"],
    missing: [1, 3],
  },
  {
    title: "Rindlerin Akşamı",
    author: "Ahmet Haşim",
    lines: [
      "Uzaklarda nağme-i hâb uyutur suları",
      "Rindlerin akşamı, şairlerin akşamı",
      "Başlar birdenbire bu uzun akşam",
      "Bir şarkı yakar, canlar yanar derin bir heyecanla",
    ],
    missing: [0, 2],
  },
  {
    title: "Yunus Emre'den",
    author: "Yunus Emre",
    lines: ["İlim ilim bilmektir", "İlim kendin bilmektir", "Sen kendini bilmezsin", "Ya nice okumaktır"],
    missing: [1, 3],
  },
]

export const literaryTerms = [
  { term: "Mecaz", definition: "Bir sözün asıl anlamının dışında başka bir anlamda kullanılması", difficulty: "easy" },
  {
    term: "İstiare",
    definition: "Benzetmenin kapalı şekilde yapılması, benzeyen ve benzeme yönünün belirtilmemesi",
    difficulty: "medium",
  },
  {
    term: "Kinaye",
    definition: "Bir sözün hem gerçek hem de mecaz anlamda kullanılarak iki anlam taşıması",
    difficulty: "medium",
  },
  { term: "Teşbih", definition: "Benzetme sanatı, bir şeyin başka bir şeye benzetilmesi", difficulty: "easy" },
  { term: "Mübalağa", definition: "Abartma sanatı, bir durumun olduğundan fazla gösterilmesi", difficulty: "easy" },
  { term: "Tezat", definition: "Karşıt anlamlı sözcüklerin bir arada kullanılması", difficulty: "medium" },
  { term: "Tecahül-i Arif", definition: "Bildiği halde bilmezden gelme", difficulty: "hard" },
  { term: "Tevriye", definition: "Bir kelimenin iki farklı anlamını aynı anda çağrıştırma", difficulty: "hard" },
  {
    term: "Hüsn-i Talil",
    definition: "Bir olayın gerçek sebebini gizleyip hayali bir sebep gösterme",
    difficulty: "hard",
  },
  { term: "İntak", definition: "Cansız varlıklara konuşma özelliği verme", difficulty: "medium" },
  { term: "Teşhis", definition: "Cansız varlıklara canlı özellikleri verme", difficulty: "medium" },
  { term: "Telmih", definition: "Tarihi veya edebi bir olaya dolaylı gönderme yapma", difficulty: "hard" },

  { term: "Nazım Birimi", definition: "Şiirin bölümlenme şekli (dize, bent, dörtlük)", difficulty: "easy" },
  { term: "Aruz", definition: "Hecelerin uzun-kısa oluşuna dayanan şiir ölçüsü", difficulty: "medium" },
  { term: "Hece", definition: "Hecelerin sayısına dayanan şiir ölçüsü", difficulty: "easy" },
  { term: "Kafiye", definition: "Dizelerin sonunda oluşan ses benzerliği", difficulty: "easy" },
  {
    term: "Redif",
    definition: "Kafiyelikten sonra aynen tekrar eden kelime veya kelime grupları",
    difficulty: "medium",
  },
  { term: "Nazım Şekli", definition: "Şiirin dış yapısı (gazel, kaside, serbest vs.)", difficulty: "medium" },

  { term: "Gerçek Anlam", definition: "Kelimenin sözlükteki ilk ve asıl anlamı", difficulty: "easy" },
  { term: "Yan Anlam", definition: "Kelimenin gerçek anlamı dışında kazandığı anlamlar", difficulty: "easy" },
  { term: "Mecaz Anlam", definition: "Kelimenin benzetme yoluyla kazandığı yan anlam", difficulty: "medium" },
  { term: "Çağrışım", definition: "Bir kelimenin zihnimizde uyandırdığı başka kavramlar", difficulty: "medium" },
]

export const gameTypes = [
  {
    id: "yazar-eser",
    name: "Yazar-Eser Eşleştirme",
    description: "Yazarları eserleriyle eşleştir",
    icon: "📚",
    color: "amber",
  },
  {
    id: "siir-tamamla",
    name: "Şiir Tamamla",
    description: "Ünlü şiirlerin eksik mısralarını bul",
    icon: "✨",
    color: "rose",
  },
  {
    id: "edebi-terim",
    name: "Edebi Terimler",
    description: "Tanımlardan edebi terimleri bul",
    icon: "🧠",
    color: "orange",
  },
]

export const achievements = [
  { id: "first-game", name: "İlk Oyun", description: "İlk edebiyat oyununu tamamla", icon: "🎯", points: 50 },
  {
    id: "perfect-match",
    name: "Mükemmel Eşleşme",
    description: "Tüm yazar-eser eşleşmelerini doğru yap",
    icon: "💯",
    points: 100,
  },
  { id: "poem-master", name: "Şiir Ustası", description: "10 şiiri eksiksiz tamamla", icon: "✨", points: 150 },
  { id: "term-expert", name: "Terim Uzmanı", description: "Tüm edebi terimleri öğren", icon: "🧠", points: 200 },
  { id: "streak-14", name: "14 Günlük Seri", description: "14 gün üst üste giriş yap", icon: "🔥", points: 150 },
]

export const gradeTopics = {
  "9": {
    periods: ["islamiyet-oncesi", "halk-edebiyati", "divan-edebiyati"],
    topics: ["Şiir Bilgisi", "Anlam Bilgisi", "Sözcükte Anlam", "Cümlede Anlam", "Edebi Sanatlar Temel"],
    writers: ["Yunus Emre", "Karacaoğlan", "Fuzuli", "Baki", "Kaşgarlı Mahmut"],
  },
  "10": {
    periods: ["halk-edebiyati", "divan-edebiyati", "tanzimat"],
    topics: [
      "Halk Edebiyatı Nazım Şekilleri",
      "Divan Edebiyatı Nazım Şekilleri",
      "Tanzimat Başlangıcı",
      "Metin Türleri",
    ],
    writers: ["Yunus Emre", "Köroğlu", "Fuzuli", "Nedim", "Şinasi", "Namık Kemal", "Ziya Paşa"],
  },
  "11": {
    periods: ["tanzimat", "servet-i-funun", "fecr-i-ati", "milli-edebiyat"],
    topics: ["Tanzimat Edebiyatı", "Servet-i Fünun", "Fecr-i Ati", "Milli Edebiyat", "Roman ve Hikaye"],
    writers: [
      "Namık Kemal",
      "Ahmet Mithat Efendi",
      "Tevfik Fikret",
      "Halit Ziya Uşaklıgil",
      "Ahmet Haşim",
      "Mehmet Emin Yurdakul",
      "Ömer Seyfettin",
    ],
  },
  "12": {
    periods: ["milli-edebiyat", "cumhuriyet"],
    topics: ["Cumhuriyet Dönemi Edebiyatı", "Modern Türk Şiiri", "Roman Analizi", "Dünya Edebiyatı", "Edebi Akımlar"],
    writers: [
      "Yahya Kemal Beyatlı",
      "Ahmet Hamdi Tanpınar",
      "Orhan Veli Kanık",
      "Nazım Hikmet",
      "Sait Faik Abasıyanık",
      "Yaşar Kemal",
      "Necip Fazıl Kısakürek",
    ],
  },
}

export const questionsByGrade = {
  "9": [
    {
      question: "Aşağıdaki edebi sanatlardan hangisi 'abartma' anlamına gelir?",
      options: ["A) Teşbih", "B) Mübalağa", "C) Kinaye", "D) Mecaz", "E) Tezat"],
      correct: 1,
    },
    {
      question: "'Dize' şiirde neyi ifade eder?",
      options: ["A) Şiirin bir satırı", "B) Şiirin konusu", "C) Kafiye düzeni", "D) Nazım şekli", "E) Ölçü"],
      correct: 0,
    },
    {
      question: "Yunus Emre hangi dönem şairidir?",
      options: ["A) Tanzimat", "B) Halk Edebiyatı", "C) Divan", "D) Cumhuriyet", "E) Servet-i Fünun"],
      correct: 1,
    },
    {
      question: "'Benzetme' sanatına ne ad verilir?",
      options: ["A) İstiare", "B) Kinaye", "C) Teşbih", "D) Mecaz", "E) Mübalağa"],
      correct: 2,
    },
    {
      question: "Bir kelimenin sözlükteki ilk anlamına ne denir?",
      options: ["A) Yan anlam", "B) Mecaz anlam", "C) Gerçek anlam", "D) Terim anlam", "E) Çağrışım"],
      correct: 2,
    },
    {
      question: "Halk edebiyatında 'dörtlük' kaç dizeden oluşur?",
      options: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 6"],
      correct: 2,
    },
    {
      question: "'Dede Korkut Hikâyeleri' hangi döneme aittir?",
      options: ["A) Divan", "B) İslamiyet Öncesi", "C) Tanzimat", "D) Cumhuriyet", "E) Halk Edebiyatı"],
      correct: 1,
    },
    {
      question: "Kaşgarlı Mahmut'un 'Dîvânu Lugâti't-Türk' eseri ne türdür?",
      options: ["A) Sözlük", "B) Roman", "C) Şiir", "D) Tiyatro", "E) Destan"],
      correct: 0,
    },
    {
      question: "Yunus Emre'nin şiirlerinde hangi tema ön plandadır?",
      options: ["A) Aşk ve tasavvuf", "B) Savaş", "C) Tabiat", "D) Şehir yaşamı", "E) Zenginlik"],
      correct: 0,
    },
    {
      question: "'Kafiye' şiirde neyi ifade eder?",
      options: [
        "A) Dizelerin sonundaki ses benzerliği",
        "B) Nazım şekli",
        "C) Şiirin konusu",
        "D) Ölçü sistemi",
        "E) Bent sayısı",
      ],
      correct: 0,
    },
    {
      question: "Fuzuli'nin ünlü mesnevisi hangisidir?",
      options: ["A) Hüsn ü Aşk", "B) Leylâ vü Mecnun", "C) Şehname", "D) Destan", "E) Gazel"],
      correct: 1,
    },
    {
      question: "Aruz ölçüsü hangi özelliğe dayanır?",
      options: ["A) Hece sayısı", "B) Uzun-kısa hece", "C) Kafiye", "D) Redif", "E) Nazım birimi"],
      correct: 1,
    },
    {
      question: "Hece ölçüsünde dize hangi hece sayılarından oluşabilir?",
      options: ["A) Sadece 8", "B) Sadece 11", "C) 4+4, 6+5, 7+7, 8+8 vb.", "D) Sadece 7", "E) Sadece 5"],
      correct: 2,
    },
    {
      question: "Teşhis sanatı nedir?",
      options: ["A) Abartma", "B) Cansızlara canlı özelliği verme", "C) Benzetme", "D) Karşıtlık", "E) Gizli anlatım"],
      correct: 1,
    },
    {
      question: "İstiare hangi sanata benzer?",
      options: ["A) Mübalağa", "B) Kinaye", "C) Teşbih", "D) Tezat", "E) İntak"],
      correct: 2,
    },
    {
      question: "'Kutadgu Bilig' eseri kimin eseridir?",
      options: ["A) Kaşgarlı Mahmut", "B) Yusuf Has Hacib", "C) Dede Korkut", "D) Fuzuli", "E) Baki"],
      correct: 1,
    },
    {
      question: "Divan şiirinde 'matla' nedir?",
      options: ["A) Son beyit", "B) İlk beyit", "C) Ortadaki beyit", "D) Makta", "E) Nesib"],
      correct: 1,
    },
    {
      question: "'Karacaoğlan' hangi dönem ozanıdır?",
      options: ["A) Divan", "B) Halk Edebiyatı", "C) Tanzimat", "D) Cumhuriyet", "E) İslamiyet Öncesi"],
      correct: 1,
    },
    {
      question: "Gerçek anlam ile mecaz anlam arasındaki fark nedir?",
      options: [
        "A) Mecaz yan anlamdır",
        "B) Aynı şeydir",
        "C) Gerçek anlam yoktur",
        "D) Mecaz ilk anlamdır",
        "E) Fark yoktur",
      ],
      correct: 0,
    },
    {
      question: "Şiirde 'bent' neyi ifade eder?",
      options: ["A) Bir satır", "B) Dörtlük", "C) Nazım birimi/kıta", "D) Kafiye", "E) Redif"],
      correct: 2,
    },
    {
      question: "Türk edebiyatında ilk yazılı eser hangisidir?",
      options: ["A) Divan", "B) Orhun Yazıtları", "C) Dede Korkut", "D) Kutadgu Bilig", "E) Gazel"],
      correct: 1,
    },
    {
      question: "Halk şiirinde 'koşma' en az kaç dörtlükten oluşur?",
      options: ["A) En az 3", "B) Sadece 2", "C) 1", "D) 5", "E) 10"],
      correct: 0,
    },
    {
      question: "Yunus Emre'nin dili hangi özelliktedir?",
      options: ["A) Ağır Arapça", "B) Sade Türkçe", "C) Farsça ağır", "D) Osmanlıca", "E) Karma"],
      correct: 1,
    },
    {
      question: "'Münacaat' ne demektir?",
      options: ["A) Şikayet", "B) Allah'a yakarış", "C) Övgü", "D) Ağıt", "E) Sevinç"],
      correct: 1,
    },
    {
      question: "Dede Korkut Hikâyeleri kaç boydan oluşur?",
      options: ["A) 10", "B) 12", "C) 15", "D) 20", "E) 8"],
      correct: 1,
    },
    {
      question: "Şiirde anlam kapalılığı hangi akımın özelliğidir?",
      options: ["A) Gerçekçilik", "B) Sembolizm", "C) Natüralizm", "D) Romantizm", "E) Klasisizm"],
      correct: 1,
    },
    {
      question: "Halk edebiyatında 'türkü' hangi konuları işler?",
      options: ["A) Sadece aşk", "B) Sadece tabiat", "C) Günlük yaşam, aşk, doğa", "D) Sadece din", "E) Savaş"],
      correct: 2,
    },
    {
      question: "'Mecaz-ı Mürsel' neyi ifade eder?",
      options: ["A) Benzetme olmadan mecaz kullanma", "B) Kapalı benzetme", "C) Abartma", "D) Karşıtlık", "E) İntak"],
      correct: 0,
    },
    {
      question: "Divan şiirinde 'kaside' en az kaç beyitten oluşur?",
      options: ["A) 5-7", "B) En az 15", "C) 10", "D) 3-5", "E) Sınırsız"],
      correct: 1,
    },
    {
      question: "Köroğlu kimdir?",
      options: ["A) Divan şairi", "B) Halk ozanı/destanı", "C) Romancı", "D) Tiyatro yazarı", "E) Öykücü"],
      correct: 1,
    },
    {
      question: "'İlim ilim bilmektir' dizesi kime aittir?",
      options: ["A) Fuzuli", "B) Yunus Emre", "C) Baki", "D) Nedim", "E) Karacaoğlan"],
      correct: 1,
    },
    {
      question: "Halk edebiyatında 'mani' hangi kafiye düzenine sahiptir?",
      options: ["A) aaaa", "B) abab", "C) aaba", "D) abba", "E) abcd"],
      correct: 2,
    },
    {
      question: "Baki hangi dönemin şairidir?",
      options: ["A) Halk", "B) Divan (Klasik Dönem)", "C) Tanzimat", "D) Cumhuriyet", "E) İslamiyet Öncesi"],
      correct: 1,
    },
    {
      question: "'Tevriye' sanatı nedir?",
      options: [
        "A) Bir kelimenin iki anlamını birden çağrıştırma",
        "B) Abartma",
        "C) Benzetme",
        "D) Karşıtlık",
        "E) Canlı özellik verme",
      ],
      correct: 0,
    },
    {
      question: "Şiirde 'mısra' neyi ifade eder?",
      options: ["A) Dörtlük", "B) Bent", "C) Dize", "D) Beyit", "E) Nazım"],
      correct: 2,
    },
    {
      question: "'Gazel' hangi ölçüyle yazılır?",
      options: ["A) Hece", "B) Aruz", "C) Serbest", "D) Karma", "E) Hepsi"],
      correct: 1,
    },
    {
      question: "Halk edebiyatında 'semai' kaç bentlidir?",
      options: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 6"],
      correct: 1,
    },
    {
      question: "'Telmih' sanatı nedir?",
      options: ["A) Tarihi olaya gönderme", "B) Abartma", "C) Benzetme", "D) Karşıtlık", "E) Kinaye"],
      correct: 0,
    },
    {
      question: "Orhun Yazıtları hangi alfabeyle yazılmıştır?",
      options: ["A) Arap", "B) Latin", "C) Göktürk", "D) Uygur", "E) Kiril"],
      correct: 2,
    },
    {
      question: "'Hüsn-i Talil' nedir?",
      options: [
        "A) Gerçek sebebi gizleyip hayali sebep gösterme",
        "B) Abartma",
        "C) Benzetme",
        "D) Karşıtlık",
        "E) Mübalağa",
      ],
      correct: 0,
    },
    {
      question: "'Pir Sultan Abdal' hangi dönem ozanıdır?",
      options: ["A) Divan", "B) Halk Edebiyatı (Alevi-Bektaşi)", "C) Tanzimat", "D) Cumhuriyet", "E) İslamiyet Öncesi"],
      correct: 1,
    },
    {
      question: "Divan edebiyatında şiirlerin dili nasıldır?",
      options: [
        "A) Sade Türkçe",
        "B) Arapça-Farsça karışık ağır dil",
        "C) Sadece Türkçe",
        "D) Sadece Arapça",
        "E) Latin",
      ],
      correct: 1,
    },
    {
      question: "'Beyit' ne demektir?",
      options: ["A) Tek dize", "B) İki dize", "C) Üç dize", "D) Dörtlük", "E) Bent"],
      correct: 1,
    },
    {
      question: "Halk edebiyatında 'varsağı' hangi nazım türüdür?",
      options: ["A) Lirik", "B) Didaktik", "C) Koşma türü", "D) Destan", "E) Mani"],
      correct: 2,
    },
    {
      question: "'İntak' sanatı nedir?",
      options: ["A) Cansızlara konuşturma", "B) Abartma", "C) Benzetme", "D) Karşıtlık", "E) Kinaye"],
      correct: 0,
    },
    {
      question: "Fuzuli'nin 'Beng ü Bâde' eseri ne türdür?",
      options: ["A) Roman", "B) Mesnevi", "C) Hikaye", "D) Tiyatro", "E) Anı"],
      correct: 1,
    },
    {
      question: "'Makta' divan şiirinde neyi ifade eder?",
      options: [
        "A) İlk beyit",
        "B) Son beyit (şairin mahlasının geçtiği)",
        "C) Ortadaki beyit",
        "D) Matla",
        "E) Nesib",
      ],
      correct: 1,
    },
    {
      question: "Halk şiirinde 'uyak' neyi ifade eder?",
      options: ["A) Kafiye", "B) Redif", "C) Nazım", "D) Bent", "E) Dize"],
      correct: 0,
    },
    {
      question: "'Tezat' sanatı nedir?",
      options: [
        "A) Karşıt anlamlı kelimeleri bir arada kullanma",
        "B) Abartma",
        "C) Benzetme",
        "D) Canlı özellik verme",
        "E) Kinaye",
      ],
      correct: 0,
    },
    {
      question: "'Kinaye' sanatında kaç anlam vardır?",
      options: ["A) Bir", "B) İki (gerçek+mecaz)", "C) Üç", "D) Dört", "E) Beş"],
      correct: 1,
    },
    {
      question: "Âşık Veysel hangi dönem şairidir?",
      options: ["A) Tanzimat", "B) Cumhuriyet Dönemi Halk Şairi", "C) Divan", "D) Servet-i Fünun", "E) Fecr-i Ati"],
      correct: 1,
    },
    {
      question: "'Uzun İnce Bir Yoldayım' şiiri kime aittir?",
      options: ["A) Yunus Emre", "B) Âşık Veysel", "C) Karacaoğlan", "D) Pir Sultan Abdal", "E) Köroğlu"],
      correct: 1,
    },
    {
      question: "Şiirde 'dörtlük' kaç dizeden oluşur?",
      options: ["A) 2", "B) 3", "C) 4", "D) 5", "E) 6"],
      correct: 2,
    },
    {
      question: "Halk edebiyatında 'destan' ne anlatır?",
      options: ["A) Aşk hikayesi", "B) Kahramanlık hikayesi", "C) Doğa güzelliği", "D) Din", "E) Günlük yaşam"],
      correct: 1,
    },
    {
      question: "'Tecahül-i Arif' sanatı nedir?",
      options: ["A) Bildiği halde bilmezden gelme", "B) Abartma", "C) Benzetme", "D) Karşıtlık", "E) Konuşturma"],
      correct: 0,
    },
    {
      question: "Divan edebiyatında 'musammat' ne demektir?",
      options: ["A) Tek beyit", "B) Bentli şiir", "C) Serbest şiir", "D) Mani", "E) Türkü"],
      correct: 1,
    },
    {
      question: "'Nef'i' hangi dönemin şairidir?",
      options: ["A) Halk", "B) Divan", "C) Tanzimat", "D) Cumhuriyet", "E) Modern"],
      correct: 1,
    },
    {
      question: "Halk şiirinde 'hece ölçüsü' kaç heceli olabilir?",
      options: ["A) Sadece 8", "B) 4, 6, 7, 8, 11, 14, 16", "C) Sadece 11", "D) Sadece 5", "E) Sadece 10"],
      correct: 1,
    },
    {
      question: "'Şeyh Galip' hangi eserin yazarıdır?",
      options: ["A) Leylâ vü Mecnun", "B) Hüsn ü Aşk", "C) İntibah", "D) Mai ve Siyah", "E) Araba Sevdası"],
      correct: 1,
    },
    {
      question: "Divan edebiyatında 'teşbib' nedir?",
      options: ["A) Övgü bölümü", "B) Şarap ve eğlence bölümü", "C) Son bölüm", "D) İlk bölüm", "E) Sevgili tasviri"],
      correct: 1,
    },
  ],
}
