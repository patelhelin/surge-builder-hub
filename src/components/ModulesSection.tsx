import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const blueprintItems = [
  "Complete 19 subject revision",
  "Integrated conceptual discussions",
  "Long stem clinical MCQs",
  "High frequency volatile topics",
  "Recent trend mapping",
];

const analysisItems = [
  "Image based question analysis",
  "Error reduction training",
  "Fast recall drills",
  "Daily performance review",
];

const ModulesSection = () => {
  return (
    <section className="gradient-dark py-12 md:py-[60px] px-5">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-white text-center mb-12 font-sora"
        >
          Modules You Will Complete
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* High Yield Blueprint */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-dark-section/50 backdrop-blur-sm rounded-2xl p-8 border border-primary/20"
          >
            <h3 className="text-[24px] md:text-[28px] font-bold text-white mb-6 font-sora">
              High Yield 5 Day Blueprint
            </h3>
            <ul className="space-y-4">
              {blueprintItems.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-paragraph-mobile md:text-paragraph text-white/90">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Analysis Module */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-dark-section/50 backdrop-blur-sm rounded-2xl p-8 border border-secondary/20"
          >
            <h3 className="text-[24px] md:text-[28px] font-bold text-white mb-6 font-sora">
              Image Based Question Analysis
            </h3>
            <ul className="space-y-4">
              {analysisItems.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0" />
                  <span className="text-paragraph-mobile md:text-paragraph text-white/90">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button variant="heroLight" size="lg">
            Apply Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ModulesSection;
