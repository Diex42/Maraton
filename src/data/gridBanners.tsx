import bez from '../assets/bez_sikma_banner.png'
import firca from '../assets/hali_fircalama_banner.png'
import vakum from '../assets/islak_kuru_vakum_banner.png'
import koltuk from '../assets/koltuk_yikama_banner.png'
import puskurtme from '../assets/kopuk_puskurtme_banner.png'
import detay from '../assets/tornador_detay_temizlik_banner.png'

// 1. Veri Tipimizi (Interface) Tanımlıyoruz
export interface GridBanner {
  id: number;
  imageUrl: string; // Panelden yüklenecek olan tam tasarım görselinin linki
  linkUrl: string;  // Tıklandığında gidilecek kategori veya ürün linki
  altText: string;  // SEO ve erişilebilirlik için açıklama
}

// 2. Mock (Sahte) Datamızı Oluşturuyoruz
export const gridBannersData: GridBanner[] = [
  {
    id: 1,
    // Gerçek projede bu URL, backend'den AWS S3 veya sunucu klasöründen gelecek
    imageUrl: puskurtme, 
    linkUrl: "/kategori/kopuk-tanklari",
    altText: "Güçlü Püskürtme, Kesintisiz Performans - Maraton Köpük Tankı",
  },
  {
    id: 2,
    imageUrl: detay, 
    linkUrl: "/kategori/detay-temizlik-tabancalari",
    altText: "Detaylarda Fırtına Gibi Temizlik - Tornador",
  },
  {
    id: 3,
    imageUrl: firca, 
    linkUrl: "/kategori/zemin-temizleme-makinalari",
    altText: "Derin Temizlik, Dengeli Fırçalama, Net Parlaklık",
  },
  {
    id: 4,
    imageUrl: bez, 
    linkUrl: "/kategori/bez-sikma-merdaneleri",
    altText: "Daha Kuru Bez, Daha Hızlı Temizlik",
  },
  {
    id: 5,
    imageUrl: vakum, 
    linkUrl: "/kategori/islak-kuru-supurgeler",
    altText: "Islak ve Kuru Temizlikte Tek Çözüm",
  },
  {
    id: 6,
    imageUrl: koltuk, 
    linkUrl: "/kategori/koltuk-yikama-makinalari",
    altText: "Profesyonel Koltuk Yıkamada Güçlü Çözüm",
  }
];