"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { servicesData } from "@/data/services";

export default function Services({ services, header }) {
  const items = services && services.length > 0 ? services : servicesData;
  const prefix = header?.prefix ?? "My";
  const accent = header?.accent ?? "Services";

  return (
    <Section id="services" aria-labelledby="services-heading">
      <Reveal>
        <SectionHeading id="services-heading" prefix={prefix} accent={accent} />
      </Reveal>
      <RevealStagger className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-3 lg:gap-8">
        {items.map((service) => (
          <RevealItem key={service.id} className="h-full">
            <ServiceCard
              title={service.title}
              description={service.description}
              icon={service.icon}
              href={service.href}
            />
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  );
}
