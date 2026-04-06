import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const liveProjects: Array<{
  name: string;
  category: string;
  summary: string;
  liveUrl?: string;
  privateDemo?: boolean;
}> = [
  {
    name: "Perfect Security Solution",
    category: "CCTV Business",
    summary: "Business website for CCTV services, products, and inquiry flow.",
    liveUrl: "https://perfectsecuritysolution.in",
  },
  {
    name: "Perfect Security Admin Panel",
    category: "Admin Dashboard",
    summary: "Admin panel to manage content and operations for the CCTV website.",
    liveUrl: "https://admin.perfectsecuritysolution.in",
  },
  {
    name: "Dantewada Circuit House Booking",
    category: "Government Booking",
    summary: "Booking system for circuit house reservations.",
    liveUrl: "https://circuit-house-dantewada.vercel.app/",
  },
  {
    name: "Number System Binary Calculator",
    category: "Utility Tool",
    summary: "Binary calculator project for number system conversions and calculations.",
    liveUrl: "https://binary-calculator-wine.vercel.app",
  },
  {
    name: "WhatsApp Reminder Bot",
    category: "Automation Bot",
    summary: "WhatsApp automation bot that sends reminders automatically (no public live demo).",
    privateDemo: true,
  },
  {
    name: "Bhavya Bansal Portfolio",
    category: "Portfolio",
    summary: "Personal portfolio website with clean presentation and contact flow.",
    liveUrl: "https://bhavyabansal.vercel.app/",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary mb-3 block">PROJECT SHOWCASE</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Live Projects <span className="gradient-text">We Deployed</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Direct links to selected live websites we built for business use-cases.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {liveProjects.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 bento-item text-center">
              <h3 className="text-lg font-bold text-foreground mb-2">No live projects added yet</h3>
              <p className="text-sm text-muted-foreground">
                Add your real deployed client projects in this file to showcase them here.
              </p>
            </div>
          )}

          {liveProjects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bento-item flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                  {project.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{project.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{project.summary}</p>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-80 transition-opacity"
                >
                  View Live Demo <ArrowUpRight size={15} />
                </a>
              ) : project.privateDemo ? (
                <span className="mt-auto inline-flex items-center text-sm font-semibold text-amber-500">
                  Private automation • Demo on request
                </span>
              ) : (
                <span className="mt-auto inline-flex items-center text-sm font-semibold text-muted-foreground">
                  Live link coming soon
                </span>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
