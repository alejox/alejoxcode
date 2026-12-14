import type { Metadata } from "next";
import { GamepadHome } from "@/components/GamepadHome";
import { gamepadHome, gamepadPath } from "@/lib/gamepad";

export const revalidate = 3600;

const t = gamepadHome.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: gamepadPath.en, languages: { es: gamepadPath.es, en: gamepadPath.en, "x-default": gamepadPath.es } },
};

export default function Page() {
  return <GamepadHome locale="en" />;
}
