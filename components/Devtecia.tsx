import Image from "next/image";
import type { Locale } from "@/lib/content";
import { devtecia, devteciaUrl, type DevteciaPlacement } from "@/lib/devtecia";
import { ArrowIcon } from "./Icons";

// Bloques de Devtecia (la empresa de software a la medida de Alejandro). Usan los colores de la
// marca Devtecia —papel, grafito y acero— para que resalten sobre el sitio oscuro y se lean como
// otra marca. Los enlaces llevan UTM (ver lib/devtecia.ts).

const PAPER = "bg-[#fafafa] text-[#25292d]";
const STEEL = "text-[#526677]";
const MUTED = "text-[#59626a]";
const BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#25292d] px-6 py-3.5 text-[15px] font-semibold text-[#fafafa] transition hover:-translate-y-0.5 hover:bg-[#526677]";
const BUTTON_LIGHT =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#d6dde2] px-6 py-3.5 text-[15px] font-semibold text-[#25292d] transition hover:-translate-y-0.5 hover:bg-[#edf0f2]";

export function DevteciaLogo({ tone = "grafito", className = "h-7 w-auto" }: { tone?: "grafito" | "blanco"; className?: string }) {
  return <Image src={`/img/devtecia/devtecia-logo-${tone}.svg`} alt="Devtecia" width={280} height={56} unoptimized className={className} />;
}

/** Sección grande de la portada. */
export function DevteciaSection({ locale }: { locale: Locale }) {
  const t = devtecia[locale];
  const cta = devteciaUrl(locale, "home-section");

  return (
    <section id="devtecia" className="mx-auto mt-24 max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
      <div className={`${PAPER} relative isolate overflow-hidden rounded-[28px] p-6 shadow-[0_40px_120px_-30px_rgb(152_192_239/0.35)] sm:p-12`}>
        <div className="absolute -right-24 -top-24 -z-10 size-[380px] rounded-full bg-[radial-gradient(circle,#d6dde2,transparent_70%)]" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <DevteciaLogo className="h-8 w-auto sm:h-9" />
          <span className={`rounded-full border border-[#d6dde2] px-3 py-1 text-xs font-semibold ${STEEL}`}>{t.eyebrow}</span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <h2 className="font-display text-[36px] font-semibold leading-[1.08] tracking-tight text-[#25292d] sm:text-[56px]">
              {t.title[0]}
              <br />
              <span className={STEEL}>{t.title[1]}</span>
            </h2>
            <p className={`mt-6 max-w-[560px] text-[17px] leading-relaxed ${MUTED}`}>{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={cta} target="_blank" rel="noopener" className={BUTTON}>
                {t.cta} <ArrowIcon width={16} height={16} />
              </a>
              <a href={devteciaUrl(locale, "home-section", "home")} target="_blank" rel="noopener" className={BUTTON_LIGHT}>
                {t.secondary}
              </a>
            </div>
          </div>
          <ul className="grid gap-2">
            {t.pains.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-2xl bg-[#edf0f2] px-5 py-4 text-[15px] font-medium">
                <span className="size-2 shrink-0 rounded-full bg-[#526677]" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {t.services.map((s, i) => (
            <div key={s.name} className="rounded-3xl border border-[#d6dde2] bg-white p-6">
              <span className={`font-mono text-xs ${STEEL}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-[#25292d]">{s.name}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${MUTED}`}>{s.text}</p>
            </div>
          ))}
        </div>

        <p className={`mt-12 text-sm font-semibold ${STEEL}`}>{t.casesTitle}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {t.cases.map((c) => (
            <a key={c.name} href={c.href} target="_blank" rel="noopener" className="group overflow-hidden rounded-3xl border border-[#d6dde2] bg-white transition hover:-translate-y-0.5">
              <div className="aspect-[16/9] overflow-hidden bg-[#edf0f2]">
                <Image src={c.image} alt={c.alt} width={1280} height={1009} sizes="(min-width: 768px) 560px, 100vw" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <h3 className="text-lg font-semibold text-[#25292d]">{c.name}</h3>
                  <p className={`mt-1 text-sm leading-relaxed ${MUTED}`}>{c.text}</p>
                </div>
                <ArrowIcon width={16} height={16} className="mt-1.5 shrink-0 text-[#526677] transition group-hover:translate-x-0.5" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 rounded-3xl bg-[#25292d] p-6 text-[#fafafa] sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <ol className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-[#b9c5cf]">
              {t.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden>→</span>}
                  {s}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-lg font-medium">{t.note}</p>
          </div>
          <a href={cta} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#fafafa] px-6 py-3.5 text-[15px] font-semibold text-[#25292d] transition hover:-translate-y-0.5 hover:bg-[#edf0f2]">
            {t.cta} <ArrowIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

/** Franja compacta para el resto de páginas (plugins, apps). */
export function DevteciaBanner({ locale, placement }: { locale: Locale; placement: DevteciaPlacement }) {
  const t = devtecia[locale];
  return (
    <section className="mx-auto mt-16 max-w-[1200px] px-4 sm:px-6">
      <div className={`${PAPER} flex flex-col gap-6 rounded-[28px] p-6 shadow-[0_30px_90px_-30px_rgb(152_192_239/0.3)] sm:p-10 lg:flex-row lg:items-center lg:justify-between`}>
        <div className="max-w-[640px]">
          <DevteciaLogo className="h-7 w-auto" />
          <p className={`mt-5 text-sm font-semibold ${STEEL}`}>{t.bannerEyebrow}</p>
          <h2 className="mt-1 font-display text-[24px] font-semibold leading-tight text-[#25292d] sm:text-[30px]">{t.bannerTitle}</h2>
          <p className={`mt-3 leading-relaxed ${MUTED}`}>{t.bannerText}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
          <a href={devteciaUrl(locale, placement)} target="_blank" rel="noopener" className={BUTTON}>
            {t.cta} <ArrowIcon width={16} height={16} />
          </a>
          <a href={devteciaUrl(locale, placement, "home")} target="_blank" rel="noopener" className={BUTTON_LIGHT}>
            {t.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
