import { motion } from "framer-motion";
import { FaThumbsUp, FaPhoneAlt, FaCreditCard } from "react-icons/fa";

const features = [
    {
        icon: FaThumbsUp,
        title: "100% Satisfaction Guaranteed",
        description:
            "Kami berkomitmen memberikan produk berkualitas dan pelayanan terbaik kepada setiap pelanggan. Kepuasan pelanggan menjadi prioritas utama untuk produk yang sesuai kebutuhan dengan harga yang terjangkau.",
    },
    {
        icon: FaPhoneAlt,
        title: "24/7 Online Service",
        description:
            "Layanan pelanggan tersedia secara online untuk membantu Anda kapan saja. Konsumen dapat bertanya mengenai produk, stok barang, harga, maupun proses pemesanan dengan mudah melalui media sosial atau WhatsApp.",
    },
    {
        icon: FaCreditCard,
        title: "Payment With Secure System",
        description:
            "Proses pembayaran dilakukan dengan sistem yang aman dan terpercaya. Pelanggan dapat bertransaksi dengan nyaman karena terdapat penjagaan efektif secara transparan dan profesional.",
    },
];

function FeatureCards() {
    return (
        <section className="bg-[#f5f7f8] py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="bg-white rounded-xl p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-[#e8ecee]"
                        >
                            <div className="w-14 h-14 bg-[#1f547a] rounded-full flex items-center justify-center mb-6">
                                <feature.icon className="text-white text-xl" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeatureCards;
