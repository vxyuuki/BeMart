import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { allProducts } from "../data/allProducts";

function Products() {
    const getBadge = (status) => {
        switch (status) {
            case "Tersedia":
                return "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
            case "Stok Terbatas":
                return "bg-amber-500/20 text-amber-300 border border-amber-500/30";
            case "Stok Habis":
                return "bg-rose-500/20 text-rose-300 border border-rose-500/30";
            default:
                return "bg-gray-500/20 text-gray-300 border border-gray-500/30";
        }
    };

    return (
        <section id="products" className="bg-latar py-24 relative overflow-hidden">
            {/* Background Texture & Glows */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-black/20 blur-[100px]"></div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 sm:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <p className="text-white/60 uppercase tracking-[4px] text-sm font-medium">
                        Koleksi Lengkap
                    </p>

                    <h2 className="text-4xl sm:text-5xl font-semibold text-white mt-3">
                        Katalog Produk Kami
                    </h2>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {allProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col"
                        >
                            {/* Inner Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

                            <div className="relative z-10 flex flex-col flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`text-[11px] px-3 py-1 rounded-full font-semibold tracking-wide ${getBadge(product.status)}`}>
                                        {product.status}
                                    </div>
                                    <span className="text-white font-bold text-lg">{product.price}</span>
                                </div>

                                <div className="relative h-56 rounded-xl overflow-hidden bg-white/80 mb-5 flex items-center justify-center p-4 shadow-inner">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-xl"
                                    />
                                </div>

                                <h3 className="font-serif font-semibold text-xl text-white group-hover:text-amber-200 transition-colors duration-300 leading-tight mb-2">
                                    {product.name}
                                </h3>

                                {/* Push CTA to bottom */}
                                <div className="mt-auto pt-5 border-t border-white/10 flex justify-between items-center">
                                    <a
                                        href={`https://wa.me/6282185765?text=${encodeURIComponent(
                                            `Halo BeMart, saya tertarik dengan produk ${product.name} seharga ${product.price}.`
                                        )}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="w-full bg-[#25D366] text-white py-3 rounded-lg flex items-center justify-center gap-2 font-semibold hover:bg-[#20bd5a] transition-colors shadow-lg"
                                    >
                                        <FaWhatsapp className="text-lg" />
                                        Beli Sekarang
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Products;
