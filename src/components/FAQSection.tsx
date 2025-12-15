import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "When does FMGE Surge start?",
    answer: "The program runs from 11th to 15th December from 9 am to 9 pm in the evening.",
  },
  {
    question: "Is this fully online?",
    answer: "Yes, you get live sessions plus recordings inside the Dopamine app.",
  },
  {
    question: "Will I get subject wise notes?",
    answer: "Yes you receive high yield notes curated only for FMGE.",
  },
  {
    question: "Can I rely on this as my only final revision?",
    answer: "Yes, FMGE Surge is designed exactly for the last twenty days.",
  },
  {
    question: "Is this useful for repeaters?",
    answer: "Absolutely the structured T and D model helps rebuild clarity and confidence.",
  },
  {
    question: "How long are recordings available?",
    answer: "All recordings stay accessible till your exam day.",
  },
  {
    question: "Is this too fast for beginners?",
    answer: "No, the content is curated for quick understanding without overload.",
  },
  {
    question: "Who teaches the program?",
    answer: "Sessions are mentored by Dr Vinayak Senthil and the Dopamine academic team.",
  },
  {
    question: "Do I need to join Dopamine Retreat for this?",
    answer: "No, this is an independent five day online program.",
  },
  {
    question: "How do I enroll?",
    answer: "Choose your plan, fill your details and complete your payment to reserve your seat.",
  },
];

const FAQSection = () => {
  return (
    <section className="bg-dark-section py-12 md:py-[60px] px-5">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-white text-center mb-10 font-sora"
        >
          Frequently Asked Questions
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-dark-section/60 border border-primary/20 rounded-xl px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-white text-[16px] md:text-[18px] font-medium py-5 hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/80 text-[14px] md:text-[16px] pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
