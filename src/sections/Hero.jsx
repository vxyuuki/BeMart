import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiOutlineX, HiStar, HiShieldCheck, HiUsers, HiSparkles, HiLightningBolt } from "react-icons/hi";
import landingImage from "../assets/images/landing_page-removebg-preview.png";

function Hero() {
    const { scrollYProgress } = useScroll();
    const headlineY = useTransform(scrollYProgress, [0, 0.28], [0, -46]);
    const verticalY = useTransform(scrollYProgress, [0, 0.36], [0, 90]);

    return (
        <section id="home" className="relative min-h-[92svh] flex flex-col lg:flex-row overflow-hidden bg-[#eef3f4]">
            {/* LEFT - Logo, headline, CTA */}
            <div className="w-full lg:w-[44%] bg-[#eef3f4] flex flex-col justify-between px-8 py-7 sm:px-10 lg:px-12 lg:py-9 mt-16 lg:mt-0">
                {/* Logo */}
                <motion.a
                    href="#home"
                    className="block mt-4 lg:mt-0"
                    aria-label="BeMart"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="font-serif text-3xl sm:text-4xl font-bold tracking-[6px] text-black">BEMART</span>
                    <span className="block text-[10px] sm:text-xs tracking-[3px] text-[#4b5560] mt-0.5 uppercase">Seragam Sekolah Lengkap</span>
                </motion.a>

                {/* Headline + CTA */}
                <motion.div style={{ y: headlineY }} className="max-w-md py-14 lg:py-10">
                    <h1 className="text-[clamp(3rem,8vw,5.9rem)] font-extrabold leading-[0.98] text-black tracking-tight">
                        {["Solusi", "Lengkap", "Kebutuhan", "Sekolah."].map((word, i) => (
                            <motion.span
                                key={word}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.3 + i * 0.15,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="block"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-7 text-[#4b5560] text-base sm:text-lg leading-relaxed font-medium"
                    >
                        Seragam Nasional, atribut dan aksesoris lengkap untuk semua jenjang.
                        Kualitas juara, harga bersahabat, belanja tanpa ribet.
                    </motion.p>

                    <motion.a
                        href="https://wa.me/6282185765"
                        target="_blank"
                        rel="noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center gap-3 mt-8 bg-[#25D366] text-white px-7 py-4 font-semibold rounded-md shadow-[0_18px_32px_rgba(37,211,102,0.3)] hover:-translate-y-1 hover:bg-[#20bd5a] transition"
                    >
                        <FaWhatsapp className="text-xl" />
                        Belanja Sekarang
                    </motion.a>
                </motion.div>
            </div>

            {/* RIGHT - Blue panel with image + FOR SCHOOL text */}
            <div className="w-full lg:flex-1 bg-[#1f547a] relative min-h-[430px] flex flex-col overflow-hidden">
                {/* 1. Abstract Background Shapes & Grid */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    {/* Grid Pattern */}
                    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                    {/* Glows */}
                    <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-white/10 blur-[90px]"></div>
                    <div className="absolute bottom-[5%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#25D366]/20 blur-[100px]"></div>
                </div>

                {/* 2. Floating Decorative Icons */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="absolute top-[25%] left-[45%] text-white/30">
                        <HiSparkles className="w-8 h-8" />
                    </motion.div>
                    <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-[18%] right-[20%] text-white/20">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v8m-4-4h8" /></svg>
                    </motion.div>
                    <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }} className="absolute bottom-[35%] left-[30%] text-white/30">
                        <HiStar className="w-6 h-6" />
                    </motion.div>
                </div>

                {/* FOR SCHOOL text - horizontal, left-aligned */}
                <div className="relative z-10 px-8 lg:px-10 pt-8 lg:pt-12">
                    <motion.h2
                        style={{ y: verticalY }}
                        className="text-white font-extrabold text-[clamp(2rem,4vw,3.5rem)] tracking-[0.2em] opacity-90 drop-shadow-lg"
                    >
                        UNTUK SEKOLAH
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="text-white/80 mt-2 max-w-sm text-sm lg:text-base leading-relaxed"
                    >
                        Penuhi segala kebutuhan perlengkapan sekolah dengan kualitas premium, desain yang nyaman, dan harga terbaik.
                    </motion.p>
                </div>

                {/* Floating Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 30, x: -20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
                    className="absolute top-[28%] left-[8%] lg:left-[10%] bg-white/10 backdrop-blur-md border border-white/20 p-3 lg:p-4 rounded-xl flex items-center gap-3 shadow-xl z-20"
                >
                    <div className="bg-amber-400 p-2 lg:p-2.5 rounded-full text-white shadow-lg shadow-amber-400/30">
                        <HiStar className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm lg:text-base leading-tight">Kualitas Juara</p>
                        <p className="text-white/70 text-xs mt-0.5">Bahan nyaman & awet</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30, x: 20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
                    className="absolute top-[45%] left-[20%] lg:left-[28%] bg-white/10 backdrop-blur-md border border-white/20 p-3 lg:p-4 rounded-xl flex items-center gap-3 shadow-xl z-20"
                >
                    <div className="bg-emerald-400 p-2 lg:p-2.5 rounded-full text-white shadow-lg shadow-emerald-400/30">
                        <HiShieldCheck className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm lg:text-base leading-tight">Terpercaya</p>
                        <p className="text-white/70 text-xs mt-0.5">Pilihan banyak sekolah</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30, x: -20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
                    className="absolute top-[62%] left-[5%] lg:left-[12%] bg-white/10 backdrop-blur-md border border-white/20 p-3 lg:p-4 rounded-xl flex items-center gap-3 shadow-xl z-20"
                >
                    <div className="bg-rose-400 p-2 lg:p-2.5 rounded-full text-white shadow-lg shadow-rose-400/30">
                        <HiLightningBolt className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm lg:text-base leading-tight">Respon Cepat</p>
                        <p className="text-white/70 text-xs mt-0.5">Layanan sigap & ramah</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30, x: 20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
                    className="absolute top-[79%] left-[15%] lg:left-[25%] bg-white/10 backdrop-blur-md border border-white/20 p-3 lg:p-4 rounded-xl flex items-center gap-3 shadow-xl z-20"
                >
                    <div className="bg-blue-400 p-2 lg:p-2.5 rounded-full text-white shadow-lg shadow-blue-400/30 flex-shrink-0">
                        <HiUsers className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm lg:text-base leading-tight">1.000+ Pelanggan</p>
                        <div className="flex -space-x-2 mt-1">
                            <img className="w-5 h-5 rounded-full border border-white" src="https://i.pravatar.cc/100?img=1" alt="user" />
                            <img className="w-5 h-5 rounded-full border border-white" src="https://i.pravatar.cc/100?img=2" alt="user" />
                            <img className="w-5 h-5 rounded-full border border-white" src="https://i.pravatar.cc/100?img=3" alt="user" />
                            <div className="w-5 h-5 rounded-full border border-white bg-gray-500 flex items-center justify-center text-[8px] text-white font-bold">+</div>
                        </div>
                    </div>
                </motion.div>

                {/* Landing image */}
                <motion.img
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                    src={landingImage}
                    alt="BeMart Students"
                    className="absolute bottom-0 right-[-5%] lg:right-0 w-[90%] lg:w-[85%] max-w-[550px] h-auto object-contain z-10 drop-shadow-2xl"
                />
            </div>
        </section>
    );
}

export default Hero;
