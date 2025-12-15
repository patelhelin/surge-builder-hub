import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisonData = [
  { feature: "Five day full syllabus revision", surge: true, other: false },
  { feature: "Test and Discussion style", surge: true, other: "Not consistent" },
  { feature: "Nineteen subject integration", surge: true, other: "Rare" },
  { feature: "Recent trend analysis", surge: true, other: "Limited" },
  { feature: "Volatile topic mapping", surge: true, other: false },
  { feature: "Fully exam focused", surge: true, other: "Not guaranteed" },
  { feature: "Recordings till exam", surge: true, other: "Mostly restricted" },
  { feature: "Mentorship by experts", surge: true, other: false },
];

const ComparisonSection = () => {
  return (
    <section className="bg-dark-section py-12 md:py-[60px] px-5">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-white text-center mb-10 font-sora"
        >
          Why Choose FMGE Surge?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-x-auto"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/30">
                <th className="py-4 px-4 text-white font-semibold text-[16px] md:text-[18px]">
                  Feature
                </th>
                <th className="py-4 px-4 text-center text-primary font-semibold text-[16px] md:text-[18px]">
                  FMGE Surge
                </th>
                <th className="py-4 px-4 text-center text-white/60 font-semibold text-[16px] md:text-[18px]">
                  Self Study / Random Coaching
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="border-b border-primary/10 hover:bg-primary/5 transition-colors"
                >
                  <td className="py-4 px-4 text-white/90 text-[14px] md:text-[16px]">
                    {row.feature}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                        <Check className="w-5 h-5 text-green-400" />
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {row.other === false ? (
                      <div className="flex justify-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                          <X className="w-5 h-5 text-red-400" />
                        </div>
                      </div>
                    ) : (
                      <span className="text-white/60 text-[14px] md:text-[16px]">
                        {row.other} ❌
                      </span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;
