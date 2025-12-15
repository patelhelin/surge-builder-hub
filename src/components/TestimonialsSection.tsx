import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Student 1",
    text: "FMGE Surge helped me revise all 19 subjects systematically. The T&D format was exactly what I needed!",
  },
  {
    name: "Student 2",
    text: "The structured approach eliminated my confusion. I walked into the exam confident and prepared.",
  },
  {
    name: "Student 3",
    text: "Dr. Vinayak's mentorship made all the difference. Highly recommend this program!",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-background py-12 md:py-[60px] px-5">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-headline-mobile md:text-headline text-heading-dark text-center mb-4 font-sora"
        >
          🥼 Here's what our students are saying about FMGE Surge
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-paragraph-mobile md:text-paragraph text-muted-foreground text-center mb-10"
        >
          Real results from real students
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-muted rounded-2xl p-6 relative"
            >
              <div className="absolute top-4 right-4">
                <Quote className="w-8 h-8 text-primary/30" />
              </div>
              <p className="text-[16px] md:text-[18px] text-text-dark mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>
              <p className="text-primary font-semibold">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
