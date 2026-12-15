import type { Locale } from "@/lib/content";
import { getLatestRelease } from "@/lib/downloads";
import { GAMEPAD_REPO, gamepadHome, gamepadPath, gamepadPrivacy } from "@/lib/gamepad";
import { legalPath } from "@/lib/legal";
import { site } from "@/lib/site";
import { DevteciaBanner } from "./Devtecia";
import { Footer } from "./Footer";
import { AppleIcon, DownloadIcon, GithubIcon, WindowsIcon } from "./Icons";
import { Navbar } from "./Navbar";

// Página de Stream Gamepad: descarga del programa para PC e instrucciones de prueba
// (la URL que ven los usuarios y los revisores de Google Play).
export async function GamepadHome({ locale }: { locale: Locale }) {
  const t = gamepadHome[locale];
  const other = locale === "es" ? "en" : "es";
  const latest = await getLatestRelease("stream-gamepad");
  const link = "text-frost underline decoration-line underline-offset-4 hover:text-white";
  const downloads = [
    { id: "windows" as const, Icon: WindowsIcon, ...t.windows },
    { id: "macos" as const, Icon: AppleIcon, ...t.macos },
  ];

  return (
    <>
      <Navbar locale={locale} altHref={gamepadPath[other].home} />
      <main>
        <article className="mx-auto max-w-4xl px-4 pb-8 pt-16 sm:px-6 lg:pt-24">
          <p className="eyebrow eyebrow-left">{t.eyebrow}</p>
          <h1 className="text-gradient mt-5 text-[40px] leading-[1.1] sm:text-[56px]">{t.title}</h1>
          <p className="mt-6 max-w-3xl text-[18px] leading-relaxed text-mist">{t.lead}</p>
          <p className="mt-3 text-sm text-muted">{t.by}</p>

          <section id="descarga" className="glass-deep mt-10 p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl">{t.downloadTitle}</h2>
              {latest.version && (
                <span className="font-mono text-xs text-muted">
                  {t.version} {latest.version}
                </span>
              )}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {downloads.map(({ id, Icon, label, hint }) => (
                <a
                  key={id}
                  href={latest.urls[id] ?? latest.releases}
                  className="btn-primary flex-col items-start gap-1 px-5 py-4 text-left"
                  rel="noreferrer"
                >
                  <span className="inline-flex items-center gap-2 text-[15px]">
                    <Icon width={16} height={16} />
                    {label}
                    <DownloadIcon width={14} height={14} />
                  </span>
                  <span className="text-xs font-normal opacity-80">{hint}</span>
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={latest.releases} target="_blank" rel="noreferrer" className={link}>{t.allReleases}</a>
              <a href={GAMEPAD_REPO} target="_blank" rel="noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
                <GithubIcon width={14} height={14} />
                {t.source}
              </a>
            </div>
          </section>

          <section id="instrucciones" className="mt-14">
            <h2 className="text-2xl">{t.stepsTitle}</h2>
            <ol className="mt-5 space-y-3">
              {t.steps.map((s, i) => (
                <li key={s.slice(0, 24)} className="glass flex gap-4 p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-sm text-white">{i + 1}</span>
                  <p className="leading-relaxed text-mist">{s}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl">{t.notesTitle}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-mist">
              {t.notes.map((n) => (
                <li key={n.slice(0, 24)} className="leading-relaxed">{n}</li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl">{t.contactTitle}</h2>
            <p className="mt-3 leading-relaxed text-mist">
              {t.contact.split(site.email)[0]}
              <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
              {t.contact.split(site.email)[1]}
            </p>
          </section>

          <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
            <a href={gamepadPath[locale].privacy} className={link}>{gamepadPrivacy[locale].title}</a>
            <a href={legalPath[locale].terms} className={link}>{locale === "es" ? "Términos de servicio" : "Terms of service"}</a>
          </p>
        </article>
        <DevteciaBanner locale={locale} placement="stream-gamepad" />
      </main>
      <Footer locale={locale} />
    </>
  );
}
