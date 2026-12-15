import { content, localePath, type Locale } from "@/lib/content";
import { devtecia, devteciaUrl } from "@/lib/devtecia";
import { legalLabels, legalPath } from "@/lib/legal";
import { SOCIAL_LABEL, site } from "@/lib/site";
import { SOCIAL_ICONS } from "./Icons";
import { Logo } from "./Logo";

export function Socials({ className = "" }: { className?: string }) {
  const entries = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <div className={`flex gap-2 ${className}`}>
      {entries.map(([key, url]) => {
        const Icon = SOCIAL_ICONS[key];
        return (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={SOCIAL_LABEL[key] ?? key}
            title={SOCIAL_LABEL[key] ?? key}
            className="icon-tile size-10 transition hover:text-white"
          >
            {Icon && <Icon />}
          </a>
        );
      })}
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = content[locale];
  const base = localePath[locale] === "/" ? "" : localePath[locale];
  const home = localePath[locale];
  return (
    <footer className="mt-30 shadow-[inset_0_1px_0_rgb(186_215_247/0.08)]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-muted">{t.footer.tagline}</p>
          <Socials />
          <a href={devteciaUrl(locale, "footer", "home")} target="_blank" rel="noopener" className="flex max-w-sm flex-col gap-2 rounded-2xl bg-[#fafafa] px-4 py-3 text-sm font-semibold text-[#25292d] transition hover:bg-white">
            <img src="/img/devtecia/devtecia-logo-grafito.svg" alt="Devtecia" width={120} height={24} className="h-6 w-auto self-start" />
            <span className="text-[#526677]">{devtecia[locale].footer} →</span>
          </a>
        </div>
        <div>
          <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.1em] text-muted">{t.footer.site}</h4>
          <ul className="space-y-2 text-sm">
            {(["projects", "experience", "plugins", "contact"] as const).map((k) => (
              <li key={k}>
                <a className="text-mist hover:text-white" href={k === "plugins" ? `${base}/plugins` : `${home}#${k}`}>
                  {t.nav[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.1em] text-muted">{legalLabels[locale].title}</h4>
          <ul className="space-y-2 text-sm">
            <li><a className="text-mist hover:text-white" href={legalPath[locale].terms}>{legalLabels[locale].terms}</a></li>
            <li><a className="text-mist hover:text-white" href={legalPath[locale].privacy}>{legalLabels[locale].privacy}</a></li>
          </ul>
        </div>
      </div>
      <div className="py-6 text-center font-mono text-xs text-muted shadow-[inset_0_1px_0_rgb(186_215_247/0.06)]">
        © {new Date().getFullYear()} {site.author} · {site.name}
      </div>
    </footer>
  );
}
