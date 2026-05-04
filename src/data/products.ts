import makine from '../assets/basınclımakine kopya.webp'

// ürün verisi bu yapıda olacak şekilde düzenlenmiştir. İhtiyaç halinde özellikler eklenebilir veya çıkarılabilir.
// Kategori bilgisi, kategori verisiyle ilişkilendirilmiş şekilde eklenmiştir. Kategori tablosundan foreign key şeklinde olacaktır.

// Ürünlerin içindeki kategori yapısı
export interface Category {
  id: number;
  name: string;
  slug: string;
}

// Ürünlerin içindeki teknik özellik (specs) yapısı
export interface Spec {
  label: string;
  value: string;
}

// Ana Ürün Yapısı
export interface Product {
  id: number;
  sku: string;
  name: string;
  slug: string;
  category: Category;
  images: string[];
  price: number;
  discountedPrice: number | null;
  inStock: boolean;
  shortDescription: string;
  longDescription: string;
  features: string[];
  specs: Spec[];
  warranty: string;
  relatedProducts: number[];
}

export const productsData:Product[] = [
  {
    id: 101,
    sku: "MM-200S",
    name: "200 Bar Soğuk Sulu Basınçlı Yıkama Makinası",
    slug: "200-bar-soguk-sulu-basincli-yikama",
    // Foreign Key ilişkisinin backend'de birleştirilmiş hali
    category: {
      id: 1,
      name: "Yıkama Makinaları",
      slug: "yikama-makinalari"
    },
    images: [
      makine,
      "https://placehold.co/800x800/eeeeee/333333?text=Makine+Detay"
    ],
    price: 32500,
    discountedPrice: null,
    inStock: true,
    shortDescription: "Profesyonel basınçlı yıkama çözümü.",
    longDescription: "Ağır hizmet tipi kullanım için tasarlanmış yüksek basınçlı makine.",
    features: ["İtalyan AR Pompa", "Trifaze Motor"],
    specs: [{ label: "Basınç", value: "200 Bar" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [106, 109]
  },
  {
    id: 102,
    sku: "MM-3K",
    name: "3 Motorlu Islak & Kuru Sanayi Tipi Süpürge",
    slug: "3-motorlu-islak-kuru-supurge",
    category: {
      id: 2,
      name: "Vakum ve Kurutma Sistemleri",
      slug: "vakum-ve-kurutma"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Vakum+Makinesi"],
    price: 14200,
    discountedPrice: 13500,
    inStock: true,
    shortDescription: "80 Litre çelik kazanlı vakum makinesi.",
    longDescription: "Yüksek emiş gücüne sahip sanayi tipi süpürge.",
    features: ["3600W Güç", "Çelik Kazan"],
    specs: [{ label: "Kapasite", value: "80 L" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [108]
  },
  {
    id: 103,
    sku: "MM-KPT90",
    name: "90 Litre Havalı Köpük Püskürtme Tankı",
    slug: "90-litre-havali-kopuk-tanki",
    category: {
      id: 3,
      name: "Oto Bakım ve Detay",
      slug: "oto-bakim-detay"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Kopuk+Tanki"],
    price: 4800,
    discountedPrice: null,
    inStock: true,
    shortDescription: "90 Litre kapasiteli köpük tankı.",
    longDescription: "Yoğun köpük püskürtme özelliği ile oto yıkama için ideal.",
    features: ["Emniyet Valfi", "Hortum Dahil"],
    specs: [{ label: "Hacim", value: "90 L" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [101]
  },
  {
    id: 104,
    sku: "MM-HT4",
    name: "Ahtapot 4 Kollu Araç İçi Kurutma Makinası",
    slug: "ahtapot-4-kollu-arac-ici-kurutma",
    category: {
      id: 2,
      name: "Vakum ve Kurutma Sistemleri",
      slug: "vakum-ve-kurutma"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Ahtapot+Kurutma"],
    price: 18500,
    discountedPrice: null,
    inStock: true,
    shortDescription: "Araç içi hızlı kurutma sistemi.",
    longDescription: "Sıcak hava üfleyerek döşemeleri kısa sürede kurutur.",
    features: ["4 Kanal", "Isı Ayarı"],
    specs: [{ label: "Güç", value: "4500W" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [102]
  },
  {
    id: 105,
    sku: "MM-250S",
    name: "250 Bar Sıcak Sulu Yıkama Makinası",
    slug: "250-bar-sicak-sulu-yikama",
    category: {
      id: 1,
      name: "Yıkama Makinaları",
      slug: "yikama-makinalari"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Sicak+Sulu+Yikama"],
    price: 54000,
    discountedPrice: null,
    inStock: true,
    shortDescription: "Yağlı kirler için sıcak sulu yıkama.",
    longDescription: "Dizel yakıtlı ısıtma sistemi ile yüksek sıcaklıkta su sağlar.",
    features: ["120 Derece Isı", "Dayanıklı Şase"],
    specs: [{ label: "Basınç", value: "250 Bar" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [109]
  },
  {
    id: 106,
    sku: "MM-PMP01",
    name: "AR İtalyan Yüksek Basınç Pompası (200 Bar)",
    slug: "ar-italyan-pompa-200-bar",
    category: {
      id: 5,
      name: "Yedek Parçalar",
      slug: "yedek-parcalar"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Italyan+Pompa"],
    price: 12500,
    discountedPrice: 11800,
    inStock: true,
    shortDescription: "Orijinal yedek pompa ünitesi.",
    longDescription: "Annovi Reverberi marka yüksek kaliteli basınç pompası.",
    features: ["Seramik Piston", "Yüksek Verim"],
    specs: [{ label: "Menşei", value: "İtalya" }],
    warranty: "1 Yıl Garanti",
    relatedProducts: [101]
  },
  {
    id: 107,
    sku: "MM-COMP200",
    name: "200 Litre Hava Kompresörü",
    slug: "200-litre-hava-kompresoru",
    category: {
      id: 4,
      name: "Ekipman, Pompa ve Donanımlar",
      slug: "ekipman-ve-donanimlar"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=200L+Kompresor"],
    price: 22000,
    discountedPrice: null,
    inStock: false,
    shortDescription: "Sanayi tipi hava kompresörü.",
    longDescription: "Kesintisiz hava ihtiyacı olan işletmeler için uygundur.",
    features: ["Sessiz Çalışma", "Yüksek Basınç"],
    specs: [{ label: "Kapasite", value: "200 L" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [103]
  },
  {
    id: 108,
    sku: "MM-TRND",
    name: "Tornador Detay Temizlik Tabancası",
    slug: "tornador-detay-temizlik-tabancasi",
    category: {
      id: 3,
      name: "Oto Bakım ve Detay",
      slug: "oto-bakim-detay"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Tornador"],
    price: 1850,
    discountedPrice: null,
    inStock: true,
    shortDescription: "Detaylı temizlik için hava tabancası.",
    longDescription: "Halı ve döşeme temizliğinde girdap etkisi yaratan tabanca.",
    features: ["Rulmanlı", "Hassas Ayar"],
    specs: [{ label: "Hava", value: "8 Bar" }],
    warranty: "1 Yıl Garanti",
    relatedProducts: [102]
  },
  {
    id: 109,
    sku: "MM-HRT15",
    name: "15 Metre Çelik Telli Yıkama Hortumu",
    slug: "15-metre-yikama-hortumu",
    category: {
      id: 5,
      name: "Yedek Parçalar",
      slug: "yedek-parcalar"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Hortum"],
    price: 2400,
    discountedPrice: null,
    inStock: true,
    shortDescription: "Yüksek basınca dayanıklı hortum.",
    longDescription: "Çift kat çelik tel örgülü, kırılmaya dirençli hortum.",
    features: ["400 Bar Dayanım", "Presli Başlık"],
    specs: [{ label: "Boyut", value: "15 Metre" }],
    warranty: "Kullanıcı Hatası Hariç",
    relatedProducts: [101]
  },
  {
    id: 110,
    sku: "MM-HSK320",
    name: "Halı Sıkma Makinası (320 cm)",
    slug: "hali-sikma-makinasi-320",
    category: {
      id: 2,
      name: "Vakum ve Kurutma Sistemleri",
      slug: "vakum-ve-kurutma"
    },
    images: ["https://placehold.co/800x800/eeeeee/333333?text=Hali+Sikma"],
    price: 65000,
    discountedPrice: null,
    inStock: true,
    shortDescription: "Profesyonel halı sıkma makinesi.",
    longDescription: "Yüksek devirle halıları saniyeler içinde sıkan tamburlu sistem.",
    features: ["Süspansiyonlu", "Paslanmaz Tambur"],
    specs: [{ label: "Uzunluk", value: "320 cm" }],
    warranty: "2 Yıl Garanti",
    relatedProducts: [101]
  }
];