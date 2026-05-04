export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
}

export const sectoralBanners: Banner[] = [
  {
    id: 1,
    title: "Oto Yıkama ve Detay Çözümleri",
    subtitle: "İstasyonunuz için kesintisiz performans sunan profesyonel makineler.",
    // Gerçek projede panelden yüklenen resmin URL'i gelecek
    imageUrl: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1000&auto=format&fit=crop", 
    linkUrl: "/kategori/oto-bakim-detay"
  },
  {
    id: 2,
    title: "Ağır Sanayi ve Fabrika Temizliği",
    subtitle: "Zorlu endüstriyel şartlara uygun, yüksek kapasiteli sistemler.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    linkUrl: "/kategori/yikama-makinalari"
  }
];