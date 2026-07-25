import { socialsData } from "@/data/socials";

export const contactData = {
  message:
    "Feel free to reach out for collaborations, freelance opportunities, or just to say hello. I’m always open to discussing new ideas and meaningful projects.",
  methods: [
    {
      id: "email",
      label: "Email Address",
      value: "samin990bd@gmail.com",
      href: "mailto:samin990bd@@gmail.com",
      icon: "email",
      external: false,
    },
    {
      id: "phone",
      label: "Phone Number",
      value: "+880 1788209907",
      href: "tel:+880880 1788209907",
      icon: "phone",
      external: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "+880 1788209907",
      href: "https://wa.me/88001788209907",
      icon: "whatsapp",
      external: true,
    },
  ],
  socials: socialsData,
};
