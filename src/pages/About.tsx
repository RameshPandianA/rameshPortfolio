import PillNav from '@/components/PillNav';
import logo from '@/assets/react.svg';
import React, { useState } from "react";


const AboutPage = () => {
    // Mail COntent
        const myEmail = "rameshpandian18.rp@gmail.com";
        const [message, setMessage] = useState("");
        const [subject, setSubject] = useState("");
    
        const handleSendMail = (e: React.FormEvent) => {
            e.preventDefault();
            // Encodes the text to be URL-friendly for the mailto link
            const mailtoLink = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
            window.location.href = mailtoLink;
        };
    return (
    <div className="flex flex-col items-center w-full min-h-screen bg-[#060606] ">
            <div className="relative z-50 w-full flex flex-col items-center">
                <div className="flex justify-center w-full my-8 px-4">
                    <PillNav
                        logo={logo}
                        logoAlt="Company Logo"
                        items={[
                            { label: 'Home', href: '/' },
                            { label: 'About', href: '/about' },
                            { label: 'Services', href: '/services' },
                            { label: 'Contact', href: '/contact' }
                        ]}
                        activeHref="/about"
                        className="custom-nav"
                        ease="power2.easeOut"
                        baseColor="#000000"
                        pillColor="#ffffff"
                        hoveredPillTextColor="#ffffff"
                        pillTextColor="#000000"
                    />
                </div>
                <></>
                
            </div>


            <div className="relative z-10 bg-[#060606] py-24 px-6 border-t border-[#1a1a1a]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                
                {/* Left Side: About Details */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        About <span className="text-gray-500">Me</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        I am a passionate Full Stack Developer specializing in building 
                        high-performance web applications. With expertise in React, Node.js, 
                        and API architectures, I turn complex problems into elegant, 
                        scalable solutions.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#111] rounded-full flex items-center justify-center border border-[#222]">
                                <span className="text-white text-sm">📍</span>
                            </div>
                            <p className="text-white">Tuticorin, Tamil Nadu</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#111] rounded-full flex items-center justify-center border border-[#222]">
                                <span className="text-white text-sm">✉️</span>
                            </div>
                            <p className="text-white">{myEmail}</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Message Box */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-3xl shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
                    <form onSubmit={handleSendMail} className="space-y-4">
                        <div>
                            <label className="block text-gray-500 text-sm mb-2">Subject</label>
                            <input 
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Project Inquiry"
                                className="w-full bg-[#060606] border border-[#222] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-500 text-sm mb-2">Your Message</label>
                            <textarea 
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tell me about your project..."
                                className="w-full bg-[#060606] border border-[#222] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20 transition-all resize-none"
                                required
                            ></textarea>
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Open Mail Client
                        </button>
                    </form>
                </div>

            </div>
        </div>
            
        </div>  
    )
};
export default AboutPage;