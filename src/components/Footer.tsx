import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube, 
  FiArrowUpRight 
} from "react-icons/fi";

// Senin verdiğin data
export const categoriesData = [
  { id: 1, name: "Yıkama Makinaları", slug: "yikama-makinalari" },
  { id: 2, name: "Vakum ve Kurutma Sistemleri", slug: "vakum-ve-kurutma" },
  { id: 3, name: "Oto Bakım ve Detay", slug: "oto-bakim-detay" },
  { id: 4, name: "Ekipman, Pompa ve Donanımlar", slug: "ekipman-ve-donanimlar" },
  { id: 5, name: "Yedek Parçalar", slug: "yedek-parcalar" }
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const kurumsalLinks = [
    { name: "Hakkımızda", href: "/hakkimizda" },
    { name: "Belgelerimiz", href: "/belgeler" },
    { name: "Teknik Servis", href: "/teknik-servis" },
    { name: "İletişim", href: "/iletisim" },
  ];

  return (
    <footer className="w-full bg-[#0a0a0a] text-zinc-400 pt-20 pb-10 relative overflow-hidden">
      
      <div className="mx-auto px-[10%] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Logo ve Motto */}
          <div className="flex flex-col gap-6">
            <h2 className="text-white text-2xl font-bold tracking-tighter">
              MARATON<span className="text-primary-600">.</span>
            </h2>
            <p className="text-sm leading-relaxed max-w-xs">
              Endüstriyel temizlik teknolojilerinde yerli üretim gücüyle dünyaya çözüm sunuyoruz.
            </p>
            <div className="flex gap-4">
              {[FiInstagram, FiLinkedin, FiYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary-600 hover:border-primary-600 hover:text-white transition-all">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Kategoriler (Senin Datandan Geliyor) */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[11px]">Ürün Grupları</h4>
            <ul className="space-y-4 text-sm">
              {categoriesData.map((cat) => (
                <li key={cat.id}>
                  <a href={`/kategori/${cat.slug}`} className="hover:text-primary-500 transition-colors flex items-center group">
                    {cat.name} 
                    <FiArrowUpRight className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 ml-1 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal Menü */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[11px]">Kurumsal</h4>
            <ul className="space-y-4 text-sm">
              {kurumsalLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-primary-500 transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim Bilgileri */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-[11px]">İletişim</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-4">
                <FiMapPin className="text-primary-600 text-xl shrink-0" />
                <p>İkitelli OSB, Metal İş Sanayi Sitesi, Başakşehir/İstanbul</p>
              </div>
              <div className="flex items-center gap-4">
                <FiPhone className="text-primary-600 text-xl shrink-0" />
                <p>0850 123 45 67</p>
              </div>
              <div className="flex items-center gap-4">
                <FiMail className="text-primary-600 text-xl shrink-0" />
                <p>info@maratonmakina.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Telif Hakları Çizgisi */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.25em] opacity-50">
          <p>© {currentYear} MARATON MAKİNA. TÜM HAKLARI SAKLIDIR.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">KVKK</a>
            <a href="#" className="hover:text-white">ÇEREZLER</a>
          </div>
        </div>
      </div>

      {/* DEV ARKA PLAN YAZISI */}
      <div className="absolute -bottom-12 left-0 w-full pointer-events-none select-none overflow-hidden leading-none z-0">
        <h1 className="text-[19vw] font-black text-white/[0.02] tracking-tighter text-center uppercase">
          MARATON
        </h1>
      </div>

    </footer>
  );
}

export default Footer;