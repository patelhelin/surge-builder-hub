import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const included = [
  "Live sessions",
  "Recordings",
  "Notes",
  "Strategy sessions",
];

const PricingSection = () => {
  return (
    <section className="bg-background py-12 md:py-[60px] px-5">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-blue rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
              <span className="text-primary-foreground/80 text-[16px]">Limited Time Offer</span>
              <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
            </div>

            <h2 className="text-headline-mobile md:text-headline text-primary-foreground mb-6 font-sora">
              Enroll Now
            </h2>

            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-[24px] md:text-[32px] text-primary-foreground/60 line-through">
                ₹9999
              </span>
              <span className="text-[48px] md:text-[64px] font-bold text-primary-foreground">
                ₹5999
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {included.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
                >
                  <Check className="w-4 h-4 text-primary-foreground" />
                  <span className="text-primary-foreground text-[14px] md:text-[16px]">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <Button variant="heroLight" size="lg" className="animate-pulse-glow">
              Apply Now
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
