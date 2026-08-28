import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Accordion } from "../ui/Accordion";
import { faqs } from "../../data/faqs";

export function FAQ() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Frequently Asked"
          title="Questions, Answered."
          align="center"
          className="mx-auto"
        />
        <Reveal delay={0.15} className="mt-12">
          <Accordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}
