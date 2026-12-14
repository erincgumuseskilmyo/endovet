// EndoVet — Endokrin Sistem & Hormon Veri Seti

const ORGAN_IMAGES = {
  mascot: "assets/images/mascot_pixel_idle.png",
  mascotAferin: "assets/images/mascot_pixel_aferin.png",
  hipofiz: "assets/images/organ_hipofiz.jpg",
  tiroid: "assets/images/organ_tiroid.jpg",
  adrenal: "assets/images/organ_adrenal.jpg",
  pankreas: "assets/images/organ_pankreas.jpg",
  ureme: "assets/images/organ_ureme.jpg",
  kemik_kas: "assets/images/organ_kemik_kas.jpg",
  molekul: "assets/images/hormone_molecule.jpg"
};

const HORMONE_CATEGORIES = [
  { id: "all", label: "Tümü", icon: "✨", color: "#58cc02", img: ORGAN_IMAGES.molekul },
  { id: "hipofiz", label: "Hipofiz", icon: "🧠", color: "#ce82ff", img: ORGAN_IMAGES.hipofiz },
  { id: "tiroid_kalsiyum", label: "Tiroid & Kalsiyum", icon: "🦋", color: "#ff9600", img: ORGAN_IMAGES.tiroid },
  { id: "adrenal_pankreas", label: "Adrenal & Pankreas", icon: "⚡", color: "#1cb0f6", img: ORGAN_IMAGES.adrenal },
  { id: "ureme", label: "Üreme", icon: "🐾", color: "#ff4b4b", img: ORGAN_IMAGES.ureme },
  { id: "diger", label: "Diğer", icon: "🩸", color: "#00cd9c", img: ORGAN_IMAGES.kemik_kas }
];

