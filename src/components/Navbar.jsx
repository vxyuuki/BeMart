import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const navLinks = [
    { label: "Beranda", href: "#home" },
    { label: "Produk", href: "#products" },
    { label: "Testimoni", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Artikel", href: "/artikel" },
];

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 100);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    const handleNav = (href) => {
        // Hash links should go to "/" first, then scroll to the anchor
        if (href.startsWith("#")) {
            const anchor = href;
            if (location.pathname !== "/") {
                navigate("/", { replace: false });
                // give router time to render "/" before scrolling
                setTimeout(() => {
                    const el = document.querySelector(anchor);
                    el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 50);
            } else {
                const el = document.querySelector(anchor);
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            return;
        }

        // Route link
        navigate(href);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-[#1f547a] shadow-lg opacity-100 translate-y-0"
                    : "bg-transparent opacity-0 -translate-y-full pointer-events-none"
            }`}
        >
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 sm:px-8 py-4">
                {/* Logo */}
                <a
                    href="#home"
                    className="flex flex-col leading-none"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNav("#home");
                        closeMenu();
                    }}
                >
                    <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[5px] text-white">
                        BEMART
                    </span>
                    <span className="text-[9px] sm:text-[10px] tracking-[2px] text-white/60 uppercase">
                        Seragam Sekolah Lengkap
                    </span>
                </a>

                {/* Desktop nav links */}
                <div className="hidden lg:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => {
                                e.preventDefault();
                                handleNav(link.href);
                            }}
                            className="text-white/80 hover:text-white font-medium text-sm tracking-wide transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center gap-4">
                    <a
                        href="https://wa.me/6282185765"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-[#20bd5a] hover:-translate-y-0.5 transition-all shadow-md"
                    >
                        <FaWhatsapp />
                        Hubungi Kami
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                    className="lg:hidden text-white text-3xl hover:text-white/70 transition"
                >
                    {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
                </button>
            </nav>

            {/* Mobile dropdown menu */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${
                    menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                }`}
            >
                <div className="bg-[#1a4a6e] px-6 py-4 flex flex-col gap-3 border-t border-white/10">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => {
                                e.preventDefault();
                                handleNav(link.href);
                                closeMenu();
                            }}
                            className="text-white/80 hover:text-white font-medium py-2 border-b border-white/5 transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="https://wa.me/6282185765"
                        target="_blank"
                        rel="noreferrer"
                        onClick={closeMenu}
                        className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-md font-semibold text-sm mt-2 hover:bg-[#20bd5a] transition-all"
                    >
                        <FaWhatsapp />
                        Hubungi Kami
                    </a>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
