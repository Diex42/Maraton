import { FaPhone, FaSearch } from "react-icons/fa"
import { IoIosMail } from "react-icons/io"
import logo from '../assets/maraton-logo.webp'
import { LiaShoppingBasketSolid } from "react-icons/lia"
import { MdOutlineFavoriteBorder } from "react-icons/md"
import { IoPersonOutline } from "react-icons/io5"
import { useEffect, useState } from "react"
import { VscListSelection } from "react-icons/vsc"
import { categoriesData } from "../data/categories"


function Header() {

    const [isScrolled, setIsScrolled] = useState(false);

    const [isOpenMenu, setIsOpenMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Sayfa 50 pikselden fazla kaydırıldıysa true yap
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        // Event listener'ı ekle
        window.addEventListener('scroll', handleScroll);

        // Bileşen kapandığında (unmount) listener'ı temizle (Performans için önemli!)
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    return (
        <header className={`fixed top-3 sm:top-0 left-0 w-full flex flex-col items-center z-100 transition-all duration-500
        ${isScrolled ? 'gap-0' : 'gap-4'}
        `}>

            {/* Menü Arka Plan */}
            {isOpenMenu &&
                <div className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm z-10"
                    onClick={() => setIsOpenMenu(false)}
                >

                </div>
            }


            {/* Üst Menü */}
            <div className="hidden sm:flex w-full h-7 bg-secondary-900 border px-[10%] items-center justify-between z-20">

                <div className="flex flex-row items-center justify-center gap-5">
                    <a href="tel:+903322220071" className="flex flex-row items-center justify-center gap-1 text-primary-50 transition-all duration-300 hover:text-white group">
                        <FaPhone className="scale-x-[-1] w-4 h-4 " />
                        <span className="hidden md:block font-text text-[clamp(0.7rem,0.62rem+0.4vw,1rem)]">0 332 222 00 71</span>
                    </a>

                    <a href="mailto:info@maratonmakina.com" className="flex flex-row items-center justify-center gap-1 text-primary-50 transition-all duration-300 hover:text-white group">
                        <IoIosMail className="scale-x-[-1] w-5 h-5 " />
                        <span className="hidden md:block font-text text-[clamp(0.7rem,0.62rem+0.4vw,1rem)]">info@maratonmakina.com</span>
                    </a>
                </div>

                {/* */}
                <div className="flex flex-row items-center justify-center gap-2 md:gap-5 text-[clamp(0.7rem,0.633rem+0.33vw,0.9rem)] text-primary-50/70 font-text transition-all ">
                    <p className="duration-300 hover:text-primary-50 cursor-pointer">Sipariş Takibi</p>
                    <p className="duration-300 hover:text-primary-50 cursor-pointer">Katalog İndir</p>
                    <p className="duration-300 hover:text-primary-50 cursor-pointer">Bayi Girişi</p>
                </div>

            </div>

            {/* Alt menü */}
            <div className="w-full h-25 px-[2%] sm:px-[10%] z-20 ">

                <div className=" w-full h-full flex flex-col items-center justify-center gap-0">

                    {/* Logo Menü */}
                    <div className={`relative flex flex-row w-full h-15 rounded-xl bg-border  border-secondary-900/50 items-center justify-between py-2 px-5 transition-all duration-500
                    ${isScrolled ? 'sm:rounded-b-xl sm:rounded-t-none border sm:border-t-border ' : 'rounded-xl border'}    
                `}>

                        {/* Logo */}
                        <div className="w-[40%] md:w-[25%] h-full ">
                            <img src={logo} alt="Maraton Makina Logo" className="h-full w-auto object-contain cursor-pointer" />
                        </div>

                        {/* Arama Yeri */}
                        <div className="hidden md:flex w-[30%] h-full flex-row items-center rounded-xl overflow-hidden">
                            <div className="w-[90%] h-full rounded-l-xl border-y-2 border-l-2 border-gray-300 focus-within:border-primary-500   transition-all overflow-hidden ">
                                <input
                                    type="text"
                                    placeholder="Ürün ara..."
                                    className="w-full h-full px-4 py-2 outline-none bg-white font-text"
                                />
                            </div>

                            <div className="w-[10%] h-full bg-primary-500 border-2 border-primary-500 flex items-center justify-center cursor-pointer group ">
                                <FaSearch className="w-5 h-5 text-primary-50 transition-transform duration-200 group-hover:scale-115" />
                            </div>
                        </div>

                        {/* Hesap Alanı */}
                        <div className="w-[50%] md:w-[25%] h-full flex flex-row items-center justify-end gap-5">

                            <div className=" relative h-full flex items-center justify-center group">
                                <LiaShoppingBasketSolid className="text-[clamp(1.3rem,0.9rem+1vw,1.7rem)] text-primary-600 transition-all duration-200 group-hover:scale-110" />
                                <div className="absolute top-0 right-0 w-3 h-3 flex items-center justify-center rounded-full bg-primary-500 p-1 ">
                                    <span className="text-[10px] font-heading font-bold text-primary-50">2</span>
                                </div>
                            </div>

                            <MdOutlineFavoriteBorder className="text-[clamp(1.3rem,0.9rem+1vw,1.7rem)] text-primary-600 transition-all duration-200 hover:scale-110" />

                            <IoPersonOutline className="text-[clamp(1.3rem,0.9rem+1vw,1.7rem)] text-primary-600 transition-all duration-200 hover:scale-110" />

                        </div>




                    </div>

                    {/* Kategori Menü */}
                    <div className={` relative w-[80%] h-10 border-x border-b bg-border border-secondary-900/50 flex flex-row items-center justify-between md:justify-center gap-10 py-[1%] px-[2%] md:py-0
                    transition-all duration-200 ${isOpenMenu ? 'rounded-b-none' : 'rounded-b-xl'}`}>
                        {categoriesData.map((category) => (
                            <div
                                key={category.id}
                                className="hidden md:block font-heading text-[clamp(0.6rem,0.302rem+0.62vw,1rem)] text-text-main font-semibold transition-all cursor-pointer relative group"
                            >
                                <p className="">{category.name}</p>
                                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-primary-500 duration-400 group-hover:left-0 group-hover:w-full"></div>
                            </div>
                        ))}

                        <div className="flex md:hidden w-[70%] h-full flex-row items-center rounded-xl overflow-hidden">
                            <div className="w-[90%] h-full rounded-l-xl border-y-2 border-l-2 border-gray-300 focus-within:border-primary-500   transition-all overflow-hidden ">
                                <input
                                    type="text"
                                    placeholder="Ürün ara..."
                                    className="w-full h-full px-4 py-2 outline-none bg-white font-text"
                                />
                            </div>

                            <div className="w-[10%] h-full bg-primary-500 border-2 border-primary-500 flex items-center justify-center cursor-pointer group ">
                                <FaSearch className="w-4 h-4 text-primary-50 transition-transform duration-200 group-hover:scale-115" />
                            </div>
                        </div>

                        <VscListSelection
                            className="scale-x-[-1] md:hidden text-2xl text-secondary-500"
                            onClick={() => setIsOpenMenu(!isOpenMenu)}
                        />

                        {/* Mobil Menü */}
                        <div className={`absolute top-full left-1/2 -translate-x-1/2 w-full  rounded-b-xl transition-all duration-500 border-secondary-900/50 bg-border
                        ${isOpenMenu ? 'h-auto opacity-100 py-4 flex flex-col items-start justify-start gap-4 px-2 border-b border-x' : 'h-0 opacity-0 border-none overflow-hidden'}`}>

                            <div className="flex flex-col w-full items-start justify-start gap-1 border-b pb-2 border-secondary-900/50">
                                {categoriesData.map((category) => (
                                    <div
                                        key={category.id}
                                        className="text-sm font-text font-medium flex flex-row items-center gap-2 text-text-main"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                                        <p>{category.name}</p>

                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col w-full items-start justify-start gap-1 border-b pb-2 border-secondary-900/50">
                                <a href="tel:+903322220071" className="flex flex-row items-center justify-center gap-2">
                                    <FaPhone className="scale-x-[-1] w-4 h-4 text-primary-500 " />
                                    <span className="font-text text-text-main text-sm">0 332 222 00 71</span>
                                </a>

                                <a href="mailto:info@maratonmakina.com" className="flex flex-row items-center justify-center gap-2 ">
                                    <IoIosMail className="scale-x-[-1] w-5 h-5 text-primary-500 " />
                                    <span className="font-text text-text-main text-sm">info@maratonmakina.com</span>
                                </a>
                            </div>

                            <div className="flex flex-row w-full items-start justify-between gap-1 font-text font-bold text-text-main text-sm">
                                <p className="">Sipariş Takibi</p>
                                <p className="">Katalog İndir</p>
                                <p className="">Bayi Girişi</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
