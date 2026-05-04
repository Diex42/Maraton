import type { Product } from '../data/products'
import { FiShoppingCart, FiArrowRight } from "react-icons/fi"; // İkonlar için

function ProductCard({ product }: { product: Product }) {
    return (
        <div className="flex flex-col w-[260px] md:w-[280px] bg-white border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group h-full relative">

            {/* 1. Üst Kısım: Görsel ve Etiketler */}
            <div className="relative aspect-square w-full bg-gray-50 p-6 flex items-center justify-center overflow-hidden">

                {/* Görsel Mavi Alan */}

                <div className='absolute top-0 left-0 w-full h-full [clip-path:polygon(0%_0%,100%_0%,100%_20%,0%_100%)] bg-primary-500 z-0'></div>

                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain  transition-transform duration-500 group-hover:scale-110"
                />

                {/* Stok Kodu (B2B için önemli) */}
                <span className="absolute top-3 left-3 bg-white text-text-main text-[10px] font-text font-bold px-2 py-1 rounded shadow-sm border border-border">
                    {product.sku}
                </span>

                {/* Stok Durumu Rozeti */}
                {!product.inStock && (
                    <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                        Stokta Yok
                    </span>
                )}
            </div>

            {/* 2. Alt Kısım: İçerik */}
            <div className="flex flex-col flex-1 p-5">

                {/* Kategori Adı */}
                <span className="text-[11px] font-heading font-bold tracking-wider text-primary-500 uppercase mb-1">
                    {product.category.name}
                </span>

                {/* Ürün Adı */}
                <h3 className="font-heading font-semibold text-text-main text-sm line-clamp-2 min-h-[40px] group-hover:text-primary-600 transition-colors cursor-pointer">
                    {product.name}
                </h3>

                {/* Teknik Özellikler (Sadece ilk 2 tanesi) */}
                <div className="flex flex-col gap-1 mt-3 mb-4">
                    {product.specs.slice(0, 2).map((spec, index) => (
                        <div key={index} className="flex justify-between items-center border-b border-border/50 pb-1 last:border-0 text-xs">
                            <span className="text-text-muted font-text">{spec.label}</span>
                            <span className="font-semibold text-text-main font-text">{spec.value}</span>
                        </div>
                    ))}
                </div>

                {/* Fiyat ve Buton Alanı (En alta yapışması için mt-auto) */}
                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">

                    {/* Fiyat Gösterimi (İndirimli veya Normal) */}
                    <div className="flex flex-col">
                        {product.discountedPrice ? (
                            <>
                                <span className="line-through text-[11px] text-text-muted">
                                    {product.price.toLocaleString('tr-TR')} ₺
                                </span>
                                <span className="font-heading font-bold text-lg text-secondary-600">
                                    {product.discountedPrice.toLocaleString('tr-TR')} ₺
                                </span>
                            </>
                        ) : (
                            <>
                                <span className="text-[10px] text-text-muted">Liste Fiyatı</span>
                                <span className="font-heading font-bold text-lg text-primary-600">
                                    {product.price.toLocaleString('tr-TR')} ₺
                                </span>
                            </>
                        )}
                    </div>

                    {/* Sepete Ekle Butonu */}
                    <button
                        disabled={!product.inStock}
                        className="group/btn h-10 w-10 hover:w-[125px] flex items-center justify-center rounded-xl bg-bg-main border border-border text-text-main hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 overflow-hidden disabled:opacity-50 disabled:hover:w-10 disabled:hover:bg-bg-main disabled:hover:text-text-main disabled:cursor-not-allowed"
                    >
                        {product.inStock ? (
                            <>
                                {/* İkonun sıkışmaması için shrink-0 ekledik */}
                                <FiShoppingCart size={18} className="shrink-0 group-hover/btn:scale-110 transition-transform duration-300" />

                                {/* Yazı başlangıçta 0 genişlikte ve görünmez. Hover ile genişleyip belirginleşiyor */}
                                <span className="max-w-0 opacity-0 whitespace-nowrap overflow-hidden transition-all duration-300 group-hover/btn:max-w-[100px] group-hover/btn:opacity-100 group-hover/btn:ml-2 text-sm font-medium">
                                    Sepete Ekle
                                </span>
                            </>
                        ) : (
                            <>
                                <FiArrowRight size={18} className="shrink-0" />
                                {/* Stokta yoksa detaya gitmesi için "İncele" yazısı çıkardık (isteğe bağlı) */}
                                <span className="max-w-0 opacity-0 whitespace-nowrap overflow-hidden transition-all duration-300 group-hover/btn:max-w-[100px] group-hover/btn:opacity-100 group-hover/btn:ml-2 text-sm font-medium">
                                    İncele
                                </span>
                            </>
                        )}
                    </button>

                </div>
            </div>

        </div>
    )
}

export default ProductCard