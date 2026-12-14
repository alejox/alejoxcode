import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { gamepadPath, gamepadPrivacy } from "@/lib/gamepad";

const doc = gamepadPrivacy.en;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: gamepadPath.en.privacy, languages: { es: gamepadPath.es.privacy, en: gamepadPath.en.privacy, "x-default": gamepadPath.es.privacy } },
};

export default function Page() {
  return <LegalPage locale="en" doc="gamepadPrivacy" />;
}
