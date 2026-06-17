import { FaWhatsapp } from "react-icons/fa";

function ProductCard({ product }) {
    const message = encodeURIComponent(
        `Halo BeMart, saya ingin minta penawaran untuk ${product.name} (${product.status}).`
    );

    return (
        <article className="group bg-white rounded-lg p-5 h-[340px] shadow-[0_14px_36px_rgba(16,31,45,0.12)] border border-black/5 flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="overflow-hidden rounded-md">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-contain group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            <div className="mt-5 flex flex-1 flex-col">
                <h3 className="font-semibold leading-snug min-h-12">
                    {product.name}
                </h3>

                <div className="flex justify-end items-center mt-auto pt-4">
                    <a
                        href={`https://wa.me/6282185765?text=${message}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Minta penawaran ${product.name} via WhatsApp`}
                        className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300 shadow-md"
                    >
                        <FaWhatsapp />
                    </a>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
