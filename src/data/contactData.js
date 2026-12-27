import { socialsData } from "@/data/socials";

const linkedinSocial = socialsData.find((social) => social.id === "linkedin");

export const contactData = {
  message:
    "Feel free to reach out for collaborations, freelance opportunities, or just to say hello. I’m always open to discussing new ideas and meaningful projects.",
  methods: [
    {
      id: "email",
      label: "Email Address",
      value: "samin990bd@gmail.com",
      icon: "email",
      action: "copy",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "in/tarif-hasan-samin",
      href:
        linkedinSocial?.href ??
        "https://www.linkedin.com/in/tarif-hasan-samin/",
      icon: "linkedin",
      action: "link",
      external: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      icon: "whatsapp",
      action: "whatsapp",
      whatsappParts: ["880", "1788", "209", "907"],
    },
  ],
  socials: socialsData,
};
