import PillNav from '@/components/PillNav';
import SplashCursor from '@/components/SplashCursor';
import CardSwap, { Card } from '@/components/CardSwap'
import logo from '@/assets/react.svg';
import millerImg from '@/assets/miller.jpg';
import APIImg from '@/assets/application-programming-interface.jpeg';
import APIInt from '@/assets/api-integration-cost.jpg';
import IntImg from '@/assets/IntegrationImg.png';
import webDevImg from '@/assets/web-developments.webp';
import UISite from '@/assets/UISite.png';
import DecryptedText from '@/components/DecryptedText';
import LogoLoop from '@/components/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiAngular, 
    SiBootstrap, SiOracle, SiMysql, SiElasticsearch, SiJira, SiHubspot, 
    SiSalesforce, SiClickup, SiTrello } from 'react-icons/si';
import React, { useRef , useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiAngular />, title: "Angular", href: "https://angular.dev/" },
  { node: <SiBootstrap />, title: "Bootstrap", href: "https://getbootstrap.com/" }
];

const apiLogos = [
  { node: <SiOracle />, title: "React", href: "https://react.dev" },
  { node: <SiMysql />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiElasticsearch />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiAngular />, title: "Angular", href: "https://angular.dev/" },
  { node: <SiBootstrap />, title: "Bootstrap", href: "https://getbootstrap.com/" }
];

const apiIntLogos = [
  { node: <SiHubspot />, title: "React", href: "https://react.dev" },
  { node: <SiJira />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiClickup />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTrello />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiSalesforce />, title: "Angular", href: "https://angular.dev/" },
  { node: <SiBootstrap />, title: "Bootstrap", href: "https://getbootstrap.com/" }
];

// Register ScrollTrigger to avoid tree-shaking issues
gsap.registerPlugin(ScrollTrigger, useGSAP);

