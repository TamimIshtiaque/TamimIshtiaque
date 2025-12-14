"use client";

import { motion } from "framer-motion";

const projects = [
    { title: "E-Commerce Platform", category: "Web Design", image: "https://placehold.co/800x600/111/FFF?text=E-Commerce" },
    { title: "Finance Dashboard", category: "Product Design", image: "https://placehold.co/800x600/222/FFF?text=Finance" },
    { title: "Travel App", category: "Mobile App", image: "https://placehold.co/800x600/333/FFF?text=Travel+App" },
    { title: "Agency Portfolio", category: "Development", image: "https://placehold.co/800x600/444/FFF?text=Portfolio" },
    { title: "SaaS Landing Page", category: "Web Design", image: "https://placehold.co/800x600/555/FFF?text=SaaS" },
    { title: "Medical App", category: "UX Research", image: "https://placehold.co/800x600/666/FFF?text=Medical" },
];

export default function Work() {
    return (
        <div className="flex flex-col gap-12 pb-20 px-6 md:px-12 max-w-7xl mx-auto pt-10">

            <section className="flex flex-col md:flex-row justify-between items-end mb-8">
                <div>
                    <h4 className="text-[#00FE8C] uppercase tracking-wider font-semibold mb-2">My Portfolio</h4>
                    <h1 className="text-5xl md:text-7xl font-bold">Selected Works</h1>
                </div>
                <p className="text-gray-400 max-w-md text-right hidden md:block">
                    A collection of my recent projects, showcasing my expertise in design and development.
                </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`group cursor-pointer ${i % 2 !== 0 ? 'md:mt-20' : ''}`}
                    >
                        <div className="overflow-hidden rounded-xl mb-6 relative aspect-[4/3]">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />

                            {/* Floating Badge */}
                            <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-[-10px] group-hover:translate-y-0 duration-300">
                                <span className="text-[#00FE8C] text-xs font-bold uppercase">View Case Study</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center border-b border-white/10 pb-4 group-hover:border-[#00FE8C] transition-colors">
                            <h3 className="text-2xl font-bold text-white group-hover:text-[#00FE8C] transition-colors">{project.title}</h3>
                            <span className="text-gray-500 text-sm font-mono">{project.category}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

        </div>
    );
}
