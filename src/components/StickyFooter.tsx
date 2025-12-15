import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const StickyFooter = () => {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="fixed bottom-0 left-0 right-0 z-50 gradient-blue py-4 px-5 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white text-[16px] md:text-[18px] font-medium text-center sm:text-left">
          Dopamine Retreat + Advance GMI 2.0
        </p>
        <Button variant="heroLight" size="lg" className="whitespace-nowrap">
          Apply Now
        </Button>
      </div>
    </motion.div>
  );
};

export default StickyFooter;
