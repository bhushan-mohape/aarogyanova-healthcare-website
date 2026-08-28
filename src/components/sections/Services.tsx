import { ArrowUpRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { services } from "../../data/services";

export function Services() {
  const featured = services.find((s) => s.featured)!;
  const rest = services.filter((s) => !s.featured);

  return (
    <section id="services" className="bg-white py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What We Treat"
            title="Comprehensive Care. One Trusted Destination."
            description="From everyday wellness to specialized treatment, our departments work together to give you seamless, connected care."
          />
          <Reveal delay={0.2}>
            <Button as="a" href="#contact" variant="ghost" icon={<ArrowUpRight size={16} />}>
              View All Services
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Featured large card */}
          <Reveal className="sm:col-span-2 sm:row-span-2">
            <a
              href="#appointment"
              className="group relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] shadow-premium"
            >
              <img
                src={featured.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
              <div className="relative p-7 sm:p-9">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                  <featured.icon size={22} />
                </span>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{featured.name}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/75 sm:text-base">{featured.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300">
                  Explore department
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </a>
          </Reveal>

          {rest.map((service, i) => (
            <Reveal key={service.id} delay={0.05 * i}>
              <a
                href="#appointment"
                className="group relative flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-[24px] border border-navy-900/8 bg-lightblue/60 p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-teal-500/25 hover:bg-white hover:shadow-premium"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal-600 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-teal-500 group-hover:text-white">
                    <service.icon size={20} />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-navy-900/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-teal-600"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">{service.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal-600">{service.description}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
