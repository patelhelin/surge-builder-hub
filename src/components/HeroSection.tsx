import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="gradient-blue py-12 md:py-[60px] px-5">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Pre-headline Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block bg-[#1b33b4] px-6 py-3 rounded-[50px] mb-6"
        >
          <span className="text-[4vw] md:text-[20px] text-white font-semibold font-sora leading-none">
            DOPAMINE FMGE SURGE 2025
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-hero-title-mobile md:text-hero-title text-white mb-4 font-sora font-bold"
        >
          🔥A Structured High Impact Five Day{" "}
          <span className="text-heading-dark">FMGE Revision</span> Initiative
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-paragraph-mobile md:text-paragraph text-white/90 font-normal mb-8 max-w-2xl"
        >
          The Final Push Between You and FMGE Success
        </motion.p>

        {/* Video Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-full max-w-3xl aspect-video bg-dark-section rounded-xl mb-8 flex items-center justify-center overflow-hidden shadow-2xl"
        >
          <div className="text-white text-center p-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-lg font-medium">Course Introduction Video</p>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Button variant="heroLight" size="lg">
            Apply Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
