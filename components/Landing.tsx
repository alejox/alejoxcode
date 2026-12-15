import Image from "next/image";
import { content, type Locale, type Project } from "@/lib/content";
import { DEVTECIA_PROJECTS, devtecia, devteciaUrl } from "@/lib/devtecia";
import { legalLabels, legalPath } from "@/lib/legal";
import { site } from "@/lib/site";
import { DevteciaSection } from "./Devtecia";
import { Footer, Socials } from "./Footer";
import { HeroMotion } from "./HeroMotion";
import { ArrowIcon, GithubIcon, GlobeIcon, LinkedinIcon, MailIcon } from "./Icons";
import { Navbar } from "./Navbar";
import { RoleTicker } from "./RoleTicker";
import { SectionHead } from "./Section";

export function Landing({ locale }: { locale: Locale }) {
  const t = content[locale];
  const pluginsPath = locale === "es" ? "/plugins" : "/en/plugins";
  const dv = devtecia[locale];

  return (
    <>
      <Navbar locale={locale} />
      <main>
        {/* HERO */}
        <section className="spotlight relative isolate overflow-hidden">
          <div className="bg-grid absolute inset-0 -z-10" />
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
            <div className="text-center lg:text-left">
              <p className="eyebrow lg:justify-start lg:before:hidden">{t.hero.eyebrow}</p>
              <a
                href="#devtecia"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#fafafa] py-1.5 pl-2 pr-4 text-sm font-semibold text-[#25292d] shadow-[0_0_32px_rgb(152_192_239/0.35)] transition hover:-translate-y-0.5"
              >
                <Image src="/img/devtecia/devtecia-simbolo-grafito.svg" alt="" width={24} height={24} unoptimized className="size-6" />
                {dv.heroBadge}
                <ArrowIcon width={14} height={14} />
              </a>
              <h1 className="text-gradient glow-text mt-7 text-[52px] leading-[1.04] sm:text-[80px]">
                Alejandro
                <br />
                Grajales
              </h1>
              <p className="mt-6 font-display text-2xl text-mist sm:text-[28px]">
                <RoleTicker roles={t.hero.roles} />
              </p>
              <p className="mx-auto mt-6 max-w-[540px] text-[17px] leading-relaxed text-mist lg:mx-0">{t.hero.summary}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a href="#projects" className="btn-primary btn-lg">
                  {t.hero.ctaProjects} <ArrowIcon width={16} height={16} />
                </a>
                <a href={devteciaUrl(locale, "hero")} target="_blank" rel="noopener" className="btn-lg inline-flex items-center gap-2 rounded-full bg-[#fafafa] font-semibold text-[#25292d] transition hover:-translate-y-0.5 hover:bg-white">
                  {dv.heroCta} <ArrowIcon width={16} height={16} />
                </a>
                <a href="#productos" className="btn-ghost btn-lg">{t.store.heroCta}</a>
                <a href="#contact" className="btn-ghost btn-lg">{t.hero.ctaContact}</a>
                <a href={site.socials.github} target="_blank" rel="noreferrer" className="btn-ghost btn-lg" aria-label="GitHub">
                  <GithubIcon width={16} height={16} />
                </a>
              </div>
            </div>
            <HeroMotion />
          </div>

          <div className="relative overflow-hidden py-6 shadow-[inset_0_1px_0_rgb(186_215_247/0.06),inset_0_-1px_0_rgb(186_215_247/0.06)] [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee flex w-max gap-3">
              {[...t.stack, ...t.stack].map((s, i) => (
                <span key={i} className="hairline rounded-full px-4 py-2 font-mono text-xs text-mist">{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* DEVTECIA: software a la medida */}
        <DevteciaSection locale={locale} />

        {/* PRODUCTOS PARA STREAMERS */}
        <section id="productos" className="mx-auto mt-24 max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
          <div className="glass-deep relative isolate overflow-hidden p-6 sm:p-10">
            <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
            <div className="mx-auto max-w-[680px] text-center">
              <p className="eyebrow">{t.store.eyebrow}</p>
              <h2 className="text-gradient mt-5 text-[30px] leading-[1.16] sm:text-[40px]">{t.store.title}</h2>
              <p className="mt-4 leading-relaxed text-mist">{t.store.intro}</p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {/* Speed Deck (de pago) */}
              <div className="glass flex flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-brand-purple px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white">{t.store.paidLabel}</span>
                  <span className="flex items-center gap-2 rounded-md bg-panel-2 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-brand-blue">
                    <span className="rec-dot inline-block size-1.5 rounded-full bg-brand-blue" />
                    {t.apps.soon}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-2xl">Speed Deck</h3>
                  <p className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-medium text-ice">{t.apps.price}</span>
                    <span className="text-sm text-muted">{t.apps.priceNote}</span>
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{t.store.deckText}</p>
                <p className="mt-2 text-sm text-muted">
                  <span className="text-mist">{t.apps.includesTitle}:</span> {t.apps.includes[0]}
                </p>
                <div className="mt-auto pt-6">
                  <a href={`${pluginsPath}#apps`} className="btn-primary w-full justify-center gap-2 px-5 py-3">
                    {t.store.deckCta} <ArrowIcon width={15} height={15} />
                  </a>
                </div>
              </div>

              {/* Plugins (gratis) */}
              <div className="glass flex flex-col p-6">
                <span className="self-start rounded-md bg-panel-2 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-frost">{t.store.freeLabel}</span>
                <h3 className="mt-4 text-2xl">{t.store.pluginsTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{t.store.pluginsText}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.pluginsPage.items.map((p) => (
                    <li key={p.slug} className="rounded-md bg-panel-2 px-2.5 py-1 text-xs text-frost">{p.name}</li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  <a href={pluginsPath} className="btn-ghost justify-center gap-2 px-5 py-3">
                    {t.store.pluginsCta} <ArrowIcon width={15} height={15} />
                  </a>
                  {site.kofi && (
                    <a href={site.kofi} target="_blank" rel="noreferrer" className="btn-ghost justify-center gap-2 px-5 py-3">
                      <span aria-hidden>☕</span> {t.store.support}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-muted">
              <span>{t.store.trust[0]}</span>
              <span aria-hidden className="hidden sm:inline">·</span>
              <span>{t.store.trust[1]}</span>
              <span aria-hidden className="hidden sm:inline">·</span>
              <span>
                {t.store.trust[2]}{" "}
                <a href={`mailto:${site.email}`} className="text-frost hover:text-white">{site.email}</a>
              </span>
              <span aria-hidden className="hidden sm:inline">·</span>
              <a href={legalPath[locale].terms} className="text-frost hover:text-white">{legalLabels[locale].terms}</a>
              <span aria-hidden className="hidden sm:inline">·</span>
              <a href={legalPath[locale].privacy} className="text-frost hover:text-white">{legalLabels[locale].privacy}</a>
            </p>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section id="about" className="mx-auto mt-30 max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <div>
              <div className="flex items-center gap-5">
                <Image
                  src="/img/avatar.webp"
                  alt="Alejandro Grajales"
                  width={160}
                  height={160}
                  className="size-20 shrink-0 rounded-full shadow-[0_0_0_1px_rgb(186_215_247/0.2),0_0_32px_rgb(152_192_239/0.2)] sm:size-24"
                />
                <div>
                  <p className="eyebrow eyebrow-left">{t.about.eyebrow}</p>
                  <p className="mt-2 text-sm text-mist">Alejandro Grajales · Frontend Developer</p>
                </div>
              </div>
              <h2 className="text-gradient mt-8 text-[32px] leading-[1.16] sm:text-[44px]">{t.about.title}</h2>
              <div className="mt-6 space-y-4 leading-relaxed text-mist">
                {t.about.body.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2 lg:mt-24 lg:grid-cols-1">
              <a href={devteciaUrl(locale, "about", "home")} target="_blank" rel="noopener" className="block rounded-[20px] bg-[#fafafa] px-5 py-4 transition hover:-translate-y-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#526677]">{dv.aboutFact.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold text-[#25292d]">{dv.aboutFact.value}</dd>
              </a>
              {t.about.facts.map((f) => (
                <div key={f.label} className="glass px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{f.label}</dt>
                  <dd className="mt-1 text-[15px] text-ice">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* PROYECTOS */}
        <section id="projects" className="mx-auto mt-30 max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
          <SectionHead eyebrow={t.projects.eyebrow} title={t.projects.title}>{t.projects.intro}</SectionHead>
          <div className="grid gap-6 md:grid-cols-2">
            {t.projects.items.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} wide={i === t.projects.items.length - 1} madeWith={DEVTECIA_PROJECTS.has(p.name) ? dv.madeWith : undefined} />
            ))}
          </div>
        </section>

        {/* EXPERIENCIA */}
        <section id="experience" className="mx-auto mt-30 max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
          <SectionHead eyebrow={t.experience.eyebrow} title={t.experience.title} />
          <ol className="relative mx-auto max-w-3xl">
            <div className="absolute bottom-2 left-[19px] top-2 w-px bg-linear-to-b from-[rgb(186_215_247/0.3)] via-line to-transparent sm:left-1/2" />
            {t.experience.items.map((e, i) => (
              <li
                key={e.role + e.company}
                className={`relative mb-10 flex gap-6 sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:flex-row-reverse sm:pr-10 sm:text-right"}`}
              >
                <span
                  className={`icon-tile relative z-10 size-10 shrink-0 font-mono text-[10px] sm:absolute sm:top-0 ${i % 2 ? "sm:-left-5" : "sm:-right-5"} ${
                    e.current ? "bg-brand-purple text-white shadow-[0_0_24px_rgb(102_58_243/0.6)]" : "bg-ink"
                  }`}
                >
                  {e.mark}
                </span>
                <div className={`flex-1 p-5 ${e.current ? "glass-deep" : "glass"}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {e.current && <span className="rec-dot mr-1.5 inline-block size-1.5 rounded-full bg-brand-blue align-middle" />}
                    {e.period} · {e.company}
                  </p>
                  <h3 className="mt-2 text-lg">{e.role}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{e.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CONTACTO */}
        <section id="contact" className="mx-auto mt-24 max-w-[1200px] scroll-mt-24 px-4 sm:px-6">
          <div className="glass spotlight relative isolate overflow-hidden px-8 py-20 text-center">
            <div className="bg-grid absolute inset-0 -z-10" />
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2 className="text-gradient mt-5 text-[32px] sm:text-[44px]">{t.contact.title}</h2>
            <p className="mx-auto mt-4 max-w-lg text-mist">{t.contact.text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.email}`} className="btn-primary btn-lg">
                <MailIcon width={16} height={16} /> {site.email}
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="btn-ghost btn-lg">
                <LinkedinIcon width={16} height={16} /> LinkedIn
              </a>
            </div>
            <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 rounded-3xl bg-[#fafafa] p-6 text-[#25292d] sm:flex-row sm:text-left">
              <div className="flex-1">
                <p className="text-lg font-semibold">{dv.contactTitle}</p>
                <p className="mt-1 text-sm text-[#59626a]">{dv.contactText}</p>
              </div>
              <a href={devteciaUrl(locale, "contact")} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25292d] px-5 py-3 text-sm font-semibold text-[#fafafa] transition hover:bg-[#526677]">
                {dv.cta} <ArrowIcon width={14} height={14} />
              </a>
            </div>
            <div className="mt-10 flex flex-col items-center gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                {t.contact.follow} <span className="text-frost normal-case">{site.handle}</span>
              </p>
              <Socials className="justify-center" />
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

function ProjectCard({ project, index, wide, madeWith }: { project: Project; index: number; wide: boolean; madeWith?: string }) {
  return (
    <a
      href={project.href}
      {...(project.external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`glass card-hover group flex flex-col p-7 ${wide ? "md:col-span-2" : ""}`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{project.kind}</span>
        <span className="font-mono text-[11px] text-muted/60">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-5 text-2xl text-ice">{project.name}</h3>
      {madeWith && (
        <span className="mt-2 inline-flex items-center gap-1.5 self-start rounded-full bg-[#fafafa] py-1 pl-1.5 pr-3 text-[11px] font-semibold text-[#25292d]">
          <Image src="/img/devtecia/devtecia-simbolo-grafito.svg" alt="" width={16} height={16} unoptimized className="size-4" />
          {madeWith}
        </span>
      )}
      <p className="mt-2 leading-relaxed text-mist">{project.summary}</p>
      <ul className={`mt-5 grid gap-2.5 ${wide ? "md:grid-cols-3" : ""}`}>
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-blue" />
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-panel-2 px-2 py-1 text-[11px] text-frost">{tag}</span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-mist transition group-hover:text-white">
          {project.external && <GlobeIcon width={13} height={13} />} {project.linkLabel}
          <ArrowIcon width={12} height={12} className="transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}
