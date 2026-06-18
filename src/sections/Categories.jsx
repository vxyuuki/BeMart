import { motion } from "framer-motion";
import { FaFemale, FaMale, FaGem, FaGraduationCap, FaBook, FaBookOpen, FaCampground } from "react-icons/fa";

const categoryTiles = [
    {
        title: "SERAGAM PUTRI",
        subtitle: "Rok, kemeja, dasi, dan atribut harian",
        icon: FaFemale,
        bgText: "PUTRI",
        image: "/images/categories/formal_girl.png",
        className: "lg:row-span-1",
    },
    {
        title: "SERAGAM PUTRA",
        subtitle: "Kemeja, celana, topi, dan perlengkapan sekolah",
        icon: FaMale,
        bgText: "PUTRA",
        image: "/images/categories/formal_boy.png",
        className: "lg:row-span-1",
    },
    {
        title: "AKSESORIS",
        subtitle: "Badge, hasduk, sabuk, kaus kaki, dan topi",
        icon: FaGem,
        bgText: "ACC",
        image: "/images/categories/accessories.png",
        className: "lg:row-span-2",
    },
];

const extraCategories = [
    { title: "SERAGAM SD", icon: FaGraduationCap },
    { title: "SERAGAM SMP", icon: FaBook },
    { title: "SERAGAM SMA", icon: FaBookOpen },
    { title: "PRAMUKA", icon: FaCampground },
];

function CategoryTile({ tile, large = false }) {
    const Icon = tile.icon;
    return (
        <motion.a
            href="#products"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className={`
                group relative overflow-hidden rounded-md bg-[#1f547a]
                shadow-[0_16px_38px_rgba(22,45,62,0.12)]
                hover:shadow-[0_24px_58px_rgba(22,45,62,0.25)] hover:-translate-y-1
                transition-all duration-500
                ${large ? "min-h-[440px] lg:min-h-[560px]" : "min-h-[240px] lg:min-h-[270px]"}
                ${tile.className ?? ""}
            `}
        >
            {/* Background Image */}
            {tile.image && (
                <img 
                    src={tile.image} 
                    alt={tile.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-70 transition-all duration-1000 ease-out z-0" 
                />
            )}

            {/* Gradient Overlay for Text Readability */}
            <div className={`absolute inset-0 bg-gradient-to-t from-[#123652] via-[#1f547a]/70 to-transparent z-10 transition-opacity duration-500 ${tile.image ? 'opacity-95 group-hover:opacity-85' : 'opacity-100'}`} />

            {/* Decorative background shapes */}
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-700 z-10 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-48 h-48 bg-black/20 rounded-full blur-[50px] z-10 pointer-events-none"></div>
            
            {/* Watermark Typography */}
            <div className="absolute -bottom-4 right-0 lg:-bottom-8 lg:right-[-20px] text-white/[0.08] font-serif font-black text-[120px] lg:text-[180px] leading-none select-none pointer-events-none group-hover:scale-110 group-hover:-translate-x-4 transition-transform duration-700 z-10">
                {tile.bgText}
            </div>

            <div className="absolute inset-0 border border-white/20 rounded-md z-20 pointer-events-none" />
            
            <div className="relative h-full flex flex-col justify-end p-8 lg:p-12 z-30">
                <div className="w-14 h-14 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 group-hover:bg-white/25 transition-colors duration-300">
                    <Icon className="text-white text-2xl" />
                </div>
                <h3 className="font-serif text-white text-3xl lg:text-4xl font-semibold mb-2 group-hover:text-amber-200 transition-colors duration-300">
                    {tile.title}
                </h3>
                <p className="max-w-xs text-white/80 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                    {tile.subtitle}
                </p>
                
                {/* Arrow indicator */}
                <div className="absolute right-8 bottom-8 lg:right-12 lg:bottom-12 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    <svg className="w-6 h-6 text-amber-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
            </div>
        </motion.a>
    );
}

function Categories() {
    return (
        <section id="categories" className="bg-[#eef3f4] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="grid grid-rows-2 gap-5">
                        <CategoryTile tile={categoryTiles[0]} />
                        <CategoryTile tile={categoryTiles[1]} />
                    </div>

                    <CategoryTile tile={categoryTiles[2]} large />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
                    {extraCategories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <a
                                key={cat.title}
                                href="#products"
                                className="relative overflow-hidden min-h-[170px] rounded-md bg-white border border-[#dfe7eb] flex flex-col items-center justify-center gap-4 text-[#1f547a] font-serif text-2xl font-semibold group shadow-sm hover:shadow-xl hover:border-[#1f547a] transition-all duration-500"
                            >
                                <Icon className="text-4xl text-[#6f8ca3] group-hover:text-white group-hover:-translate-y-1 transition-all duration-500 z-10" />
                                <span className="z-10 group-hover:text-white transition-colors duration-500">{cat.title}</span>
                                <div className="absolute inset-0 bg-[#1f547a] transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 z-0"></div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Categories;
