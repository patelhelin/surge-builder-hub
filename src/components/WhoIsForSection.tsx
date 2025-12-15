import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Syringe } from "lucide-react";

const targetAudience = [
  "Students appearing for FMGE December 2025",
  "Aspirants with weak recall looking for structured revision",
  "Students needing exam targeted guidance",
  "Repeaters aiming for a fresh disciplined restart",
  "Anyone who wants a strong final push without content overload",
];

const WhoIsForSection = () => {
  return (
    <section className="bg-background py-12 md:py-[60px] px-5">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-heading-dark text-center mb-10 font-sora"
        >
          Who This Program Is For
        </motion.h2>

        <div className="space-y-4 mb-10">
          {targetAudience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-4 p-5 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-icon-bg flex items-center justify-center flex-shrink-0">
                <Syringe className="w-5 h-5 text-primary-foreground" />
              </div>
              <p className="text-paragraph-mobile md:text-paragraph text-text-dark">
                {item}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button variant="hero" size="lg">
            Apply Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoIsForSection;
