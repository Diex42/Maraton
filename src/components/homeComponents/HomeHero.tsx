import { FaAngleDoubleRight } from "react-icons/fa"
import { FaCircleCheck } from "react-icons/fa6"
import makine from '../../assets/basınclımakine kopya.webp'
import { PiGearFineBold } from "react-icons/pi"
import { GrBriefcase } from "react-icons/gr"

const categories = [
  { id: 1, name: 'Basınçlı Yıkama Makineleri' },
  { id: 2, name: 'Vakum Makineleri' },
  { id: 3, name: 'Endüstriyel Temizlik Ekipmanları' },
  { id: 4, name: 'Yedek Parçalar ve Aksesuarlar' },
]

function HomeHero() {
  return (
    <section className="bg-bg-main min-h-screen lg:min-h-[90dvh] flex flex-row items-start justify-center px-[10%] pt-[clamp(3rem,5vw,5rem)] pb-[clamp(6rem,8vw,12rem)]">

      <div className="w-full max-w-[1600px] flex flex-col lg:flex-row lg:items-center justify-center gap-10 lg:gap-[3.75rem]">

        {/* Yazı Alanı */}
        <div className="w-full lg:w-1/2 flex flex-col items-center text-center lg:text-start lg:items-start justify-center gap-5 relative lg:pr-10">

          {/* Arka Plan Efekti */}
          <div className="absolute w-full h-full flex items-center justify-center lg:justify-start pointer-events-none">
            <div className="w-[50%] h-[50%] rounded-full bg-primary-500 blur-3xl opacity-20"></div>
          </div>

          <h2 className="font-text text-[clamp(0.5rem,2vw+0.5rem,1rem)] px-2 py-1 bg-primary-50 text-primary-500 border border-primary-500/40 rounded-2xl z-10">
            Endüstriyel Güç ve Mühendislik
          </h2>

          <h1 className="font-heading font-semibold text-[clamp(2rem,2.462vw+1.231rem,4rem)] leading-tight lg:leading-none z-10 text-text-main">
            MAKSİMUM BASINÇ 
            <p className="font-light">SINIR TANIMAYAN GÜÇ</p>
          </h1>

          <p className="font-text text-[clamp(0.5rem,2vw+0.5rem,1rem)] max-w-md z-10 text-text-main">
            <span className="text-primary-500">MARATON MAKİNA</span>'nın yerli üretim, dayanıklı basınçlı yıkama ve vakum makineleriyle işletmenizin verimliliğini artırın. En zorlu endüstriyel temizlik işlerinde en büyük yardımcınız.
          </p>

          <div className="flex flex-row items-center justify-center gap-4 z-10">
            <div className="flex flex-row items-center justify-center gap-1">
              <FaCircleCheck className="w-6 h-6 text-primary-500" />
              <p className="font-text font-semibold text-[clamp(0.5rem,2vw+0.5rem,1rem)] text-text-main">Yerli Üretim</p>
            </div>
            <div className="flex flex-row items-center justify-center gap-1">
              <FaCircleCheck className="w-6 h-6 text-primary-500" />
              <p className="font-text font-semibold text-[clamp(0.5rem,2vw+0.5rem,1rem)] text-text-main">1 Yıl Tam Garanti</p>
            </div>
          </div>

          {/* Butonlar */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-5 z-10 w-full md:w-auto mt-2">
            <button className="w-full md:w-auto px-5 py-2 bg-primary-500 rounded-lg flex items-center justify-center gap-2 origin-bottom-left border-2 border-primary-500 transition-all duration-300 drop-shadow-xl drop-shadow-bg-main hover:drop-shadow-primary-500/50 hover:scale-105 group">
              <p className="font-heading font-bold text-lg text-white">ÜRÜNLERİ İNCELE</p>
              <FaAngleDoubleRight className="text-white -rotate-45 duration-300 group-hover:translate-x-2 group-hover:-translate-y-1" />
            </button>

            <button className="w-full md:w-auto px-5 py-2 rounded-lg flex items-center justify-center gap-2 origin-bottom-left border-2 border-primary-500 transition-all duration-300 hover:scale-105 group">
              <p className="font-heading font-bold text-lg text-primary-500">TEKLİF AL</p>
              <FaAngleDoubleRight className="text-primary-500 -rotate-45 duration-300 group-hover:translate-x-2 group-hover:-translate-y-1" />
            </button>
          </div>

        </div>

        {/* Grid Alanı */}
        <div className="w-full lg:w-1/2 min-h-[700px] lg:min-h-[600px] grid grid-cols-1 md:grid-cols-5 grid-rows-4 md:grid-rows-2 gap-7">

          {/* Yedek Parça */}
          <div className="relative h-full col-span-1 md:col-span-3 row-span-1 rounded-xl bg-secondary-900/90 shadow-[inset_0_40px_30px_20px_#00334E] flex flex-col items-start justify-start gap-5 p-5 overflow-hidden">
            <h2 className="font-heading font-semibold text-primary-50 text-[clamp(1.3rem,3vw,1.8rem)]">YEDEK PARÇA GÜVENCESİ</h2>
            <p className="font-text text-primary-50/90 text-[clamp(0.2rem,3vw,1rem)]">Türkiye'nin her yerine hızlı teknik servis ve anında yedek parça temini.</p>
            <div className="w-full h-full flex items-end justify-end">
              <button className="px-4 py-2 bg-bg-main rounded-2xl flex flex-row items-center justify-center gap-2 group transition-all">
                <p className="font-text font-semibold text-secondary-500">Yedek Parçaları İncele</p>
                <FaAngleDoubleRight className="opacity-0 w-0 text-secondary-500 duration-300 group-hover:opacity-100 group-hover:w-5"/>
              </button>
            </div>
            <PiGearFineBold className="absolute -left-10 -bottom-10 text-bg-main/40 w-30 h-30 animate-[spin_5s_linear_infinite]"/>
          </div>

          {/* Toptan Alım */}
          <div className="relative h-full col-span-1 md:col-span-3 row-span-1 md:row-start-2 rounded-xl bg-primary-600/90 shadow-[inset_0_40px_30px_20px_#006DA8] flex flex-col items-start justify-start gap-5 p-5 overflow-hidden">
            <h2 className="font-heading font-semibold text-primary-50 text-[clamp(1.3rem,3vw,1.8rem)]">TOPTAN ALIM VE BAYİLİK</h2>
            <p className="font-text text-primary-50/90 text-[clamp(0.2rem,3vw,1rem)]">Toptan siparişlerinizde bayilere özel iskonto oranlarından yararlanmak için teklif oluşturun.</p>
            <div className="w-full h-full flex items-end justify-end">
              <button className="px-4 py-2 bg-bg-main rounded-2xl flex flex-row items-center justify-center gap-2 group transition-all">
                <p className="font-text font-semibold text-secondary-500">Teklif Al</p>
                <FaAngleDoubleRight className="opacity-0 w-0 text-secondary-500 duration-300 group-hover:opacity-100 group-hover:w-5"/>
              </button>
            </div>
            <GrBriefcase className="absolute -left-3 -bottom-3 text-bg-main/40 w-25 h-25 "/>
          </div>

          {/* Kategoriler */}
          <div className="h-full col-span-1 md:col-span-2 row-span-2 rounded-xl bg-black/80 shadow-[inset_0_40px_30px_20px_rgba(0,0,0,0.4)] flex flex-col items-center justify-between py-4 overflow-hidden">
            <div className="flex flex-col items-center justify-start gap-4 h-1/2 w-full px-2">
              <h2 className="font-heading text-[clamp(1.3rem,3vw,1.8rem)] text-primary-50 text-center">KATEGORİLER</h2>
              <div className="flex flex-col items-start justify-center gap-2 group/list w-full pl-4">
                {categories.map((category) => (
                  <div key={category.id} className="flex flex-row items-center justify-start gap-2 transition-all origin-left group hover:scale-105">
                    <div className="w-3 h-3 rounded-full border border-primary-50 duration-300 flex-shrink-0 group-hover:bg-primary-500 group-hover:border-primary-500"></div>
                    <p className="font-text text-sm text-primary-50 duration-300 group-hover:!text-primary-50 group-hover/list:text-text-muted">{category.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Görsel */}
            <div className="h-1/2 w-full flex items-end justify-center relative">
              <img src={makine} alt="Endüstriyel Temizlik Makinesi" className="object-contain h-[120%] absolute -bottom-4 -left-6" />
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default HomeHero