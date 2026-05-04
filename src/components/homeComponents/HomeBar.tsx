import { BsGearFill, BsGear } from "react-icons/bs";

function AnnouncementBar() {
  const messages = [
    "10.000 TL Üzeri Siparişlerde Ücretsiz Kargo",
    "Orijinal İtalyan Yedek Parça Garantisi",
    "7/24 Teknik Destek: 0850 123 45 67",
    "Tüm Kredi Kartlarına Vade Farksız 3 Taksit",
    "Endüstriyel Temizlikte 20 Yıllık Tecrübe"
  ];

  const duplicatedMessages = [...messages, ...messages, ...messages];

  return (
    // Premium Zemin: Zinc-950'den (neredeyse siyah) ortaya doğru Zinc-900'e (koyu metalik) yumuşak geçiş.
    // Altına ve üstüne incecik, zarif bir çizgi (border-white/5) ekledik.
    <div className="w-full bg-gradient-to-t from-zinc-950 via-zinc-900 to-zinc-950 overflow-hidden py-3 border-y border-white/5 shadow-md relative">
      <div className="flex whitespace-nowrap animate-marquee items-center cursor-default">
        
        {duplicatedMessages.map((text, index) => (
          <div 
            key={index} 
            className="flex items-center gap-5 mx-4 text-sm md:text-base font-bold font-heading tracking-wider text-zinc-300 uppercase"
          >
            <span className="text-primary-500 text-lg md:text-xl drop-shadow-md animate-[spin_6s_linear_infinite]">
              {index % 2 === 0 ? <BsGearFill /> : <BsGear />}
            </span>

            {text}
          </div>
        ))}

      </div>
      
    </div>
  );
}

export default AnnouncementBar;