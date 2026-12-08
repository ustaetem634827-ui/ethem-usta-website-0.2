export type MenuCategory = 'Tümü' | 'Lahmacun' | 'Pide' | 'Lavaş & Dürüm' | 'İçecek & Tatlı';

export type DietaryTag = 'Acısız' | 'Acılı' | 'Vejetaryen';

export type DishArtType = 'lahmacun' | 'pide-kiymali' | 'pide-kusbasili' | 'pide-peynirli' | 'lavas' | 'ayran' | 'tahinli';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Tümü'>;
  description: string;
  price: number;
  weight: string;
  ovenNote: string;
  dietary: DietaryTag[];
  art: DishArtType;
  image?: string;
  featured?: boolean;
}

export interface CraftPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  imageAlt: string;
  wide?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  neighborhood: string;
  dishOrdered: string;
  quote: string;
  image?: string;
  imageAlt?: string;
}

export interface GallerySpotlight {
  id: string;
  number: string;
  row: 'top' | 'bottom';
  title: string;
  caption: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export const BAKERY_INFO = {
  brand: 'Edhem Usta Anadolu Fırın',
  craftLine: 'Lavaş · Pide · Lahmacun',
  city: 'Aydın',
  district: 'Efeler',
  address: 'Cuma Mahallesi, 205. Sk. No:6/A, 09000 Efeler/Aydın',
  phoneDisplay: '+90 (256) 214 38 90',
  phoneHref: 'tel:+902562143890',
  whatsappNumber: '905365746348',
  hours: 'Her Gün · 08:00 – 23:00',
  deliveryTime: '25–35 dk',
  ovenTemp: '420°C',
  neighborhoods: [
    'Cuma Mahallesi',
    'Kurtuluş Mahallesi',
    'Girne Mahallesi',
    'Mimar Sinan Mahallesi',
    'Zafer Mahallesi',
    'Adnan Menderes Mahallesi',
    'Cumhuriyet Mahallesi',
    'Hasanefendi - Ramazan Paşa',
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'lahmacun-klasik',
    name: 'Taş Fırın Çıtır Lahmacun',
    category: 'Lahmacun',
    description: 'Zırh kıyması, Aydın domatesi, kapya biber ve taze maydanoz ile 24 saat dinlendirilmiş ince hamur.',
    price: 115,
    weight: '190 g',
    ovenNote: '420°C Meşe Ateşi',
    dietary: ['Acısız'],
    art: 'lahmacun',
    image: '/assets/tas-firin-lahmacun.png',
    featured: true,
  },
  {
    id: 'lahmacun-acili',
    name: 'Acılı Antep Usulü Lahmacun',
    category: 'Lahmacun',
    description: 'Közlenmiş Samandağ biberi, sarımsak ve zırhta çekilmiş kuzu-dana karışımı harçla çıtır pişirim.',
    price: 125,
    weight: '195 g',
    ovenNote: 'Köz Biberli Harç',
    dietary: ['Acılı'],
    art: 'lahmacun',
    image: '/assets/acili-antep-lahmacun.jpg',
  },
  {
    id: 'lahmacun-findik',
    name: 'Fındık Lahmacun (4 Adet)',
    category: 'Lahmacun',
    description: 'Paylaşımlık veya başlangıç olarak tercih edilen, kenarları çıtır mini taş fırın lahmacun tabağı.',
    price: 220,
    weight: '320 g',
    ovenNote: 'Söğüş İle Servis',
    dietary: ['Acısız', 'Acılı'],
    art: 'lahmacun',
    image: '/assets/findik-lahmacun.jpg',
  },
  {
    id: 'pide-kiymali',
    name: 'Aydın Usulü Kıymalı Pide',
    category: 'Pide',
    description: 'İnce açılmış el hamuru üzerinde soğan, yeşil biber ve dana kıyması; çıkışta tereyağı gezdirilmiş.',
    price: 235,
    weight: '360 g',
    ovenNote: 'El Açması',
    dietary: ['Acısız'],
    art: 'pide-kiymali',
    image: '/assets/aydin-kiymali-pide.png',
    featured: true,
  },
  {
    id: 'pide-kusbasili-kasarli',
    name: 'Kuşbaşılı Kaşarlı Pide',
    category: 'Pide',
    description: 'Bıçak arası dana tranç kuşbaşı, köy biberi, domates ve eriyen tam yağlı Kars kaşarı.',
    price: 295,
    weight: '410 g',
    ovenNote: 'Çift Pişirim',
    dietary: ['Acısız'],
    art: 'pide-kusbasili',
    image: '/assets/kusbasili-kasarli-pide.png',
    featured: true,
  },
  {
    id: 'pide-karisik',
    name: 'Anadolu Karışık Pide',
    category: 'Pide',
    description: 'Kuşbaşı, dana sucuk, kıyma ve kaşar peynirinin tek taş fırın teknesinde dengeli buluşması.',
    price: 315,
    weight: '430 g',
    ovenNote: 'Zengin Harç',
    dietary: ['Acısız', 'Acılı'],
    art: 'pide-kusbasili',
    image: '/assets/anadolu-karisik-pide.jpg',
  },
  {
    id: 'pide-otlu-peynirli',
    name: 'Ege Otlu & Tulum Peynirli Pide',
    category: 'Pide',
    description: 'Ispanak, taze soğan, dereotu ve İzmir tulumu ile hafif, aromatik vejetaryen fırın pidesi.',
    price: 225,
    weight: '350 g',
    ovenNote: 'Taze Ege Otları',
    dietary: ['Acısız', 'Vejetaryen'],
    art: 'pide-peynirli',
    image: '/assets/ege-otlu-peynirli-pide.jpg',
  },
  {
    id: 'lavas-taze-paket',
    name: 'Sıcak Taş Fırın Lavaş (1 Adet)',
    category: 'Lavaş & Dürüm',
    description: 'Katkısız buğday unuyla fırın duvarında kabartılmış, yumuşak dokulu tek adet günlük taze taş fırın lavaşı.',
    price: 17.5,
    weight: '80 g',
    ovenNote: 'Günlük Pişirim',
    dietary: ['Acısız', 'Vejetaryen'],
    art: 'lavas',
    image: '/assets/tas-firin-lavas.jpg',
  },
  {
    id: 'lavas-adana-durum',
    name: 'Lavaşta Taş Fırın Köfte Dürüm',
    category: 'Lavaş & Dürüm',
    description: 'Taze çekilmiş sıcak lavaş içinde ızgara zırh köfte, sumaklı soğan ve közlenmiş biber.',
    price: 245,
    weight: '290 g',
    ovenNote: 'Sıcak Lavaş',
    dietary: ['Acılı', 'Acısız'],
    art: 'lavas',
  },
  {
    id: 'icecek-bakir-ayran',
    name: 'Bakır Maşrapada Yayık Ayran',
    category: 'İçecek & Tatlı',
    description: 'Aydın yayla yoğurdundan soğuk çalkalanmış, bol köpüklü geleneksel bakır maşrapa ayranı.',
    price: 55,
    weight: '330 ml',
    ovenNote: 'Buz Gibi Servis',
    dietary: ['Acısız', 'Vejetaryen'],
    art: 'ayran',
    image: '/assets/bakir-ayran.png',
    featured: true,
  },
  {
    id: 'tatli-tahinli-pide',
    name: 'Aydın Usulü Tahinli Cevizli Pide',
    category: 'İçecek & Tatlı',
    description: 'Kavrulmuş susam tahini, şeker ve iri kıyılmış Aydın ceviziyle odun ateşinde karamelize edilmiş.',
    price: 195,
    weight: '300 g',
    ovenNote: 'Odun Ateşi Tatlısı',
    dietary: ['Acısız', 'Vejetaryen'],
    art: 'tahinli',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: '01',
    title: '24 Saat Soğuk Fermantasyon Hamur',
    subtitle: 'Ege değirmenlerinden günlük taze un',
    description:
      'Hamurumuzu sabah aceleyle mayalamak yerine bir gün önceden yoğurup 4°C dolaplarda dinlendiriyoruz. Bu sayede taş fırından çıkan lahmacun ve pidelerimiz hem kenarından çıtır çıtır kırılır hem de mideyi yormaz.',
    metricLabel: 'Dinlendirme Süresi',
    metricValue: '24 Saat',
    image: '/assets/craft-01.jpg',
    imageAlt: '24 saat soğuk fermantasyon için dinlendirilen el açması hamur bezeleri ve taze un',
    wide: true,
  },
  {
    number: '02',
    title: 'Meşe ve Zeytin Odunu Ateşi',
    subtitle: 'Gazsız, saf odun közü',
    description:
      'Kubbeyi ısıtmak için yalnızca kuru meşe ve Aydın yöresinin zeytin budama odunlarını kullanıyoruz. 420°C taban taşında 3 dakikada pişen hamur, suyunu kaybetmeden hafif isli aromasını alır.',
    metricLabel: 'Fırın Taban Isısı',
    metricValue: '420°C',
    image: '/assets/craft-02.jpg',
    imageAlt: 'Meşe ve zeytin odunu ateşiyle ısınan kubbe taş fırın içi',
    wide: false,
  },
  {
    number: '03',
    title: 'Yerel Kasap ve Pazar Tedariki',
    subtitle: 'Günlük zırh kıyması ve taze söğüş',
    description:
      'Harçlarımızda dondurulmuş et veya hazır salça kullanılmaz. Her sabah Efeler halinden gelen domates, kapya biber ve maydanoz elde doğranarak günlük çekilmiş etle harmanlanır.',
    metricLabel: 'Günlük Hazırlık',
    metricValue: '06:30',
    image: '/assets/craft-03.jpg',
    imageAlt: 'Taze domates, kapya biber, maydanoz ve günlük zırh kıyması hazırlığı',
    wide: false,
  },
  {
    number: '04',
    title: 'Nefes Alan Paketle Çıtır Teslimat',
    subtitle: 'Buhar yapmayan kraft kutular',
    description:
      'Eve servislerde lahmacunun yumuşamasını önlemek için nemi hapseden mikro delikli kraft tabanlar ve ayrı soğuk söğüş kapları kullanıyoruz. Fırından sofranıza sıcaklığını koruyarak ulaşır.',
    metricLabel: 'Ortalama Teslimat',
    metricValue: '25–35 dk',
    image: '/assets/craft-04.jpg',
    imageAlt: 'Hava delikli kraft kutuda sıcak lahmacun ve ayrı taze söğüş kapları',
    wide: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Melih Karahan',
    role: 'Mimar',
    neighborhood: 'Kurtuluş Mah., Efeler',
    dishOrdered: 'Çıtır Lahmacun & Bakır Ayran',
    quote:
      'Ofis ekibiyle haftada iki kez söylüyoruz. Hamuru ince olmasına rağmen altı asla hamur kalmıyor; paketi açtığımızda hala taş fırın kokusu geliyor.',
    image: '/assets/review-01.jpg',
    imageAlt: 'Melih Karahan ve ofis ekibi masada çıtır lahmacun ve bakır maşrapada ayran eşliğinde',
  },
  {
    id: 'rev-2',
    name: 'Zeynep Aksoy',
    role: 'Eczacı',
    neighborhood: 'Girne Mah., Efeler',
    dishOrdered: 'Kuşbaşılı Kaşarlı & Tahinli Pide',
    quote:
      'Aydın’da tahinli pideyi kararında şekerli ve cevizini bol yapan nadir yerlerden. Akşam misafir geldiğinde sıcak lavaşları da özellikle buradan alıyorum.',
    image: '/assets/review-02.jpg',
    imageAlt: 'Zeynep Aksoy misafiriyle birlikte sıcak lavaş sepeti, kuşbaşılı kaşarlı ve tahinli cevizli pide sofrasında',
  },
  {
    id: 'rev-3',
    name: 'Hakan Demirci',
    role: 'Esnaf',
    neighborhood: 'Adnan Menderes Blv.',
    dishOrdered: 'Acılı Lahmacun & Kıymalı Pide',
    quote:
      'Öğle yoğunluğunda bile siparişler zamanında ve eksiksiz çıkıyor. Acılı lahmacunun harcı ne çok yağlı ne kuru; yanında gelen maydanoz ve limon hep taze.',
  },
];

export const GALLERY_SPOTLIGHTS: GallerySpotlight[] = [
  {
    id: 'gal-01',
    number: '01',
    row: 'top',
    title: 'Taş Fırın Çıtır Lahmacun',
    caption: 'Zırh kıyması, Aydın domatesi ve elde doğranmış taze sebzelerle ince çıtır hamur.',
    detail: '420°C Meşe Ateşi · İnce Çıtır Kenar',
    image: '/assets/tas-firin-lahmacun.png',
    imageAlt: 'Taş fırından yeni çıkmış çıtır lahmacun ve taze söğüş servisi',
  },
  {
    id: 'gal-02',
    number: '02',
    row: 'top',
    title: 'Kuşbaşılı Kaşarlı Pide',
    caption: 'Bıçak arası dana tranç kuşbaşı ve eriyen Kars kaşarıyla odun ateşinde çift pişirim.',
    detail: 'El Açması · Köy Tereyağlı',
    image: '/assets/kusbasili-kasarli-pide.png',
    imageAlt: 'Bakır tabakta sıcak kuşbaşılı kaşarlı pide ve yayık ayran',
  },
  {
    id: 'gal-03',
    number: '03',
    row: 'top',
    title: '24 Saat Dinlenmiş Hamur',
    caption: 'Ege değirmenlerinden gelen katkısız unlarla yoğrulup soğukta dinlendirilen bezeler.',
    detail: '24 Saat Soğuk Fermantasyon',
    image: '/assets/craft-01.jpg',
    imageAlt: 'Soğuk fermantasyon için tepside dinlendirilen el açması hamur bezeleri',
  },
  {
    id: 'gal-04',
    number: '04',
    row: 'bottom',
    title: 'Meşe & Zeytin Odunu Ateşi',
    caption: 'Doğal ateş tuğlalı kubbe fırınımızda gazsız, saf meşe ve zeytin odunu közü.',
    detail: '420°C Sabit Taban Isısı',
    image: '/assets/craft-02.jpg',
    imageAlt: 'Meşe ve zeytin odunu ateşiyle ısınan kubbe taş fırın içi',
  },
  {
    id: 'gal-05',
    number: '05',
    row: 'bottom',
    title: 'Günlük Zırh Kıyması & Harç',
    caption: 'Efeler halinden sabah gelen domates, kapya biber ve maydanozla hazırlanan taze harç.',
    detail: '06:30 · Günlük Taze Doğrama',
    image: '/assets/craft-03.jpg',
    imageAlt: 'Taş fırın önünde taze domates, kapya biber, maydanoz ve zırh kıyması hazırlığı',
  },
  {
    id: 'gal-06',
    number: '06',
    row: 'bottom',
    title: 'Nefes Alan Kraft Paketleme',
    caption: 'Çıtırlığı koruyan mikro delikli kraft kutular ve ayrı soğuk söğüş kapları.',
    detail: '25–35 dk · Sıcak Teslimat',
    image: '/assets/craft-04.jpg',
    imageAlt: 'Hava delikli kraft kutuda sıcak lahmacun ve ayrı söğüş kapları',
  },
];
