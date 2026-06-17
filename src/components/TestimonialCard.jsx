import { FaStar } from "react-icons/fa";

function TestimonialCard({ testimonial }) {
    return (
        <article className="
                bg-white
                rounded-[8px]
                p-8
                shadow-[0_18px_40px_rgba(11,28,43,0.16)]
                min-h-[220px]
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all
                duration-300
                ">

            <div className="flex gap-5">

                <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-24 h-24 rounded-lg object-cover"
                />

                <div>

                    <h3 className="font-semibold text-xl">
                        {testimonial.name}
                    </h3>

                    <div className="flex text-yellow-400 mt-1">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                    </div>

                    <p className="text-gray-600 text-sm mt-4 leading-relaxed">
                        {testimonial.review}
                    </p>

                </div>

            </div>

        </article>
    );
}

export default TestimonialCard;
