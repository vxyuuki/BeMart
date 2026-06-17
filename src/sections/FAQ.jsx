import { motion } from "framer-motion";
import FAQItem from "../components/FAQItem";
import { faqs } from "../data/faqs";

function FAQ() {
    return (
        <section id="faq" className="bg-[#ECECEC] py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14"
                >
                    <p className="text-[#1f547a] uppercase tracking-[4px] text-sm font-medium">
                        FAQ
                    </p>

                    <h2 className="text-4xl sm:text-5xl font-semibold mt-3">
                        Pertanyaan Yang Sering Diajukan
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                >
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default FAQ;
