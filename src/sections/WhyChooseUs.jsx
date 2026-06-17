import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

function WhyChooseUs() {
    return (
        <>
            <section className="bg-latar py-24 px-6 relative overflow-hidden">
                {/* Background Texture & Glows */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                    <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-white/5 blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#25D366]/10 blur-[100px]"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* LEFT - Text */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                                Mengapa Memilih
                                <br />
                                BeMart
                            </h2>

                            <p className="text-white/80 mt-6 leading-relaxed max-w-lg">
                                BeMart hadir sebagai pusat seragam sekolah dan perlengkapan
                                pendidikan yang lengkap mulai dari TK hingga SMA.
                                BeMart bekerja sama dengan berbagai brand terpercaya
                                seperti Zoya dan Ethica untuk memberikan kualitas terbaik
                                bagi pelanggan.
                            </p>

                            <a
                                href="https://wa.me/6282185765"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-block mt-8 bg-black text-white px-10 py-4 font-semibold hover:-translate-y-1 transition-all"
                            >
                                Belanja Sekarang
                            </a>
                        </motion.div>

                        {/* RIGHT - Brand Logos */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="grid grid-cols-2 gap-4"
                        >
                            <div className="bg-white rounded-xl h-[180px] flex items-center justify-center p-6">
                                <img
                                    src="/images/brands/ethica.png"
                                    alt="Ethica"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>

                            <div className="bg-white rounded-xl h-[380px] flex items-center justify-center p-6 row-span-2">
                                <img
                                    src="/images/brands/zoya.png"
                                    alt="Zoya"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>

                            <div className="bg-white rounded-xl h-[180px] flex items-center justify-center p-6">
                                <img
                                    src="/images/brands/rabbani.png"
                                    alt="Rabbani"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                        </motion.div>
                    </div>


                </div>
            </section>

            {/* CTA Banner */}
            <section className="bg-latar py-16 px-6 border-t border-white/10 relative overflow-hidden">
                {/* Background Texture & Glows */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                    <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/5 blur-[120px]"></div>
                </div>

                <div className="max-w-3xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-white text-3xl sm:text-4xl font-bold">
                            Siap Berbelanja?
                        </h2>
                        <p className="text-white/70 mt-4 text-lg">
                            Hubungi kami sekarang untuk mendapatkan seragam dan perlengkapan sekolah terbaik.
                        </p>
                        <a
                            href="https://wa.me/6282185765"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 mt-8 bg-[#25D366] text-white px-8 py-4 font-semibold rounded-md shadow-[0_12px_28px_rgba(37,211,102,0.35)] hover:-translate-y-1 hover:bg-[#20bd5a] transition-all"
                        >
                            <FaWhatsapp />
                            Hubungi via WhatsApp
                        </a>
                    </motion.div>
                </div>
            </section>
        </>
    );
}

export default WhyChooseUs;
