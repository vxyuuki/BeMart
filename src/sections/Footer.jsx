import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-black text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Left - Description & Social */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">BeMart</h3>
                        <p className="text-white/70 text-sm leading-relaxed mb-6">
                            Be Mart Adalah Pusat Seragam Dan Kebutuhan Sekolah
                            Dengan Kualitas Premium. Kami Menyediakan Koleksi
                            Lengkap Untuk SD, SMP, SMA, Hingga Pramuka, Serta
                            Aksesoris Penunjang Aktivitas Belajar Anak.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                            >
                                <FaFacebookF />
                            </a>
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="#"
                                aria-label="WhatsApp"
                                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                            >
                                <FaWhatsapp />
                            </a>
                        </div>
                    </div>

                    {/* Center - Logo */}
                    <div className="flex flex-col items-center justify-center text-center">
                        <span className="font-serif text-4xl font-bold tracking-[6px] text-white">BEMART</span>
                        <p className="text-white/60 text-xs tracking-[3px] uppercase mt-2">
                            Seragam Sekolah Lengkap
                        </p>
                        <div className="w-48 h-px bg-white/30 mt-6" />
                    </div>

                    {/* Right - Location & Hours */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Lokasi Toko BeMart</h3>
                        <div className="w-full h-[150px] rounded-lg overflow-hidden mb-4 opacity-90 hover:opacity-100 transition-opacity">
                            <iframe 
                                src="https://maps.google.com/maps?q=Bulian%20Bisnis%20Center%20(BBC)%20Jambi&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Lokasi BeMart - Bulian Bisnis Center"
                            ></iframe>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed mb-4">
                            Bulian Bisnis Center<br />
                            Depan Bank BRI
                        </p>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Buka: Senin &ndash; Minggu<br />
                            07.00 &ndash; 20.00
                        </p>
                    </div>
                </div>

                {/* Bottom - Email */}
                <div className="text-center mt-12 pt-6 border-t border-white/10">
                    <p className="text-white/50 text-sm">
                        bemartofficial@gmail.com
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
