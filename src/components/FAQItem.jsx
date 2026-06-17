import { useState } from "react";

function FAQItem({ faq }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 py-5 last:border-b-0">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center gap-6 text-left"
                aria-expanded={open}
            >
                <h3 className="font-medium text-lg leading-snug">
                    {faq.question}
                </h3>

                <span className="text-2xl leading-none shrink-0">
                    {open ? "-" : "+"}
                </span>
            </button>

            {open && (
                <p className="mt-4 text-gray-600 leading-relaxed">
                    {faq.answer}
                </p>
            )}
        </div>
    );
}

export default FAQItem;
