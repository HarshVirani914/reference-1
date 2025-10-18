import type { Contact } from "@/types/contact";
import {
  SiGithub,
  SiLinkedin,
} from "@icons-pack/react-simple-icons";

const contact: Contact = {
  email: "satanialish@gmail.com",
  socials: [
    {
      name: "Github",
      href: "https://github.com/AlishSatani",
      Icon: SiGithub,
    },
    {
      name: "Linkedin",
      href: "https://www.linkedin.com/in/alish-satani-5b5b95214",
      Icon: SiLinkedin,
    },
  ],
};

export { contact };
