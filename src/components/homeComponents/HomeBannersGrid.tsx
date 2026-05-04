import { gridBannersData } from "../../data/gridBanners";

function HomeBannersGrid() {
  return (
    <section className="w-full px-[5%] md:px-[10%] py-24 bg-bg-main overflow-hidden">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16 lg:gap-y-24">
        
        {gridBannersData.map((banner, index) => {
          
          // Görsellerin dağınık (scattered) durması için her birine farklı bir yükseklik sapması veriyoruz.
          const getScatteredClass = (i: number) => {
            if (i % 3 === 0) return "lg:-translate-y-8";  // 1. sütun yukarıda
            if (i % 3 === 1) return "lg:translate-y-16";  // 2. sütun aşağıda
            if (i % 3 === 2) return "lg:translate-y-4";   // 3. sütun ortada
            return "";
          };

          return (
            <div 
              key={banner.id}
              className={`relative w-full aspect-[415/200] rounded-xl overflow-hidden group ${getScatteredClass(index)}`}
            >
              {/* Arka Plan Görseli */}
              <img 
                src={banner.imageUrl} 
                alt={banner.altText}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* 
                KESİK (CUTOUT) ALANI: 
                Burayı section'ın arka plan rengine (bg-white) boyayarak görseli kesmişiz illüzyonu yaratıyoruz. 
              */}
              <div className="absolute bottom-0 right-0 w-36 h-12  bg-bg-main rounded-tl-xl flex items-center justify-center pt-2 pl-2 z-10">
                
                {/* 
                  TERS KÖŞE YUVARLAMA (Inverted Border Radius):
                  Bu iki div, kesiğin sert bir 90 derece yerine, A (arc) ile çizilmiş gibi 
                  görsele doğru yumuşakça erimesini (Apple tarzı köşeler) sağlar.
                */}
                <div className="absolute -top-6 right-0 w-6 h-6 bg-transparent rounded-br-xl shadow-[10px_8px_0_0_#F3F4F6]  "></div>
                <div className="absolute bottom-0 -left-6 w-6 h-6 bg-transparent rounded-br-xl shadow-[8px_10px_0_0_#F3F4F6]"></div>

                {/* İçine Oturan Yuvarlak Buton */}
                <a 
                  href={banner.linkUrl}
                  className="w-full h-full rounded-xl flex items-center justify-center font-heading font-bold tracking-wide text-primary-50 bg-primary-500 transition-colors duration-300 hover:bg-primary-600"
                >
                    İNCELE
                </a>

              </div>
              
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default HomeBannersGrid;