const Home = () => {
    const container = useRef<HTMLDivElement>(null);
    useGSAP(() => {
        // Select all elements with the specific class
        const cards = gsap.utils.toArray<HTMLElement>(".scroll-stack-item");
        const totalScroll = cards.length * window.innerHeight;
        
        cards.forEach((card, index) => {
            ScrollTrigger.create({
                trigger: card,
                start: "top top",
                pin: true,           // Keeps the card fixed
                pinSpacing: false,   // Allows subsequent cards to overlap
                // Use a marker to define where the pinning ends (optional)
                end: () => `+=${totalScroll - (index * window.innerHeight)}`, 
                invalidateOnRefresh: true,
            });
        });
    }, { scope: container });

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
            <div className="relative w-full flex flex-col items-center overflow-hidden">
                <SplashCursor />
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
                        activeHref="/"
                        className="custom-nav"
                        ease="power2.easeOut"
                        baseColor="#000000"
                        pillColor="#ffffff"
                        hoveredPillTextColor="#ffffff"
                        pillTextColor="#000000"
                    />
                </div>
                <></>
                <div className="flex justify-center w-full my-8">
                    <img src={millerImg} alt="Description" className="w-32 h-auto rounded-full" />
                </div>
                {/* Example 3: Animate on view (runs once) */}
                <div className="flex flex-col items-center text-center w-full px-4" style={{ marginTop: '4rem' }}>
                    <DecryptedText
                        text="RAMESH PANDIAN A"
                        animateOn="view"
                        revealDirection="center"
                        speed={400}
                        className="text-3xl md:text-4xl font-bold text-white"
                        encryptedClassName="text-3xl md:text-4xl font-bold text-white"
                    />
                </div>
                    <h2 className="text-xl md:text-2xl font-bold mt-4 text-white">Full Stack Developer</h2>
                    <p className="text-gray-400 mt-2">Innovative and performance-driven Software Developer with 3+
                         years of experience in full-stack development, API integrations, and scalable web application 
                         design. Proficient in Java, Spring Boot, Angular, MySQL, and RESTful APIs, with a proven record 
                         of building secure and efficient systems. Adept at debugging, collaborating in agile teams, and 
                         continuously learning new technologies to enhance product performance and user experience.</p>
            </div>


            <div className="max-w-7xl mx-auto px-4 mt-8 mb-20">
    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        
        {/* Left Side: Text Content */}
        <div className="flex flex-col justify-center text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Why Build Your <br /> 
                <span className="text-gray-500">App With Me?</span>
            </h2>
            <p className="mt-6 text-gray-400 text-lg max-w-md mx-auto md:mx-0">
                I combine modern design with high-performance backend logic to create 
                seamless digital experiences.
            </p>
        </div>

        {/* Right Side: CardSwap */}
        <div className="relative h-[400px] md:h-[600px] flex justify-center items-center">
            <CardSwap
                cardDistance={window.innerWidth < 768 ? 30 : 60}
                verticalDistance={70}
                delay={5000}
                pauseOnHover={false}
            >
                <Card>
                    <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-2xl h-full flex flex-col items-center justify-center text-center">
                        <h2 className="text-white text-xl font-bold mb-4">Web Development</h2>
                        <p className="text-gray-400 text-sm">Modern, fast, and responsive websites built with the latest technologies.</p>
                        <img src={webDevImg} alt="Web Development Image"/>
                    </div>
                </Card>
                <Card>
                    <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-2xl h-full flex flex-col items-center justify-center text-center">
                        <h2 className="text-white text-xl font-bold mb-4">API Development</h2>
                        <p className="text-gray-400 text-sm">Designing robust and scalable RESTful APIs with Node.js and Express to power your applications.</p>
                        <img src={APIImg} alt="API Development Image"/>
                    </div>
                </Card>
                <Card>
                    <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-2xl h-full flex flex-col items-center justify-center text-center">
                        <h2 className="text-white text-xl font-bold mb-4">API Integration</h2>
                        <p className="text-gray-400 text-sm">Seamlessly connecting third-party services and payment gateways to enhance app functionality.</p>
                        <img src={APIInt} alt="API Integration Image"/>
                    </div>
                </Card>
            </CardSwap>
        </div>

    </div>
</div>
            <div ref={container} className="bg-[#060606] min-h-screen">
            {/* The wrapper section for the stack */}
            <div className="py-20 flex flex-col items-center gap-0">
                
                {/* --- CARD 1: Web Development --- */}
                <div className="scroll-stack-item w-full max-w-7xl px-4 h-screen flex items-center justify-center">
                    {/* Removed grid-cols-2 for mobile compatibility */}
                    <div className="bg-[#111] border border-[#222] p-4 md:p-6 rounded-3xl w-full h-full shadow-2xl overflow-hidden flex flex-col">
                        
                        {/* Image & Text Section (Top half on mobile) */}
                        <div className="flex flex-col h-1/2">
                            <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">Web Development</h2>
                            <div className="relative flex-grow overflow-hidden rounded-xl mb-4">
                                <img src={UISite} alt="Web Dev" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-gray-400 text-sm md:text-base">Building performant React applications with modern UI.</p>
                        </div>
                        
                        {/* Tools Loop Section (Bottom half on mobile) */}
                        <div className="flex flex-col justify-end mt-4 md:mt-0 h-1/2">
                            <h3 className="text-white font-semibold mb-2">UI Application:</h3>
                            <p className="text-gray-400 text-xs md:text-sm mb-4">Developed a React Vite Application to collection Sampling from Customers for Kingsley Stickers and Plastics, also having a product development experience using Angular.</p>
                            <h3 className="text-white font-semibold mb-2">My Toolkit:</h3>
                            <div className="w-full relative overflow-hidden h-24"> {/* Fixed height for loop */}
                                <LogoLoop 
                                  logos={techLogos} speed={80} direction="left" 
                                  logoHeight={32} gap={20} fadeOut fadeOutColor="#111" 
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- CARD 2: API Development --- */}
                {/* Apply similar responsive classes to all other cards */}
                <div className="scroll-stack-item w-full max-w-7xl px-4 h-screen flex items-center justify-center">
                    <div className="bg-[#111] border border-[#222] p-4 md:p-6 rounded-3xl w-full h-full shadow-2xl overflow-hidden flex flex-col">
                         <div className="flex flex-col h-1/2">
                            <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">API Development</h2>
                            <div className="relative flex-grow overflow-hidden rounded-xl mb-4">
                                <img src={APIImg} alt="API Dev" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-gray-400 text-sm md:text-base">Scalable Node.js architectures.</p>
                        </div>
                        
                        <div className="flex flex-col justify-end mt-4 md:mt-0 h-1/2">
                            <h3 className="text-white font-semibold mb-2">API Experience:</h3>
                            <p className="text-gray-400 text-xs md:text-sm mb-4">Having a hand on experience is handling API issues and new API developments in Profit APPs</p>
                            <h3 className="text-white font-semibold mb-2">My Toolkit:</h3>
                            <div className="w-full relative overflow-hidden h-24">
                                <LogoLoop logos={apiLogos} speed={80} direction="right" logoHeight={32} gap={20} fadeOut fadeOutColor="#111" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- CARD 3: Cloud Integration --- */}
                 <div className="scroll-stack-item w-full max-w-7xl px-4 h-screen flex items-center justify-center">
                    <div className="bg-[#111] border border-[#222] p-4 md:p-6 rounded-3xl w-full h-full shadow-2xl overflow-hidden flex flex-col">
                         <div className="flex flex-col h-1/2">
                            <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">API Integration</h2>
                            <div className="relative flex-grow overflow-hidden rounded-xl mb-4">
                                <img src={IntImg} alt="Cloud" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-gray-400 text-sm md:text-base">AWS and Azure deployment strategies.</p>
                        </div>
                        
                        <div className="flex flex-col justify-end mt-4 md:mt-0 h-1/2">
                            <h3 className="text-white font-semibold mb-2">Integration Experience:</h3>
                            <p className="text-gray-400 text-xs md:text-sm mb-4">Developed a React Vite Application to collection Sampling from Customers for Kingsley Stickers and Plastics</p>
                            <h3 className="text-white font-semibold mb-2">My Integrations:</h3>
                            <div className="w-full relative overflow-hidden h-24">
                                <LogoLoop logos={apiIntLogos} speed={80} direction="left" logoHeight={32} gap={20} fadeOut fadeOutColor="#111" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Content below the stack to verify scrolling works */}
            <div className="h-screen bg-[#060606] flex items-center justify-center">
                <h3 className="text-white text-2xl">End of Work Experience !!!</h3>
            </div>
        </div>


            <div className="relative z-30 bg-[#060606] py-24 px-6 border-t border-[#1a1a1a]">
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

    );
};

export default Home;