const HORMONES_DATA = [
  {
    id: "acth",
    name: "ACTH (Adrenokortikotrop Hormon)",
    shortName: "ACTH",
    category: "hipofiz",
    hormoneImg: "assets/hormones/acth.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.adrenal,
    structure: "Polipeptid",
    synthesis: "Ön hipofiz",
    target: "Böbreküstü bezi korteksi",
    function: "Böbreküstü bezi korteksinden kortizol, diğer glukokortikoidler, adrenal cinsiyet hormonları ve aldosteron salınımını uyarır.",
    disorder: "Fazlalığı adrenal korteksten aşırı kortizol salınımına; yetersizliği adrenal korteks hormonlarında azalma ve anemiye yol açar.",
    disorderSummary: "Fazlalığı: Aşırı kortizol salınımı • Azlığı: Adrenal korteks yetersizliği",
    clinicalCases: [
      {
        condition: "Stres ve travmalarda aşırı uyarılıp kortizolün aşırı yükselmesi",
        type: "fazla",
        label: "ACTH Fazlalığı"
      }
    ]
  },
  {
    id: "gh",
    name: "Büyüme Hormonu (GH, Somatotropin)",
    shortName: "Büyüme Hormonu (GH)",
    category: "hipofiz",
    hormoneImg: "assets/hormones/gh.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Protein / Polipeptid",
    synthesis: "Ön hipofiz",
    target: "Tüm vücut, karaciğer ve kemik dokusu",
    function: "Kemiklerin uzunlamasına büyümesini hızlandırır, protein sentezini ve kas kitlesini artırır, yağları parçalar ve kan glikozunu yükseltir.",
    disorder: "Büyüme çağında azlığı: Dwarfizm (cücelik). Büyüme çağında fazlalığı: Devlik (gigantizm). Erişkinlikte fazlalığı: Akromegali (yassı kemiklerde kalınlaşma) ve diyabetojenik etki.",
    disorderSummary: "Azlığı: Dwarfizm (cücelik) • Fazlalığı: Gigantizm ve Akromegali",
    clinicalCases: [
      {
        condition: "Büyüme döneminde epifiz plaklarının erken kapanmasıyla oluşan Dwarfizm (Nanismus / Cücelik)",
        type: "az",
        label: "GH (Büyüme Hormonu) Azlığı"
      },
      {
        condition: "Büyüme çağında kemiklerde aşırı uzama ile ortaya çıkan Devlik (Gigantizm)",
        type: "fazla",
        label: "GH Fazlalığı (Büyüme Çağı)"
      },
      {
        condition: "Büyüme çağından sonra özellikle yassı kemiklerde kalınlaşma ile görülen Akromegali",
        type: "fazla",
        label: "GH Fazlalığı (Erişkin)"
      }
    ]
  },
  {
    id: "tsh",
    name: "TSH (Tiroid Uyarıcı Hormon / Tirotropin)",
    shortName: "TSH (Tirotropin)",
    category: "hipofiz",
    hormoneImg: "assets/hormones/tsh.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.tiroid,
    structure: "Glikoprotein",
    synthesis: "Ön hipofiz",
    target: "Tiroid bezi",
    function: "Tiroid bezini uyararak Tiroksin (T4) ve Triiyodotironin (T3) yapım ve salınımını artırır; bazal metabolizma hızını düzenler.",
    disorder: "Aşırı uyarımında hipertiroidi ve guatr; yetersizliğinde hipotiroidi gelişir.",
    disorderSummary: "Fazlalığı: Hipertiroidi ve Guatr • Azlığı: Hipotiroidi",
    clinicalCases: [
      {
        condition: "Tiroid bezini aşırı uyararak metabolik hızı ve kalp atım sayısını artırması (Hipertiroidi / Guatr)",
        type: "fazla",
        label: "TSH Fazlalığı"
      }
    ]
  },
  {
    id: "fsh",
    name: "FSH (Folikül Uyarıcı Hormon)",
    shortName: "FSH",
    category: "hipofiz",
    hormoneImg: "assets/hormones/fsh.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.ureme,
    structure: "Glikoprotein",
    synthesis: "Ön hipofiz",
    target: "Dişide ovaryum; erkekte testisler",
    function: "Dişilerde folikül gelişimini ve östrojen yapımını uyarır. Erkeklerde spermatogenezi düzenler ve inhibin yapımını uyarır.",
    disorder: "Yetersizliğinde dişilerde folikül gelişimi durur; erkeklerde spermatogenez bozulur.",
    disorderSummary: "Azlığı: Folikül gelişiminin durması ve spermatogenez bozukluğu",
    clinicalCases: []
  },
  {
    id: "lh",
    name: "LH (Luteinleştirici Hormon)",
    shortName: "LH",
    category: "hipofiz",
    hormoneImg: "assets/hormones/lh.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.ureme,
    structure: "Glikoprotein",
    synthesis: "Ön hipofiz",
    target: "Dişide ovaryum; erkekte testisler",
    function: "Dişilerde ovulasyonu ve korpus luteum oluşumunu sağlar. Erkeklerde testosteron sentez ve salınımını uyarır.",
    disorder: "Yetersizliğinde ovulasyon ve korpus luteum oluşumu gerçekleşmez; erkeklerde testosteron azalır.",
    disorderSummary: "Azlığı: Ovulasyon olmaması ve testosteron düşüklüğü",
    clinicalCases: []
  },
  {
    id: "prl",
    name: "Prolaktin (PRL)",
    shortName: "Prolaktin (PRL)",
    category: "hipofiz",
    hormoneImg: "assets/hormones/prl.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.ureme,
    structure: "Protein / Polipeptid",
    synthesis: "Ön hipofiz",
    target: "Meme bezleri",
    function: "Gebelikte süt bezlerinin gelişimini ve süt yapımını artırır; doğum sonrası laktasyonu başlatır ve sürdürür. Annelik içgüdüsü ile kanatlılarda kuluçka davranışını uyarır.",
    disorder: "Yetersizliğinde doğum sonrası süt yapımı (laktasyon) ve annelik davranışı aksar.",
    disorderSummary: "Azlığı: Laktasyon yetersizliği ve annelik içgüdüsü azalması",
    clinicalCases: []
  },
  {
    id: "adh",
    name: "ADH (Antidiüretik Hormon / Vazopressin)",
    shortName: "ADH (Vazopressin)",
    category: "hipofiz",
    hormoneImg: "assets/hormones/adh.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.adrenal,
    structure: "Peptid",
    synthesis: "Hipotalamus (arka hipofizden salınır)",
    target: "Böbrekler ve arteriyoller",
    function: "Böbreklerden suyun geri emilimini sağlayarak idrarla su atılımını azaltır, kan hacmini korur ve arteriyolleri daraltarak kan basıncını destekler.",
    disorder: "Yeterince salınmadığında böbreklerden su geri emilemez, aşırı sulu idrar atılır (Şekersiz diyabet / Diabetes insipidus).",
    disorderSummary: "Azlığı: Böbreklerden su geri emilememesi (Diabetes insipidus / Şekersiz diyabet)",
    clinicalCases: [
      {
        condition: "Böbreklerden su geri emiliminin aksaması ve aşırı sulu idrar çıkışı (Diabetes insipidus / Şekersiz diyabet)",
        type: "az",
        label: "ADH (Vazopressin) Azlığı"
      }
    ]
  },
  {
    id: "oksitosin",
    name: "Oksitosin",
    shortName: "Oksitosin",
    category: "hipofiz",
    hormoneImg: "assets/hormones/oksitosin.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.ureme,
    structure: "Peptid",
    synthesis: "Hipotalamus (arka hipofizden salınır)",
    target: "Meme bezleri ve uterus",
    function: "Emme uyarısıyla sütün memeden inmesini sağlar; doğumda uterus düz kaslarında kuvvetli ritmik kasılmalar oluşturur.",
    disorder: "Yetersizliğinde sütün memeden indirilmesi ve doğum kasılmaları aksar.",
    disorderSummary: "Azlığı: Sütün inmemesi ve doğum kasılmalarının yetersizliği",
    clinicalCases: []
  },
  {
    id: "msh",
    name: "MSH (Melanosit Uyarıcı Hormon)",
    shortName: "MSH",
    category: "hipofiz",
    hormoneImg: "assets/hormones/msh.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.molekul,
    structure: "Peptid",
    synthesis: "Ara hipofiz",
    target: "Deri",
    function: "Deride melanin sentezini uyararak derinin koyu renk almasını sağlar.",
    disorder: "Fazlalığında deride aşırı koyulaşma, azlığında melanin sentezinde azalma görülür.",
    disorderSummary: "Fazlalığı: Deri renginin koyulaşması • Azlığı: Melanin azalması",
    clinicalCases: []
  },
  {
    id: "tiroid",
    name: "Tiroid Hormonları (Tiroksin - T4 & T3)",
    shortName: "Tiroid Hormonları (T3, T4)",
    category: "tiroid_kalsiyum",
    hormoneImg: "assets/hormones/tiroid.svg",
    organImg: ORGAN_IMAGES.tiroid,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Amin (Lipofilik)",
    synthesis: "Tiroid bezi",
    target: "Tüm vücut (kalp, kas, kemik, sinir sistemi)",
    function: "Protein sentezini, O₂ kullanımını, bazal metabolizma hızını ve ısı yapımını artırır; kemik-kas gelişimini ve kalp atım gücünü destekler.",
    disorder: "Azlığı (Hipotiroidi): Metabolizma düşer, uyuşukluk, kilo artışı, Miksödem, Kretinizm ve iyot eksikliğinde Guatr. Fazlalığı (Hipertiroidi): Hızlı metabolizma, taşikardi, kilo kaybı ve Guatr.",
    disorderSummary: "Azlığı: Hipotiroidi, Miksödem, Kretinizm, Guatr • Fazlalığı: Hipertiroidi, Guatr",
    clinicalCases: [
      {
        condition: "Derialtı dokuda mükoprotein ve sıvı birikimiyle seyreden Miksödem",
        type: "az",
        label: "Tiroid Hormonu (T3/T4) Azlığı"
      },
      {
        condition: "Yetersizliğinde büyüme-gelişme geriliği ve cücelik oluşturan Kretinizm",
        type: "az",
        label: "Tiroid Hormonu Azlığı (Gelişim)"
      },
      {
        condition: "İştah artışına rağmen kilo kaybı, sıcağa duyarlılık, taşikardi ve guatr (Hipertiroidi)",
        type: "fazla",
        label: "Tiroid Hormonu (T3/T4) Fazlalığı"
      }
    ]
  },
  {
    id: "pth",
    name: "Parathormon (PTH)",
    shortName: "Parathormon (PTH)",
    category: "tiroid_kalsiyum",
    hormoneImg: "assets/hormones/pth.svg",
    organImg: ORGAN_IMAGES.tiroid,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Polipeptid",
    synthesis: "Paratiroid bezleri",
    target: "Kemikler, böbrekler ve bağırsaklar",
    function: "Kan Ca²⁺ düştüğünde kemik yıkımını uyarır, böbrekten Ca²⁺ geri emilimini artırıp fosfatı azaltır, D hormonu sentezini uyarır.",
    disorder: "Azlığı: Hipokalsemi ve kaslarda tetani. Fazlalığı: Hiperkalsemi, sinir-kas iletim aksaması ve kalpte aritmi.",
    disorderSummary: "Azlığı: Hipokalsemi ve tetani • Fazlalığı: Hiperkalsemi ve kalpte aritmi",
    clinicalCases: [
      {
        condition: "Kan kalsiyumunun düşmesi (Hipokalsemi) ve kaslarda tetani şekillenmesi",
        type: "az",
        label: "Parathormon (PTH) Azlığı"
      },
      {
        condition: "Hiperkalsemiye bağlı sinir-kas iletim aksaması ve kalpte aritmi görülmesi",
        type: "fazla",
        label: "Parathormon (PTH) Fazlalığı"
      }
    ]
  },
  {
    id: "kalsitonin",
    name: "Kalsitonin",
    shortName: "Kalsitonin",
    category: "tiroid_kalsiyum",
    hormoneImg: "assets/hormones/kalsitonin.svg",
    organImg: ORGAN_IMAGES.tiroid,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Peptid",
    synthesis: "Tiroid bezi",
    target: "Kemikler ve böbrekler",
    function: "Kan kalsiyumu yükseldiğinde kemik yıkımını azaltır, kalsiyumun kemiklerde depolanmasını uyarır ve kan Ca²⁺ düzeyini düşürür.",
    disorder: "Yetersizliğinde yüksek kan kalsiyumunun düşürülmesi zorlaşır; fazlalığında kan kalsiyumu düşer.",
    disorderSummary: "Azlığı: Kalsiyumun kemikte depolanmasının aksaması • Fazlalığı: Kan Ca²⁺ düşüklüğü",
    clinicalCases: []
  },
  {
    id: "dhormon",
    name: "D Hormonu (Kalsitriol)",
    shortName: "D Hormonu (Kalsitriol)",
    category: "tiroid_kalsiyum",
    hormoneImg: "assets/hormones/dhormon.svg",
    organImg: ORGAN_IMAGES.kemik_kas,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Steroid benzeri (Vitamin D türevi)",
    synthesis: "Deri, karaciğer ve böbrekler",
    target: "İnce bağırsaklar ve kemikler",
    function: "Parathormon ile birlikte bağırsaklardan kalsiyum emilimini artırır; kemik yapısının gelişimini ve korunmasını sağlar.",
    disorder: "Büyüme döneminde yetersizliği: Raşitizm. Erişkinlikte eksikliği: Osteomalasi (kemik dokuda kayıplar ve sertlik kaybı).",
    disorderSummary: "Azlığı (Genç): Raşitizm • Azlığı (Erişkin): Osteomalasi",
    clinicalCases: [
      {
        condition: "Büyüme döneminde kalsiyum emilimi azlığına bağlı kemik gelişim bozukluğu (Raşitizm)",
        type: "az",
        label: "D Hormonu Azlığı (Genç)"
      },
      {
        condition: "Erişkinlikte kemik dokuda kayıplar ve kemik sertliğinin azalması (Osteomalasi)",
        type: "az",
        label: "D Hormonu Azlığı (Erişkin)"
      }
    ]
  },
  {
    id: "aldosteron",
    name: "Aldosteron (Mineralokortikoid)",
    shortName: "Aldosteron",
    category: "adrenal_pankreas",
    hormoneImg: "assets/hormones/aldosteron.svg",
    organImg: ORGAN_IMAGES.adrenal,
    targetImg: ORGAN_IMAGES.adrenal,
    structure: "Steroid (Lipofilik)",
    synthesis: "Böbreküstü bezi korteksi",
    target: "Böbrekler ve ince bağırsaklar",
    function: "Sodyum (Na⁺) ve su geri emilimini artırarak sıvı-elektrolit dengesini korur, kan hacmini ve kan basıncını yükseltir.",
    disorder: "Fazlalığında Primer aldosteronizm (Conn sendromu); adrenal korteks yetersizliğinde Addison hastalığı görülür.",
    disorderSummary: "Fazlalığı: Primer aldosteronizm (Conn) • Azlığı: Addison hastalığı",
    clinicalCases: [
      {
        condition: "Böbreküstü bezi korteksinden aşırı mineralokortikoid salınımı (Primer Aldosteronizm / Conn)",
        type: "fazla",
        label: "Aldosteron Fazlalığı"
      }
    ]
  },
  {
    id: "kortizol",
    name: "Kortizol (Glukokortikoid)",
    shortName: "Kortizol",
    category: "adrenal_pankreas",
    hormoneImg: "assets/hormones/kortizol.svg",
    organImg: ORGAN_IMAGES.adrenal,
    targetImg: ORGAN_IMAGES.molekul,
    structure: "Steroid (Lipofilik)",
    synthesis: "Böbreküstü bezi korteksi",
    target: "Karaciğer, bağışıklık sistemi ve metabolik dokular",
    function: "Karbonhidrat metabolizmasını düzenleyerek kan glikozunu artırır; stres yanıtında yükselir, immünosupresyon ve anti-inflamatuvar etki gösterir.",
    disorder: "Fazlalığında Cushing sendromu; adrenal korteksin yetersiz çalışmasında Addison hastalığı gelişir.",
    disorderSummary: "Fazlalığı: Cushing sendromu • Azlığı: Addison hastalığı",
    clinicalCases: [
      {
        condition: "Kortizol hormonunun olağanın üstünde salınmasıyla ortaya çıkan Cushing sendromu",
        type: "fazla",
        label: "Kortizol Fazlalığı"
      },
      {
        condition: "Böbreküstü bezi korteksinin yetersiz çalışıp tüm korteks hormonlarını az salgılaması (Addison hastalığı)",
        type: "az",
        label: "Adrenal Korteks (Kortizol/Aldosteron) Azlığı"
      }
    ]
  },
  {
    id: "adrenalin",
    name: "Epinefrin (Adrenalin) & Norepinefrin",
    shortName: "Adrenalin & Noradrenalin",
    category: "adrenal_pankreas",
    hormoneImg: "assets/hormones/adrenalin.svg",
    organImg: ORGAN_IMAGES.adrenal,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Amin (Katekolamin)",
    synthesis: "Böbreküstü bezi medullası",
    target: "Kalp, kan damarları ve karaciğer",
    function: "Kısa süreli stres durumlarında 'Savaş ya da Kaç' tepkisini oluşturur; kalp atım sayısını, kasılma gücünü, kan basıncını ve kan glikozunu yükseltir.",
    disorder: "Fazlalığında aşırı hipertansiyon, taşikardi ve hiperglisemi; yetersizliğinde zayıf stres yanıtı görülür.",
    disorderSummary: "Fazlalığı: Taşikardi, hipertansiyon, hiperglisemi • Azlığı: Zayıf stres yanıtı",
    clinicalCases: []
  },
  {
    id: "insulin",
    name: "İnsülin",
    shortName: "İnsülin",
    category: "adrenal_pankreas",
    hormoneImg: "assets/hormones/insulin.svg",
    organImg: ORGAN_IMAGES.pankreas,
    targetImg: ORGAN_IMAGES.molekul,
    structure: "Protein / Polipeptid",
    synthesis: "Pankreas",
    target: "Karaciğer, iskelet kasları ve vücut dokuları",
    function: "Glikozun hücrelere girişini teşvik eder, karaciğer ve kaslarda glikojen olarak depolanmasını sağlar, protein sentezini artırır ve kan glikozunu düşürür.",
    disorder: "Azlığında Diabetes mellitus (glikozüri, poliüri, polidipsi, polifaji); fazlalığında hipoglisemi gelişir.",
    disorderSummary: "Azlığı: Diabetes mellitus (şeker hastalığı) • Fazlalığı: Hipoglisemi",
    clinicalCases: [
      {
        condition: "Glikozüri, poliüri, polidipsi ve polifaji belirtileriyle seyreden Diabetes mellitus",
        type: "az",
        label: "İnsülin Azlığı"
      },
      {
        condition: "Kan glikoz düzeyinin normal sınırların altına düşmesi (Hipoglisemi)",
        type: "fazla",
        label: "İnsülin Fazlalığı"
      }
    ]
  },
  {
    id: "glukagon",
    name: "Glukagon",
    shortName: "Glukagon",
    category: "adrenal_pankreas",
    hormoneImg: "assets/hormones/glukagon.svg",
    organImg: ORGAN_IMAGES.pankreas,
    targetImg: ORGAN_IMAGES.molekul,
    structure: "Peptid / Polipeptid",
    synthesis: "Pankreas",
    target: "Karaciğer ve yağ dokusu",
    function: "Kan glikozu düştüğünde karaciğerde glikojenolizi uyararak kan glikozunu yükseltir ve yağların parçalanmasını (lipoliz) sağlar.",
    disorder: "Fazlalığında hiperglisemi (yüksek kan şekeri); yetersizliğinde açlıkta hipoglisemi eğilimi görülür.",
    disorderSummary: "Fazlalığı: Hiperglisemi • Azlığı: Açlıkta hipoglisemi eğilimi",
    clinicalCases: [
      {
        condition: "Karaciğer glikojenolizinin aşırı uyarılmasıyla kan glikozunun normalin üstüne çıkması (Hiperglisemi)",
        type: "fazla",
        label: "Glukagon Fazlalığı"
      }
    ]
  },
  {
    id: "ostrojen",
    name: "Östrojen",
    shortName: "Östrojen",
    category: "ureme",
    hormoneImg: "assets/hormones/ostrojen.svg",
    organImg: ORGAN_IMAGES.ureme,
    targetImg: ORGAN_IMAGES.ureme,
    structure: "Steroid (Lipofilik)",
    synthesis: "Ovaryum (yumurtalık) ve plasenta",
    target: "Uterus, dişi üreme kanalı, meme bezleri, kas ve kemikler",
    function: "Dişilerde östrus (kızgınlık) ile ikincil cinsiyet karakterlerini belirler; uterus ve meme süt kanallarını geliştirir, kas kitlesini artırır.",
    disorder: "Yetersizliğinde kızgınlık (östrus) belirtileri ve dişi üreme kanalı gelişimi aksar.",
    disorderSummary: "Azlığı: Östrus görülmemesi ve üreme kanalı gelişim geriliği",
    clinicalCases: []
  },
  {
    id: "progesteron",
    name: "Progesteron",
    shortName: "Progesteron",
    category: "ureme",
    hormoneImg: "assets/hormones/progesteron.svg",
    organImg: ORGAN_IMAGES.ureme,
    targetImg: ORGAN_IMAGES.ureme,
    structure: "Steroid (Lipofilik)",
    synthesis: "Korpus luteum ve ovaryum",
    target: "Uterus ve meme bezleri",
    function: "Endometriumu gebeliğe hazırlar, uterus kasılmalarını önleyerek gebeliğin devamını sağlar, meme alveollerini geliştirir ve hayvanı sakinleştirir.",
    disorder: "Yetersizliğinde uterus kasılmaları önlenemez ve yavru atma riski doğar.",
    disorderSummary: "Azlığı: Uterus kasılmalarının başlaması ve yavru atma riski",
    clinicalCases: [
      {
        condition: "Gebelikte uterus kasılmalarının baskılanamaması sonucu yavru atma riskinin oluşması",
        type: "az",
        label: "Progesteron Azlığı"
      }
    ]
  },
  {
    id: "testosteron",
    name: "Testosteron",
    shortName: "Testosteron",
    category: "ureme",
    hormoneImg: "assets/hormones/testosteron.svg",
    organImg: ORGAN_IMAGES.ureme,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Steroid (Lipofilik)",
    synthesis: "Testisler",
    target: "Erkek üreme kanalı, eklenti bezleri, testis, kas ve kemikler",
    function: "Erkek üreme kanalı ve eklenti bezlerini geliştirir, spermatogenezi ve ikincil erkeklik karakterlerini uyarır; protein sentezini ve kas kitlesini artırır.",
    disorder: "Yetersizliğinde spermatogenez, ikincil erkeklik karakterleri, kas kitlesi ve alyuvar sayısı azalır.",
    disorderSummary: "Azlığı: Spermatogenez, kas kitlesi ve alyuvar sayısında azalma",
    clinicalCases: []
  },
  {
    id: "melatonin",
    name: "Melatonin",
    shortName: "Melatonin",
    category: "diger",
    hormoneImg: "assets/hormones/melatonin.svg",
    organImg: ORGAN_IMAGES.hipofiz,
    targetImg: ORGAN_IMAGES.molekul,
    structure: "Amin",
    synthesis: "Epifiz bezi",
    target: "Merkezi sinir sistemi",
    function: "Uyku-uyanıklık döngüsünü düzenler ve uyku sırasında vücudu yenileyen mekanizmaları harekete geçirir.",
    disorder: "Işık nedeniyle salınımının azalması uyku-uyanıklık döngüsünün bozulmasına yol açar.",
    disorderSummary: "Azlığı: Uyku-uyanıklık döngüsünün bozulması",
    clinicalCases: []
  },
  {
    id: "eritropoietin",
    name: "Eritropoietin",
    shortName: "Eritropoietin",
    category: "diger",
    hormoneImg: "assets/hormones/eritropoietin.svg",
    organImg: ORGAN_IMAGES.adrenal,
    targetImg: ORGAN_IMAGES.kemik_kas,
    structure: "Hormon benzeri madde",
    synthesis: "Böbrekler",
    target: "Kırmızı kemik iliği",
    function: "Kanda oksijen azaldığında kırmızı kemik iliğini uyararak alyuvar (eritrosit) yapımını kamçılar.",
    disorder: "Böbrek yetersizliğinde yeterince salınamazsa alyuvar yapımında aksama ve anemi gelişir.",
    disorderSummary: "Azlığı: Alyuvar yapımında aksama ve anemi",
    clinicalCases: [
      {
        condition: "Böbrek yetersizliğine bağlı kemik iliğinin uyarılamaması ve alyuvar yapımında aksama (Anemi)",
        type: "az",
        label: "Eritropoietin Azlığı"
      }
    ]
  },
  {
    id: "gastrin",
    name: "Gastrin",
    shortName: "Gastrin",
    category: "diger",
    hormoneImg: "assets/hormones/gastrin.svg",
    organImg: ORGAN_IMAGES.pankreas,
    targetImg: ORGAN_IMAGES.molekul,
    structure: "Peptid",
    synthesis: "Mide",
    target: "Mide bezleri",
    function: "Mideden tuz asidi (HCl) ve pepsinojen salgılanmasına yardımcı olur.",
    disorder: "Azlığında mide asidi ve pepsinojen salgısı düşer; fazlalığında aşırı HCl salgısı görülür.",
    disorderSummary: "Azlığı: Mide asidi azalması • Fazlalığı: Aşırı HCl salgısı",
    clinicalCases: []
  }
];

