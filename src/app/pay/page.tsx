"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";

const paymentOptions = [
    {
        title: "Consultation Call",
        price: "$100",
        description: "1 Hour strategy session to discuss your project.",
        stripeUrl: "https://buy.stripe.com/test_1", // Replace with real link
        features: ["Zoom Call", "Project Analysis", "Q&A Session"]
    },
    {
        title: "Project Deposit",
        price: "$500",
        description: "Initial deposit to secure your slot for development.",
        stripeUrl: "https://buy.stripe.com/test_2", // Replace with real link
        features: ["Secure Booking", "Project Kickoff", "Contract Signing"]
    },
    {
        title: "Custom Payment",
        price: "Variable",
        description: "Pay a custom invoice amount.",
        stripeUrl: "https://stripe.com/", // Replace with generic link
        features: ["Invoice Reference", "Secure Payment", "Receipt"]
    }
];

export default function Payment() {
    return (
        <div className="flex flex-col gap-20 pb-20 px-6 md:px-12 max-w-7xl mx-auto pt-10">

            <section className="text-center max-w-2xl mx-auto">
                <h4 className="text-[#00FE8C] uppercase tracking-wider font-semibold mb-4">Secure Payments</h4>
                <h1 className="text-5xl md:text-7xl font-bold mb-6">Make a Payment</h1>
                <p className="text-gray-400 text-lg">
                    Securely pay for services, deposits, or invoices via Stripe.
                </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {paymentOptions.map((option, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[#1A1A1A] p-8 rounded-2xl border border-white/5 hover:border-[#00FE8C] transition-colors group flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
                            <div className="text-4xl font-bold text-[#00FE8C] mb-4">{option.price}</div>
                            <p className="text-gray-400 mb-8">{option.description}</p>

                            <ul className="flex flex-col gap-3 mb-8">
                                {option.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                                        <svg className="w-5 h-5 text-[#00FE8C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <a href={option.stripeUrl} target="_blank" rel="noopener noreferrer" className="block">
                            <Button className="w-full justify-center text-center">Pay Now</Button>
                        </a>
                    </motion.div>
                ))}
            </div>

            <div className="text-center text-gray-500 text-sm mt-10">
                Payments are processed securely by Stripe. We do not store your card details.
            </div>

        </div>
    );
}
