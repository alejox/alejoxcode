import type { Metadata } from "next";
import { MultichatHome } from "@/components/MultichatHome";
import { multichatHome, multichatPath } from "@/lib/multichat";

const t = multichatHome.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: multichatPath.en.home, languages: { es: multichatPath.es.home, en: multichatPath.en.home, "x-default": multichatPath.es.home } },
};

export default function Page() {
  return <MultichatHome locale="en" />;
}
