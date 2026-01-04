import PillNav from '@/components/PillNav';
import CardSwap, { Card } from '@/components/CardSwap'
import logo from '@/assets/react.svg';
import APIImg from '@/assets/application-programming-interface.jpeg';
import APIInt from '@/assets/api-integration-cost.jpg';
import webDevImg from '@/assets/web-developments.webp';

const Services = () => {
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
                        activeHref="/services"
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
            
        </div> 
    )
}

export default Services;