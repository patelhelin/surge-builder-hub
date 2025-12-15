import { motion } from "framer-motion";
import { Award } from "lucide-react";

const ToppersSection = () => {
  return (
    <section className="bg-background py-12 md:py-[60px] px-5">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-heading-dark mb-10 font-sora"
        >
          Meet the FMGE achievers who trusted Surge
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-4 gap-6"
        >
          {[1, 2, 3, 4].map((_, index) => (
            <div
              key={index}
              className="bg-muted rounded-2xl p-6 flex flex-col items-center hover:shadow-lg transition-shadow"
            >
              <div className="w-20 h-20 rounded-full bg-icon-bg flex items-center justify-center mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-[18px] font-semibold text-heading-dark mb-1">FMGE Achiever</h3>
              <p className="text-text-dark/70 text-[14px]">Success Story</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ToppersSection;
