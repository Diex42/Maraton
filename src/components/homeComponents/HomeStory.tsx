import { useState } from "react";

// Mock Veri, Veritabanından gelecek
export const mockCampaignStories = [
    {
        id: 10,
        title: "Bahar Fırsatı",
        thumbnailUrl: "https://placehold.co/150x150/009DE0/FFFFFF?text=%2520\nİNDİRİM",
        popupImageUrl: "https://placehold.co/600x800/009DE0/FFFFFF?text=Bahar+Fırsatı+Büyük+Görsel",
        targetLink: "/kategori/basincli-yikama",
    },
    {
        id: 9,
        title: "Bayilik Başvurusu",
        thumbnailUrl: "https://placehold.co/150x150/1E293B/FFFFFF?text=B2B",
        popupImageUrl: "https://placehold.co/600x800/1E293B/FFFFFF?text=Bayilik+Fırsatları+Büyük+Görsel",
        targetLink: "/kurumsal/bayilik",
    },
    {
        id: 8,
        title: "Ücretsiz Kargo",
        thumbnailUrl: "https://placehold.co/150x150/10B981/FFFFFF?text=KARGO\nBEDAVA",
        popupImageUrl: "https://placehold.co/600x800/10B981/FFFFFF?text=Tüm+Türkiye'ye+Ücretsiz+Kargo",
        targetLink: null,
    },
    {
        id: 7,
        title: "Yeni Pompalar",
        thumbnailUrl: "https://placehold.co/150x150/F59E0B/FFFFFF?text=YENİ\nÜRÜN",
        popupImageUrl: "https://placehold.co/600x800/F59E0B/FFFFFF?text=İtalyan+Pompalar+Stokta",
        targetLink: "/kategori/yedek-parca",
    },
    {
        id: 6,
        title: "Katalog 2026",
        thumbnailUrl: "https://placehold.co/150x150/005B82/FFFFFF?text=PDF",
        popupImageUrl: "https://placehold.co/600x800/005B82/FFFFFF?text=2026+Kataloğunu+İndirin",
        targetLink: "/katalog-indir",
    },
    {
        id: 5,
        title: "2 Yıl Garanti",
        thumbnailUrl: "https://placehold.co/150x150/6B7280/FFFFFF?text=GARANTİ",
        popupImageUrl: "https://placehold.co/600x800/6B7280/FFFFFF?text=Tüm+Ürünlerde+Tam+Garanti",
        targetLink: "/kurumsal/garanti",
    },
    {
        id: 4,
        title: "Yerli Üretim",
        thumbnailUrl: "https://placehold.co/150x150/EF4444/FFFFFF?text=YERLİ",
        popupImageUrl: "https://placehold.co/600x800/EF4444/FFFFFF?text=Gururla+Yerli+Üretim",
        targetLink: "/kurumsal/hakkimizda",
        isActive: false
    },
    {
        id: 3,
        title: "Sıcak Su Gücü",
        thumbnailUrl: "https://placehold.co/150x150/009DE0/FFFFFF?text=SICAK\nSU",
        popupImageUrl: "https://placehold.co/600x800/009DE0/FFFFFF?text=Sıcak+Sulu+Yıkama+Makinaları",
        targetLink: "/kategori/basincli-yikama",
    },
    {
        id: 2,
        title: "Vakum Teknolojisi",
        thumbnailUrl: "https://placehold.co/150x150/1E293B/FFFFFF?text=VAKUM",
        popupImageUrl: "https://placehold.co/600x800/1E293B/FFFFFF?text=Islak+ve+Kuru+Vakum+Sistemleri",
        targetLink: "/kategori/vakum-ve-kurutma",
    },
    {
        id: 1,
        title: "Yedek Parçalar sadfsadfsadfasdfsdfs asdasdsad",
        thumbnailUrl: "https://placehold.co/150x150/10B981/FFFFFF?text=PARÇA",
        popupImageUrl: "https://placehold.co/600x800/10B981/FFFFFF?text=Orijinal+Yedek+Parça+Garantisi",
        targetLink: "/kategori/yedek-parcalar",
    }
];


function HomeStory() {

    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const activeStory = activeIndex !== null ? mockCampaignStories[activeIndex] : null;

    const nextStory = (e: React.MouseEvent) => {
        e.stopPropagation();
        setActiveIndex((prev) => {
        if (prev === null) return 0;
        return (prev + 1) % mockCampaignStories.length;
    });
    };

    const prevStory = (e: React.MouseEvent) => {
        e.stopPropagation();
        setActiveIndex((prev) => {
        if (prev === null) return 0;
        return (prev - 1 + mockCampaignStories.length) % mockCampaignStories.length;
    });
    };

    return (
        <section className="pt-35 sm:pt-40 lg:pt-45 bg-bg-main px-[5%] lg:px-[10%] overflow-hidden ">
            <div className="flex justify-end items-end mb-4 lg:hidden">
                <span className="text-[12px] text-text-muted ">
                    Sola kaydır →
                </span>
            </div>
            <div className="w-full flex flex-row items-start justify-start lg:justify-center gap-[4vw] lg:gap-[2vw] overflow-x-auto py-4 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {mockCampaignStories.slice(0, 10).map((story, index) => (
                    <div
                        key={story.id}
                        onClick={() => setActiveIndex(index)}
                        className="flex flex-col items-center justify-start text-center gap-2 cursor-pointer 
                           min-w-[70px] w-[18vw] lg:w-[8vw] max-w-[100px] flex-shrink-0 transition-all duration-300 hover:-translate-y-2"
                    >
                        {/* Yuvarlak Görsel - Boyutlar ekran genişliğine göre fluid (vw) ayarlandı */}
                        <div className={`w-[14vw] h-[14vw] max-w-[80px] max-h-[80px] min-w-[56px] min-h-[56px] rounded-full border-4 border-primary-600 shrink-0 bg-gray-100`}>
                            <img src={story.thumbnailUrl} className="w-full h-full rounded-full object-cover" />
                        </div>

                        {/* Metin Alanı - Sabit 2 satır yüksekliği (fluid leading ile) */}
                        <p className="text-[10px] sm:text-xs font-text font-medium text-text-main w-full line-clamp-2 leading-tight min-h-[2.5em] break-words">
                            {story.title}
                        </p>
                    </div>
                ))}
            </div>


            {/* Story Modal */}
            {activeStory && (
                <div 
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                    onClick={() => setActiveIndex(null)}
                >
                    {/* Modal Content */}
                    <div 
                        className="relative w-full max-w-4xl aspect-video bg-white rounded-xl overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Sol Ok */}
                        <button 
                            onClick={prevStory}
                            className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-20 p-2 lg:p-3 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all shadow-lg"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                        </button>

                        {/* Sağ Ok */}
                        <button 
                            onClick={nextStory}
                            className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-20 p-2 lg:p-3 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all shadow-lg"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                        </button>

                        {/* Kapat Butonu */}
                        <button 
                            onClick={() => setActiveIndex(null)}
                            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        {/* Ana Görsel */}
                        <img 
                            src={activeStory.popupImageUrl} 
                            className="w-full h-full object-cover" 
                            alt={activeStory.title} 
                        />

                        {/* Başlık Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white text-lg lg:text-2xl font-bold">{activeStory.title}</h3>
                            {activeStory.targetLink && (
                                <a 
                                    href={activeStory.targetLink} 
                                    className="inline-block mt-2 px-4 py-2 bg-primary-600 text-white rounded-md text-sm font-semibold hover:bg-primary-700 transition-colors"
                                >
                                    Detayları Gör
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default HomeStory
