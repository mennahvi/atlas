import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import SearchBox from '../components/SearchBox';
import DiscoverSection from '../components/DiscoverSection';
import FeaturedStays from '../components/FeaturedStays';
import ExperienceSection from '../components/ExperienceSection';
import OffersSection from '../components/OffersSection';

export default function Home() {
    const [currentLang, setCurrentLang] = useState('US');
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { stiffness: 100, damping: 30 });
    const mouseY = useSpring(y, { stiffness: 100, damping: 30 });
    const moveX = useTransform(mouseX, [-0.5, 0.5], ["-5%", "5%"]);
    const moveY = useTransform(mouseY, [-0.5, 0.5], ["-5%", "5%"]);

    function handleMouseMove(e: React.MouseEvent) {
        const { clientX, clientY, currentTarget } = e;
        const { width, height } = currentTarget.getBoundingClientRect();
        x.set((clientX / width) - 0.5);
        y.set((clientY / height) - 0.5);
    }

    return (
        <div>
            <div
                className="relative w-full h-[350px] md:h-[100vh] p-2 md:p-4 overflow-hidden bg-[#0a1c16]"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => { x.set(0); y.set(0); }}
            >
                <div className="absolute inset-0 z-0">
                    <motion.div
                        style={{ backgroundImage: "url('/images/hero-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center", x: moveX, y: moveY }}
                        className="w-full h-full scale-110"
                    >
                        <div className="absolute inset-0 bg-black/30"></div>
                    </motion.div>
                </div>

                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 pt-5">
                    <div className="relative">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                            className="text-[15vw] md:text-[12vw] font-serif font-bold leading-[0.9] tracking-tighter text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
                        >
                            Your next<br />escape
                        </motion.h1>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                            className="absolute inset-0 max-md:-inset-x-[0.08em] max-md:-inset-y-[0.12em] max-md:px-[0.08em] max-md:py-[0.12em] text-[15vw] md:text-[12vw] font-serif font-bold leading-[0.9] tracking-tighter pointer-events-none"
                            style={{ backgroundImage: "url('/images/hero-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", color: "transparent", backgroundAttachment: "fixed" }}
                        >
                            Your next<br />escape
                        </motion.h1>
                    </div>
                </div>
                <SearchBox />
            </div>
            <DiscoverSection />
            <FeaturedStays />
            <ExperienceSection />
            <OffersSection />
        </div>
    );
}