// Duolingo Öğrenme Yolu Üniteleri ve Dersleri
const DUO_UNITS = [
  {
    id: "unit1",
    title: "Bölüm 1: Beyin ve Hipofiz Merkezi",
    subtitle: "Ön, arka ve ara hipofiz hormonlarını tanı",
    color: "#58cc02",
    shadow: "#46a302",
    img: ORGAN_IMAGES.hipofiz,
    lessons: [
      {
        id: "u1_l1",
        title: "Sentez Organları",
        icon: "🏭",
        type: "mixed_drill",
        hormoneIds: ["acth", "gh", "tsh", "adh", "oksitosin", "msh"],
        primaryDim: "synthesis"
      },
      {
        id: "u1_l2",
        title: "Hedef Organlar",
        icon: "🎯",
        type: "mixed_drill",
        hormoneIds: ["acth", "gh", "tsh", "prl", "adh", "oksitosin"],
        primaryDim: "target"
      },
      {
        id: "u1_l3",
        title: "Görev & Bozukluklar",
        icon: "🩺",
        type: "mixed_drill",
        hormoneIds: ["gh", "adh", "tsh", "acth", "oksitosin", "msh"],
        primaryDim: "disorderSummary"
      }
    ]
  },
  {
    id: "unit2",
    title: "Bölüm 2: Tiroid ve Kalsiyum Dengesi",
    subtitle: "Metabolizma hızı ve kemik-kalsiyum kontrolü",
    color: "#ff9600",
    shadow: "#cc7800",
    img: ORGAN_IMAGES.tiroid,
    lessons: [
      {
        id: "u2_l1",
        title: "Tiroid & Paratiroid",
        icon: "🦋",
        type: "mixed_drill",
        hormoneIds: ["tiroid", "pth", "kalsitonin", "dhormon", "tsh"],
        primaryDim: "synthesis"
      },
      {
        id: "u2_l2",
        title: "Kalsiyum Görevleri",
        icon: "🦴",
        type: "mixed_drill",
        hormoneIds: ["tiroid", "pth", "kalsitonin", "dhormon"],
        primaryDim: "function"
      },
      {
        id: "u2_l3",
        title: "Guatr, Tetani & Raşitizm",
        icon: "⚡",
        type: "clinical_drill",
        hormoneIds: ["tiroid", "pth", "dhormon", "tsh"]
      }
    ]
  },
  {
    id: "unit3",
    title: "Bölüm 3: Stres ve Kan Şekeri",
    subtitle: "Böbreküstü bezi ve pankreas hormonları",
    color: "#1cb0f6",
    shadow: "#1489c2",
    img: ORGAN_IMAGES.adrenal,
    lessons: [
      {
        id: "u3_l1",
        title: "Adrenal & Pankreas",
        icon: "⚡",
        type: "mixed_drill",
        hormoneIds: ["aldosteron", "kortizol", "adrenalin", "insulin", "glukagon"],
        primaryDim: "synthesis"
      },
      {
        id: "u3_l2",
        title: "İnsülin & Glukagon",
        icon: "🩸",
        type: "mixed_drill",
        hormoneIds: ["insulin", "glukagon", "kortizol", "adrenalin", "aldosteron"],
        primaryDim: "function"
      },
      {
        id: "u3_l3",
        title: "Cushing, Addison & Diyabet",
        icon: "🩺",
        type: "clinical_drill",
        hormoneIds: ["kortizol", "aldosteron", "insulin", "glukagon", "acth"]
      }
    ]
  },
  {
    id: "unit4",
    title: "Bölüm 4: Üreme ve Büyüme",
    subtitle: "Gonadotropinler, dişi ve erkek üreme hormonları",
    color: "#ce82ff",
    shadow: "#a55eea",
    img: ORGAN_IMAGES.ureme,
    lessons: [
      {
        id: "u4_l1",
        title: "FSH, LH ve Gonadlar",
        icon: "🐾",
        type: "mixed_drill",
        hormoneIds: ["fsh", "lh", "ostrojen", "progesteron", "testosteron"],
        primaryDim: "target"
      },
      {
        id: "u4_l2",
        title: "Gebelik ve Laktasyon",
        icon: "🍼",
        type: "mixed_drill",
        hormoneIds: ["ostrojen", "progesteron", "oksitosin", "prl", "testosteron"],
        primaryDim: "function"
      }
    ]
  },
  {
    id: "unit5",
    title: "Bölüm 5: Büyük Endokrin Sınavı",
    subtitle: "Tüm hormonlar, organlar ve klinik vakalar",
    color: "#ff4b4b",
    shadow: "#cc3b3b",
    img: ORGAN_IMAGES.kemik_kas,
    lessons: [
      {
        id: "u5_l1",
        title: "Özel Hormonlar",
        icon: "🌙",
        type: "mixed_drill",
        hormoneIds: ["melatonin", "eritropoietin", "gastrin", "adh", "insulin"],
        primaryDim: "function"
      },
      {
        id: "u5_l2",
        title: "Usta Klinik Tanı",
        icon: "🏆",
        type: "clinical_drill",
        hormoneIds: HORMONES_DATA.map((h) => h.id)
      }
    ]
  }
];
