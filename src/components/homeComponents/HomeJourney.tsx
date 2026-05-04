import { FiCheckCircle, FiSettings, FiTruck, FiTool, FiArrowRight } from "react-icons/fi";
import { useState } from "react";

function OrderJourney() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const steps = [
    { id: 1, title: "Sipariş ve Onay", icon: <FiCheckCircle />, desc: "Teknik detay teyidi." },
    { id: 2, title: "Kalite Kontrol", icon: <FiSettings />, desc: "Basınç ve motor testleri." },
    { id: 3, title: "Güvenli Sevkiyat", icon: <FiTruck />, desc: "Lojistik teslimat." },
    { id: 4, title: "Kurulum & Eğitim", icon: <FiTool />, desc: "Yerinde ücretsiz eğitim." },
  ];

  return (
    <section className="w-full px-[10%] py-24 bg-bg-main overflow-hidden">
      <div className="mx-auto">
        <h2 className="font-heading text-[clamp(1.313rem,1.048rem+0.846vw,2rem)] font-light text-start mb-24 text-text-main tracking-tight">
          SİPARİŞİNİZİN <span className="text-primary-600 font-bold">YOL HARİTASI</span>
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative">
          {steps.map((step, index) => {
            const isUp = index % 2 === 0;
            const isActive = hoveredIndex !== null && index <= hoveredIndex;
            
            return (
              <div 
                key={step.id}
                className="flex flex-1 items-center relative w-full lg:max-w-[280px]" // Kart genişliği küçültüldü
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Kart Yapısı */}
                <div 
                  className={`relative w-full p-7 rounded-[1.5rem] border border-border transition-all duration-500 z-10 cursor-pointer overflow-hidden
                    ${isUp ? "lg:-translate-y-6" : "lg:translate-y-6"}
                    bg-white shadow-sm
                  `}
                >
                  {/* Dinamik Renk Dolgusu */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500 transition-all ease-out"
                    style={{
                      width: isActive ? "100%" : "0%",
                      transitionDelay: isActive ? `${index * 300}ms` : "0ms",
                      transitionDuration: "400ms"
                    }}
                  />

                  {/* İçerik Konteyneri */}
                  <div className="relative z-20">
                    {/* İkon ve Numara Grubu */}
                    <div className="flex items-center justify-between mb-6">
                      <div 
                        className={`text-3xl transition-colors duration-300`}
                        style={{ 
                            color: isActive ? "#fff" : "var(--primary-600)",
                            transitionDelay: isActive ? `${index * 300 + 100}ms` : "0ms" 
                        }}
                      >
                        {step.icon}
                      </div>
                      <span 
                        className="text-[11px] font-black tracking-tighter opacity-20 italic"
                        style={{ color: isActive ? "#fff" : "#000" }}
                      >
                        0{step.id}
                      </span>
                    </div>

                    {/* Yazılar - Dolana kadar renk değişmez */}
                    <h3 
                      className="text-lg font-bold mb-2 leading-tight transition-colors duration-300"
                      style={{ 
                        color: isActive ? "#fff" : "var(--text-main)",
                        transitionDelay: isActive ? `${index * 300 + 150}ms` : "0ms" 
                      }}
                    >
                      {step.title}
                    </h3>
                    <p 
                      className="text-[13px] leading-relaxed transition-colors duration-300"
                      style={{ 
                        color: isActive ? "rgba(255,255,255,0.8)" : "var(--text-muted)",
                        transitionDelay: isActive ? `${index * 300 + 200}ms` : "0ms" 
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Aradaki Oklar - Kart küçüldüğü için daha ferah */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-15 z-0 opacity-80">
                    <FiArrowRight 
                      size={32} 
                      className={`transition-all duration-700
                        ${isActive ? "text-primary-600 translate-x-2 opacity-100" : "text-secondary-500"}`}
                      style={{ 
                        transitionDelay: isActive ? `${index * 300 + 300}ms` : "0ms" 
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OrderJourney;