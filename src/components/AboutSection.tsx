import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, Target, Brain, Clock, Zap } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    text: "Covers all 19 subjects in a crisp and structured way for faster retention",
  },
  {
    icon: Target,
    text: "Test and Discussion format that mirrors the real FMGE pattern",
  },
  {
    icon: Brain,
    text: "Eliminates confusion and guesswork with complete exam oriented curation",
  },
  {
    icon: Zap,
    text: "Builds instant recall for tricky topics",
  },
  {
    icon: Clock,
    text: "Strengthens confidence with real time reasoning and elimination practice",
  },
];

const AboutSection = () => {
  return (
    <section className="bg-background py-12 md:py-[60px] px-5">
      <div className="max-w-5xl mx-auto">
        {/* About the Course */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-headline-mobile md:text-headline text-heading-dark mb-6 font-sora">
            About the Course
          </h2>
          <p className="text-paragraph-mobile md:text-paragraph text-text-dark max-w-3xl mx-auto leading-relaxed">
            FMGE Surge 2025 is a 5 day structured high impact revision sprint covering all nineteen subjects through a performance driven Test and Discussion model.
          </p>
          <p className="text-paragraph-mobile md:text-paragraph text-text-dark max-w-3xl mx-auto mt-4 leading-relaxed">
            Built for the final twenty day window this plan boosts recall, improves accuracy and strengthens your ability to handle conceptual, clinical and image based questions. Every session is compressed to give maximum revision with zero overload.
          </p>
        </motion.div>

        {/* Why This Course Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-headline-mobile md:text-headline text-heading-dark text-center mb-10 font-sora">
            Why This Course Works
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 bg-muted rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-icon-bg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <p className="text-paragraph-mobile md:text-paragraph text-text-dark leading-relaxed">
                  {feature.text}
                </p>
              </motion.div>
            ))}
            
            {/* Last item full width on md */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-start gap-4 p-6 bg-muted rounded-xl hover:shadow-lg transition-shadow md:col-span-2 lg:col-span-1"
            >
              <div className="w-12 h-12 rounded-full bg-icon-bg flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-paragraph-mobile md:text-paragraph text-text-dark leading-relaxed">
                Ensures you revise smarter not harder in the final stretch
              </p>
            </motion.div>
          </div>
        </motion.div>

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

export default AboutSection;
