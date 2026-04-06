import { motion } from "framer-motion";
import { ArrowUpRight, Clock3, TrendingUp, Users } from "lucide-react";

const caseStudies: Array<{
  id: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  metric: string;
  timeline: string;
  audience: string;
  liveUrl: string;
}> = [];

const CaseStudiesSection = () => {
  return (
    <section id="case-studies" className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary mb-3 block">CASE STUDIES</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Real Results, <span className="gradient-text">Real Businesses</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A quick look at how SiteZY websites improve lead quality, trust, and client conversions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {caseStudies.length === 0 && (
            <div className="lg:col-span-3 bento-item text-center">
              <h3 className="text-lg font-bold text-foreground mb-2">No case studies added yet</h3>
              <p className="text-sm text-muted-foreground">
                Add your real project outcomes and live links in this file to publish case studies.
              </p>
            </div>
          )}

          {caseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              id={`case-${study.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bento-item flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-foreground">{study.title}</h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                  {study.timeline}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-2">
                <span className="text-foreground font-semibold">Challenge:</span> {study.challenge}
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                <span className="text-foreground font-semibold">Solution:</span> {study.solution}
              </p>

              <div className="rounded-xl bg-muted/30 p-3 mb-4">
                <p className="text-sm font-semibold text-foreground">Outcome: {study.outcome}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground mb-5">
                <div className="flex items-center gap-1.5">
                  <TrendingUp size={13} />
                  <span>{study.metric}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock3 size={13} />
                  <span>{study.timeline}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users size={13} />
                  <span>{study.audience}</span>
                </div>
              </div>

              <a
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-80 transition-opacity"
              >
                View Live Project <ArrowUpRight size={15} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
