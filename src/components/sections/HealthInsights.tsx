import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { articles } from "../../data/articles";

export function HealthInsights() {
  const [lead, ...rest] = articles;

  return (
    <section id="health-insights" className="bg-offwhite py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Health Insights"
          title="Guidance from Our Specialists."
          description="Practical, doctor-reviewed articles to help you make informed decisions about your health."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="lg:row-span-2">
            <a href="#" className="group flex h-full flex-col overflow-hidden rounded-[26px] bg-white shadow-sm transition-all duration-400 hover:-translate-y-1.5 hover:shadow-premium">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={lead.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-700 backdrop-blur">
                  {lead.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center gap-4 text-xs text-charcoal-600">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {lead.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {lead.readingTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-navy-900 sm:text-2xl">{lead.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-600">{lead.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
                  Read Article
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((a, i) => (
              <Reveal key={a.id} delay={0.08 * (i + 1)}>
                <a href="#" className="group flex items-center gap-4 rounded-[22px] bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium sm:p-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-28">
                    <img
                      src={a.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-teal-600">{a.category}</span>
                    <h4 className="mt-1 truncate font-display text-sm font-bold text-navy-900 sm:text-base">
                      {a.title}
                    </h4>
                    <span className="mt-1 flex items-center gap-1 text-xs text-charcoal-600">
                      <Clock size={11} /> {a.readingTime}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
