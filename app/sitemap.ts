import type { MetadataRoute } from "next";
import { legalPath } from "@/lib/legal";
import { gamepadPath } from "@/lib/gamepad";
import { multichatPath } from "@/lib/multichat";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: `${site.url}/`, en: `${site.url}/en`, "x-default": `${site.url}/` };
  const pluginsLanguages = { es: `${site.url}/plugins`, en: `${site.url}/en/plugins`, "x-default": `${site.url}/plugins` };
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${site.url}/en`, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
    { url: `${site.url}/plugins`, changeFrequency: "monthly", priority: 0.8, alternates: { languages: pluginsLanguages } },
    { url: `${site.url}/en/plugins`, changeFrequency: "monthly", priority: 0.8, alternates: { languages: pluginsLanguages } },
    ...(["home", "privacy"] as const).flatMap((page) => {
      const languages = { es: `${site.url}${multichatPath.es[page]}`, en: `${site.url}${multichatPath.en[page]}`, "x-default": `${site.url}${multichatPath.es[page]}` };
      const priority = page === "home" ? 0.7 : 0.4;
      return [
        { url: languages.es, changeFrequency: "monthly" as const, priority, alternates: { languages } },
        { url: languages.en, changeFrequency: "monthly" as const, priority, alternates: { languages } },
      ];
    }),
    ...(["home", "privacy"] as const).flatMap((page) => {
      const languages = { es: `${site.url}${gamepadPath.es[page]}`, en: `${site.url}${gamepadPath.en[page]}`, "x-default": `${site.url}${gamepadPath.es[page]}` };
      const priority = page === "home" ? 0.6 : 0.4;
      return [
        { url: languages.es, changeFrequency: "monthly" as const, priority, alternates: { languages } },
        { url: languages.en, changeFrequency: "monthly" as const, priority, alternates: { languages } },
      ];
    }),
    ...(["terms", "privacy"] as const).flatMap((doc) => {
      const languages = { es: `${site.url}${legalPath.es[doc]}`, en: `${site.url}${legalPath.en[doc]}`, "x-default": `${site.url}${legalPath.es[doc]}` };
      return [
        { url: languages.es, changeFrequency: "yearly" as const, priority: 0.3, alternates: { languages } },
        { url: languages.en, changeFrequency: "yearly" as const, priority: 0.3, alternates: { languages } },
      ];
    }),
  ];
}
