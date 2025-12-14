"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";

const services = [
    {
        title: "UI/UX Design",
        description: "I design intuitive and aesthetically pleasing interfaces for web and mobile applications. My process involves user research, wireframing, prototyping, and high-fidelity design.",
        features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
    },
    {
        title: "Web Development",
        description: "I build responsive, high-performance websites using modern technologies. I focus on writing clean, maintainable code and ensuring accessibility.",
        features: ["React / Next.js", "Tailwind CSS", "Animation", "SEO Optimization"]
    },
    {
        title: "Motion Graphics",
        description: "I add life to digital products with smooth animations and micro-interactions. Motion guides the user's attention and enhances the overall experience.",
        features: ["Lottie", "Framer Motion", "3D Elements", "Interaction Design"]
    },
    {
        title: "Branding",
        description: "I help businesses define their visual identity. From logos to comprehensive brand guidelines, I ensure your brand stands out.",
        features: ["Logo Design", "Visual Identity", "Brand Guidelines", "Marketing Assets"]
    }
];

export default function Services() {
    return (
        <div className="flex flex-col gap-20 pb-20 px-6 md:px-12 max-w-7xl mx-auto pt-10">

            {/* HEADER */}
            <section className="text-center max-w-2xl mx-auto">
                <h4 className="text-[#00FE8C] uppercase tracking-wider font-semibold mb-4">What I Do</h4>
                <h1 className="text-5xl md:text-7xl font-bold mb-6">My Services</h1>
                <p className="text-gray-400 text-lg">
                    I offer a comprehensive range of design and development services to help you bring your ideas to life.
                </p>
            </section>

            {/* SERVICES GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[#1A1A1A] p-10 rounded-xl hover:bg-[#222] transition-colors group relative overflow-hidden"
                    >
                        {/* Decorative Gradient Blob */}
                        <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-[#00FE8C]/5 rounded-full blur-3xl group-hover:bg-[#00FE8C]/10 transition-colors pointer-events-none"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-4 group-hover:text-[#00FE8C] transition-colors">{service.title}</h2>
                            <p className="text-gray-400 mb-8 leading-relaxed h-24">{service.description}</p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {service.features.map((feature, f) => (
                                    <span key={f} className="text-xs font-mono border border-white/10 px-3 py-1 rounded-full text-gray-400">
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <Button href="/contact" variant="secondary" className="w-full text-center">Get a Quote</Button>
                        </div>
                    </motion.div>
                ))}
            </div>

        </div>
    );
}
