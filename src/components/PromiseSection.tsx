import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle2 } from "lucide-react";

const promises = [
  "Guide you through each day with a clear structured plan",
  "Strengthen weak areas and build reliable recall",
  "Ensure you never feel lost with continuous mentorship and clarity",
  "Push you to perform at your true potential and walk into the exam hall ready and confident",
];

const PromiseSection = () => {
  return (
    <section className="bg-background py-12 md:py-[60px] px-5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-icon-bg flex items-center justify-center">
            <Shield className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="text-headline-mobile md:text-headline text-heading-dark font-sora">
            The Dopamine Promise
          </h2>
          <p className="text-paragraph-mobile md:text-paragraph text-text-dark mt-4">
            When you join FMGE Surge we will
          </p>
        </motion.div>

        <div className="space-y-4 mb-8">
          {promises.map((promise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-4 p-5 bg-muted rounded-xl"
            >
              <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-paragraph-mobile md:text-paragraph text-text-dark">
                {promise}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-paragraph-mobile md:text-paragraph text-text-dark text-center mb-10 italic"
        >
          This is shaped not as a course but as a final performance system designed to elevate your exam day output.
        </motion.p>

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

export default PromiseSection;
