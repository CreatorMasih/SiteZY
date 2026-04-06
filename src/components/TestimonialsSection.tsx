import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Abhishek Daniel",
    role: "CEO, Perfecct Security Solution",
    text: "We update our entire product catalog from a Google Sheet. Our team saves 20+ hours a week on content management.",
    rating: 5,
  },
  {
    name: "Kajal Padala",
    role: "Owner, FreshBites",
    text: "I change our restaurant menu every day from my phone. The website updates instantly. Absolute game-changer.",
    rating: 5,
  },
  {
    name: "Elena",
    role: "Director, PropVista",
    text: "Managing 200+ property listings was a nightmare before this website revamp. Now my team handles everything smoothly.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Trusted by <span className="gradient-text">Smart Teams</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bento-item relative"
            >
              <Quote size={32} className="text-primary/10 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <div className="text-sm font-bold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
