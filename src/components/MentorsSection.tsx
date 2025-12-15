import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const MentorsSection = () => {
  return (
    <section className="bg-dark-section py-12 md:py-[60px] px-5">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-white mb-10 font-sora"
        >
          Learn from mentors who have guided thousands to FMGE success
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[1, 2, 3].map((_, index) => (
            <div
              key={index}
              className="bg-dark-section/60 border border-primary/20 rounded-2xl p-6 flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full bg-icon-bg flex items-center justify-center mb-4">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-[20px] font-semibold text-white mb-2">Expert Mentor</h3>
              <p className="text-white/70 text-[16px]">Dopamine Academic Team</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MentorsSection;
