"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";

export default function Contact() {
    return (
        <div className="flex flex-col gap-20 pb-20 px-6 md:px-12 max-w-7xl mx-auto pt-10">

            <section className="text-center max-w-2xl mx-auto">
                <h4 className="text-[#00FE8C] uppercase tracking-wider font-semibold mb-4">Get In Touch</h4>
                <h1 className="text-5xl md:text-7xl font-bold mb-6">Let&apos;s Talk</h1>
                <p className="text-gray-400 text-lg">
                    Have a project in mind or just want to say hi? I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </p>
            </section>

            <div className="flex flex-col md:flex-row gap-16 items-start">

                {/* CONTACT INFO */}
                <div className="w-full md:w-1/3 flex flex-col gap-10">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Email Me</h3>
                        <a href="mailto:hello@kazitamim.com" className="text-gray-400 hover:text-[#00FE8C] transition-colors text-lg">hello@kazitamim.com</a>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">Call Me</h3>
                        <a href="tel:+880123456789" className="text-gray-400 hover:text-[#00FE8C] transition-colors text-lg">+880 1234 567 89</a>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">Address</h3>
                        <p className="text-gray-400 text-lg">Dhaka, Bangladesh</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">Socials</h3>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-[#00FE8C]">LinkedIn</a>
                            <a href="#" className="text-gray-400 hover:text-[#00FE8C]">Behance</a>
                            <a href="#" className="text-gray-400 hover:text-[#00FE8C]">Instagram</a>
                        </div>
                    </div>
                </div>

                {/* FORM */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-2/3 bg-[#1A1A1A] p-10 rounded-2xl"
                >
                    <form className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm text-gray-400">Name</label>
                                <input type="text" placeholder="John Doe" className="bg-black/30 border border-white/10 rounded-lg p-4 text-white focus:border-[#00FE8C] focus:outline-none transition-colors" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm text-gray-400">Email</label>
                                <input type="email" placeholder="john@example.com" className="bg-black/30 border border-white/10 rounded-lg p-4 text-white focus:border-[#00FE8C] focus:outline-none transition-colors" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-gray-400">Subject</label>
                            <input type="text" placeholder="Project Inquiry" className="bg-black/30 border border-white/10 rounded-lg p-4 text-white focus:border-[#00FE8C] focus:outline-none transition-colors" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-gray-400">Message</label>
                            <textarea rows={6} placeholder="Tell me about your project..." className="bg-black/30 border border-white/10 rounded-lg p-4 text-white focus:border-[#00FE8C] focus:outline-none transition-colors resize-none"></textarea>
                        </div>

                        <Button className="w-full justify-center text-center mt-4">Send Message</Button>
                    </form>
                </motion.div>

            </div>

        </div>
    );
}
