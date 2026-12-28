"use client";

import Logo from "@/components/Logo";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import AccentText from "@/components/ui/AccentText";
import SocialIconList from "@/components/ui/SocialIconList";
import ContactCard from "@/components/contact/ContactCard";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { contactData } from "@/data/contactData";

export default function Contact({ contact, header }) {
  const data = contact ?? contactData;
  const prefix = header?.prefix ?? "Contact";
  const accent = header?.accent ?? "Me";

  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Reveal>
        <SectionHeading id="contact-heading" prefix={prefix} accent={accent} />
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="min-w-0">
          <Logo />

          <p className="mt-5 max-w-md text-sm leading-7 text-[#9ca3af] sm:mt-6 sm:text-base sm:leading-8">
            {data.message}
          </p>

          <div className="mt-7 sm:mt-8">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Social Profiles
            </p>
            <SocialIconList
              socials={data.socials}
              itemClassName="h-11 w-11"
            />
          </div>
        </Reveal>

        <div className="min-w-0 space-y-6 sm:space-y-7">
          <Reveal>
            <h3 className="mb-4 text-lg font-bold text-white sm:text-xl">
              Direct <AccentText>Contact</AccentText>
            </h3>
          </Reveal>
          <RevealStagger className="grid grid-cols-1 gap-3 sm:gap-4">
            {data.methods.map((method) => (
              <RevealItem key={method.id}>
                <ContactCard
                  label={method.label}
                  value={method.value}
                  href={method.href}
                  icon={method.icon}
                  external={method.external}
                  action={method.action}
                  whatsappParts={method.whatsappParts}
                />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </Section>
  );
}
