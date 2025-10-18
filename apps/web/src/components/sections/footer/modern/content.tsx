import React from "react";
import Link from "@/components/fancy/link";
import { copyright } from "@/components/sections/footer/config";
import { links } from "@/components/sections/header/config";
import { getYearDisplay } from "@/lib/utils";

import { Icons } from "@repo/ui/icons";

import { contact } from "../../contact/config";

export default function Content() {
  return (
    <div className="bg-muted/30 flex h-full w-full flex-col justify-between px-12 py-8">
      <Nav />
      <Copyright />
    </div>
  );
}

const Copyright = () => {
  const { startYear } = copyright;
  const yearDisplay = getYearDisplay(startYear);

  return (
    <div className="flex flex-col items-start justify-between sm:flex-row sm:items-end">
      <h1 className="mt-10 text-[18vw] leading-[0.8] md:text-[16vw] lg:text-[18vw] xl:text-[20vw] 2xl:text-[22vw]">
        Alish Satani
      </h1>
      <p className="mt-4 text-xs whitespace-nowrap sm:mt-0 sm:text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl">
        © {yearDisplay}
      </p>
    </div>
  );
};

const Nav = () => {
  return (
    <div className="flex shrink-0 gap-20">
      <div className="flex flex-col gap-2">
        <h3 className="mb-2 text-zinc-500 uppercase dark:text-zinc-400">
          Links
        </h3>
        {links.map((link, index) => {
          const { title, href } = link;

          return (
            <Link
              className="underline-offset-4 hover:underline"
              href={href}
              key={`ft-l_about_${index}`}
            >
              {title}
            </Link>
          );
        })}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="mb-2 text-zinc-500 uppercase dark:text-zinc-400">
          Contact
        </h3>

        <Link
          className="flex items-center gap-2 underline-offset-4 hover:underline"
          href={`mailto:${contact.email}`}
        >
          <Icons.mail className="h-4 w-4" />
          {contact.email}
        </Link>

        {contact.socials.map((link, index) => {
          const { name, href, Icon } = link;

          return (
            <Link
              className="flex items-center gap-2 underline-offset-4 hover:underline"
              href={href}
              target="_blank"
              key={`ft-l_social_${index}`}
              external
            >
              {Icon && <Icon className="h-4 w-4" />}
              {name}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
