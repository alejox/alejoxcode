import type { Metadata } from "next";
import { GamepadHome } from "@/components/GamepadHome";
import { gamepadHome, gamepadPath } from "@/lib/gamepad";

export const revalidate = 3600;

const t = gamepadHome.es;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: gamepadPath.es.home, languages: { es: gamepadPath.es.home, en: gamepadPath.en.home, "x-default": gamepadPath.es.home } },
};

export default function Page() {
  return <GamepadHome locale="es" />;
}
