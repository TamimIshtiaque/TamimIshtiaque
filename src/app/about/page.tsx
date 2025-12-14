"use client";

import { motion } from "framer-motion";

export default function About() {
    const experiences = [
        { year: "2023 - Present", role: "Senior UX Designer", company: "Tech Solutions", description: "Leading the design team to create user-centric digital products." },
        { year: "2021 - 2023", role: "Product Designer", company: "Creative Agency", description: "Designed web and mobile interfaces for various international clients." },
        { year: "2019 - 2021", role: "Frontend Developer", company: "WebCorp", description: "Translated design mockups into responsive and interactive websites." },
    ];

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">

            {/* HERO / BIO */}
            <section className="flex flex-col md:flex-row gap-12 items-center mt-12">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2"
                >
                    <img src="https://placehold.co/600x800/222/FFF?text=My+Photo" alt="About Me" className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-500" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full md:w-1/2 flex flex-col gap-6"
                >
                    <h4 className="text-[#00FE8C] uppercase tracking-wider font-semibold">About Me</h4>
                    <h1 className="text-4xl md:text-6xl font-bold">I design digital <br /> experiences.</h1>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        I am a multidisciplinary designer and developer with a passion for creating uniform, meaningful, and functional digital products. I believe design is not just about how things look, but how they work.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        With a background in both design and coding, I bridge the gap between aesthetics and engineering, ensuring that every pixel serves a purpose.
                    </p>
                </motion.div>
            </section>

            {/* TIMELINE */}
            <section>
                <div className="mb-12">
                    <h4 className="text-[#00FE8C] uppercase tracking-wider font-semibold mb-2">My Journey</h4>
                    <h2 className="text-4xl font-bold">Experience & Education</h2>
                </div>

                <div className="grid grid-cols-1 gap-8 relative border-l border-white/10 ml-4 md:ml-0 md:pl-8">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] md:left-[-37px] top-2 w-3 h-3 bg-[#00FE8C] rounded-full"></div>

                            <div className="bg-[#1A1A1A] p-8 rounded-lg hover:border-l-4 hover:border-[#00FE8C] transition-all group">
                                <span className="text-[#00FE8C] font-mono text-sm mb-2 block">{exp.year}</span>
                                <h3 className="text-2xl font-bold text-white group-hover:text-[#00FE8C] transition-colors">{exp.role}</h3>
                                <h4 className="text-xl text-gray-300 mb-4">{exp.company}</h4>
                                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

        </div>
    );
}
