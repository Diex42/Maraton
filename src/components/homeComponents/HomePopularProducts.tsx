import { useEffect, useState } from "react"
import { type Product, productsData } from "../../data/products";
import ProductCard from "../ProductCard";


function HomePopularProducts() {

    const [popularProducts, setPopularProducts] = useState<Product[]>([]);

    useEffect(() => {
        setPopularProducts(productsData.slice(0, 5));
    }, []);

    return (
        <section className="w-full px-[10%] pt-20 pb-10 bg-bg-main">

            <div className="w-full flex flex-col gap-10">

                {/* Başlık */}
                <div className="flex flex-row items-center justify-between">
                    <h1 className="flex flex-col md:flex-row md:gap-2 font-heading text-[clamp(1.313rem,1.048rem+0.846vw,2rem)]">
                        <p className="font-bold text-primary-600">EN ÇOK</p>
                        <p className="font-light text-text-main">TERCİH EDİLENLER</p>
                    </h1>

                    <p className=" text-xs font-bold font-text text-text-muted">
                        Sola Kaydır
                    </p>

                </div>

                {/* Ürün Kartları */}
                <div className="w-full flex flex-row gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 scroll-smooth [-webkit-overflow-scrolling:touch] hide-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

                    {popularProducts.map((product) => (
                        <div
                            key={product.id}
                            // Kartların sıkışmasını engeller ve mobilde kaydırınca tam kartın hizada durmasını sağlar
                            className="snap-start shrink-0"
                        >
                            <ProductCard product={product} />
                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default HomePopularProducts
