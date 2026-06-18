import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ProductCard from "../components/ProductCard";
import { trendingProducts } from "../data/products";

function TrendingProducts() {
    return (
        <section id="trending" className="bg-latar py-14 sm:py-16 relative overflow-hidden">
            {/* Background Texture & Glows */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-black/20 blur-[100px]"></div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 sm:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-white/60 text-sm mb-4 font-medium flex items-center gap-3">
                            <span className="h-px w-8 bg-white/60" />
                            Produk Terpopuler Kami
                        </p>

                        <h2 className="text-white text-4xl sm:text-5xl font-semibold leading-tight">
                            Produk Terpopuler
                            <br />
                            Saat Ini
                        </h2>

                        <a
                            href="#products"
                            className="inline-flex mt-10 bg-white text-[#1f547a] px-8 py-4 font-semibold hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                        >
                            Lainnya
                        </a>
                    </motion.div>

                    <div className="min-w-0">
                        <Swiper
                            modules={[Navigation, Pagination]}
                            navigation
                            pagination={{ clickable: true }}
                            spaceBetween={24}
                            slidesPerView={3}
                            breakpoints={{
                                320: {
                                    slidesPerView: 1,
                                },
                                720: {
                                    slidesPerView: 2,
                                },
                                1160: {
                                    slidesPerView: 3,
                                },
                            }}
                        >
                            {trendingProducts.map((product) => (
                                <SwiperSlide key={product.id}>
                                    <ProductCard product={product} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TrendingProducts;
