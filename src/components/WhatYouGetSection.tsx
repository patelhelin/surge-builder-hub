import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Calendar, 
  Video, 
  FileText, 
  Image, 
  Target, 
  Clock, 
  PlayCircle, 
  GraduationCap 
} from "lucide-react";

const benefits = [
  { icon: BookOpen, text: "Nineteen subjects in 5 days" },
  { icon: Target, text: "Complete core revision" },
  { icon: Calendar, text: "Daily T and D sessions" },
  { icon: FileText, text: "Fully exam oriented content" },
  { icon: Image, text: "Clinical plus image based integration" },
  { icon: Video, text: "High yield MCQs" },
  { icon: Clock, text: "Strategy sessions for the final fifteen days" },
  { icon: PlayCircle, text: "Full recordings till exam day" },
  { icon: GraduationCap, text: "Mentorship from Dr Vinayak Senthil" },
];

const WhatYouGetSection = () => {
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
          What You Get Inside
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex items-center gap-4 p-5 bg-dark-section/60 backdrop-blur-sm rounded-xl border border-primary/10 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-icon-bg flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-paragraph-mobile md:text-paragraph text-white/90">
                {benefit.text}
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
          <Button variant="heroLight" size="lg">
            Apply Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
