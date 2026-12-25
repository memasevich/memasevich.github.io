/* oxlint-disable next/no-img-element -- Local static project artwork is already sized and optimized for export. */
import Link from 'next/link';
import {
  Code2,
  ExternalLink,
  Gamepad2,
  Languages,
  Mail,
  Send,
  Terminal,
  Zap,
} from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { MobileNav } from './mobile-nav';
import { AtlasArt } from './atlas-art';
import { WorkGallerySlider, type GallerySlide } from './work-gallery-slider';
import { GithubActivity, GithubMark } from './github-activity';
import { GoogleAiShowcase, type ShowcaseData } from './google-ai-showcase';

type Accent = 'lime' | 'coral' | 'violet';

type WorkItem = {
  title: string;
  summary: string;
  type: string;
  role: string;
  task: string;
  done: string;
  status: string;
  href?: string;
  linkLabel?: string;
  accent: Accent;
  featured?: boolean;
  highlightMetric?: string;
  tags?: string[];
  gallery?: GallerySlide[];
};

export type LocalizationLink = {
  label: string;
  href: string;
  badge?: string;
};

type Localization = {
  title: string;
  area: string;
  description: string;
  status: string;
  note: string;
  image: string;
  imageAlt: string;
  href?: string;
  tags?: string[];
  highlights?: string[];
  links?: LocalizationLink[];
};

export type JobExperience = {
  period: string;
  company: string;
  location?: string;
  role: string;
  desc: string;
  scale?: string;
  highlights?: string[];
  stack?: string[];
};

export type EducationItem = {
  year: string;
  institution: string;
  degree: string;
  honors?: string;
  details?: string[];
};

export type InfraMetric = {
  value: string;
  label: string;
  desc: string;
};

export type SiteContent = {
  locale: 'ru' | 'en';
  nav: {
    works: string;
    about: string;
    resume: string;
    games: string;
    contact: string;
  };
  identity: string;
  heroTitle: string;
  heroLead: string;
  primaryCta: string;
  toolsTitle: string;
  toolsIntro: string;
  tools: WorkItem[];
  localizationTitle: string;
  localizationIntro: string;
  showcase?: ShowcaseData;
  localizations: Localization[];
  aboutTitle: string;
  aboutText: string[];
  favoriteGamesTitle: string;
  favoriteGamesIntro: string;
  favoriteGames: {
    title: string;
    desc: string;
    img: string;
    playtime: string;
  }[];
  infraMetricsTitle?: string;
  infraMetrics?: InfraMetric[];
  techStackTitle: string;
  techStack: { category: string; items: string[] }[];
  experienceTitle: string;
  experience: JobExperience[];
  educationTitle?: string;
  education?: EducationItem[];
  contactEyebrow: string;
  contactTitle: string;
  contactText: string;
  contactActions: { label: string; href: string }[];
  footer: string;
};

function StatusMark({ accent = 'lime' }: { accent?: Accent }) {
  return <span className={`status-mark status-${accent}`} aria-hidden="true" />;
}

function WorkCard({
  item,
  index,
  locale,
}: {
  item: WorkItem;
  index: number;
  locale: 'ru' | 'en';
}) {
  const ru = locale === 'ru';

  return (
    <article
      className={`work-card work-${item.accent}${item.featured ? ' work-card-featured' : ''}`}
    >
      <img className="atlas-tile" src={index===2?"/atlas/tile-7.png":index===1?"/atlas/tile-1.png":"/atlas/relay.webp"} width="480" height="220" alt="" loading="lazy" /><header className="work-card-head">
        <div className="work-head-left">
          <span>T / 00{index + 1}</span>
          <span className="work-badge">{item.type}</span>
        </div>
        {item.highlightMetric && (
          <div className="work-metric-pill">
            <Zap size={12} aria-hidden="true" />
            <span>{ru ? "Сводка проекта" : "Project overview"}</span>
          </div>
        )}
      </header>
      <div className="work-card-title">
        <StatusMark accent={item.accent} />
        <h3>{["TSD Guard","WMS Barcode Engine","Gnomoria Optimizer"][index] || item.title}</h3>
      </div>
      <p className="atlas-card-teaser">{item.summary}</p><details className="atlas-details"><summary>{ru ? "Подробнее о проекте" : "Project details"}</summary><h4 className="atlas-original-title">{item.title}</h4><dl className="work-facts">
        <div>
          <dt>{ru ? 'РОЛЬ' : 'ROLE'}</dt>
          <dd>{item.role}</dd>
        </div>
        <div>
          <dt>{ru ? 'ЗАДАЧА' : 'TASK'}</dt>
          <dd>{item.task}</dd>
        </div>
        <div>
          <dt>{ru ? 'СДЕЛАНО' : 'DONE'}</dt>
          <dd>{item.done}</dd>
        </div>
        <div>
          <dt>{ru ? 'СТАТУС' : 'STATUS'}</dt>
          <dd className="work-status">{item.status}</dd>
        </div>
      </dl>
      {item.tags && item.tags.length > 0 && (
        <div
          className="work-tags"
          aria-label={ru ? 'Стек технологий' : 'Technology stack'}
        >
          {item.tags.map((tag) => (
            <span className="work-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      {item.gallery && item.gallery.length > 0 && (
        <WorkGallerySlider items={item.gallery} locale={locale} />
      )}
      </details>
      {item.href ? (
        <a
          className="work-link"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.linkLabel ?? (item.type.includes('INTERNAL') ? ru ? 'Профиль GitHub' : 'GitHub Profile' : ru ? 'Репозиторий' : 'Repository')}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      ) : (
        <span className="work-todo">
          {ru
            ? 'Закрытый модуль / Приватный доступ'
            : 'Internal module / Private access'}
        </span>
      )}
    </article>
  );
}

function SectionHead({
  index,
  command,
  title,
  intro,
  icon,
}: {
  index: string;
  command: string;
  title: string;
  intro: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow section-command">
          <span>{index}</span>
          {command}
        </div>
        <h2>
          {icon}
          {title}
        </h2>
      </div>
      <p>{intro}</p>
    </div>
  );
}

export default function SitePage({
  content,
  locale,
}: {
  content: SiteContent;
  locale: 'ru' | 'en';
}) {
  const ru = locale === 'ru';
  const [heroName, ...heroRole] = content.heroTitle.split('\n');
  const storyLabels = ru
    ? ['СТАРТ', 'ПЕРВЫЕ СЕРВЕРЫ', 'ПУТЬ', 'DEVOPS', 'СЕЙЧАС']
    : ['START', 'FIRST SERVERS', 'THE PATH', 'DEVOPS', 'NOW'];
  const contactChannels = [
    {
      key: 'telegram',
      name: 'TELEGRAM',
      handle: '@memasev1ch',
      desc: ru
        ? 'Оперативная связь, предложения и быстрые вопросы'
        : 'Direct messages, inquiries, and fast response',
      badge: ru ? 'ОСНОВНОЙ КАНАЛ' : 'PRIMARY CHANNEL',
      actionText: ru ? 'Написать в Telegram' : 'Message on Telegram',
      href: 'https://t.me/memasev1ch',
      icon: <Send size={18} aria-hidden="true" />,
    },
    {
      key: 'email',
      name: 'EMAIL',
      handle: 'eganddn@gmail.com',
      desc: ru
        ? 'Официальные запросы, проектная документация и ТЗ'
        : 'Formal inquiries, documentation, and specs',
      badge: ru ? 'ПРЯМОЙ АДРЕС' : 'DIRECT EMAIL',
      actionText: ru ? 'Написать на почту' : 'Send an Email',
      href: 'mailto:eganddn@gmail.com',
      icon: <Mail size={18} aria-hidden="true" />,
    },
    {
      key: 'github',
      name: 'GITHUB',
      handle: '@memasevich',
      desc: ru
        ? 'Открытые репозитории, баг-трекер и пул-реквесты'
        : 'Open-source code, issue tracker, pull requests',
      badge: ru ? 'РЕПОЗИТОРИИ' : 'REPOSITORIES',
      actionText: ru ? 'Открыть профиль' : 'Open GitHub Profile',
      href: 'https://github.com/memasevich',
      icon: <GithubMark />,
    },
    {
      key: 'boosty',
      name: 'BOOSTY',
      handle: '/memasevich',
      desc: ru
        ? 'Поддержка независимых игровых локализаций и утилит'
        : 'Support independent game localizations and tools',
      badge: ru ? 'ПОДДЕРЖКА' : 'SPONSOR',
      actionText: ru ? 'Поддержать автора' : 'Support on Boosty',
      href: 'https://boosty.to/memasevich',
      icon: <Zap size={18} aria-hidden="true" />,
    },
  ];
  return (
    <div className="site-shell atlas-shell" lang={locale}>
      <a className="atlas-skip" href="#works">{ru ? 'Перейти к проектам' : 'Skip to projects'}</a>
      <header className="container topbar">
        <Link
          className="wordmark"
          href={ru ? '/' : '/en'}
          aria-label="MEMASEVICH"
        >
<svg className="wordmark-mascot atlas-mark" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 26V13h4V8h4v5h4v4h4v-4h4V8h4v5h4v13h-5v-9h-3v4h-4v4h-4v-4h-4v-4H7v9z" fill="currentColor"/><path d="M2 4h5v2H2zm23 0h5v2h-5z" fill="currentColor" opacity=".5"/></svg>
          memasevich<b>.</b>
        </Link>
        <nav aria-label={ru ? 'Основная навигация' : 'Main navigation'}>
          <a className="nav-link" href="#works">
            <span>01/</span>
            {content.nav.works}
          </a>
          <a className="nav-link" href="#about">
            <span>02/</span>
            {content.nav.about}
          </a>
          <a className="nav-link" href="#resume">
            <span>03/</span>
            {content.nav.resume}
          </a>
          <a className="nav-link" href="#games">
            <span>04/</span>
            {content.nav.games}
          </a>
          <a className="nav-link" href="#contact">
            <span>05/</span>
            {content.nav.contact}
          </a>
          <span
            className="locale-switch"
            aria-label={ru ? 'Язык сайта' : 'Site language'}
          >
            <Link className={ru ? 'active' : ''} href="/">
              RU
            </Link>
            <Link className={!ru ? 'active' : ''} href="/en">
              EN
            </Link>
          </span>
          <ThemeToggle locale={locale} />
        </nav>
        <MobileNav
          locale={locale}
          langLabel={ru ? 'Мобильная навигация' : 'Mobile navigation'}
          items={[
            { href: '#works', index: '01/', label: content.nav.works },
            { href: '#about', index: '02/', label: content.nav.about },
            { href: '#resume', index: '03/', label: content.nav.resume },
            { href: '#games', index: '04/', label: content.nav.games },
            { href: '#contact', index: '05/', label: content.nav.contact },
          ]}
        />
      </header>

      <main>
        <section className="container atlas-hero" aria-label={ru ? 'Главная' : 'Home'}>
          <div className="atlas-lead">
            <div className="atlas-kicker">{ru ? 'ЖУРНАЛ НЕЗАВИСИМОГО РАЗРАБОТЧИКА' : 'AN INDEPENDENT DEVELOPER’S JOURNAL'}</div>
            <h1>{ru ? 'Полевой' : 'Field'} <em>{ru ? 'атлас.' : 'atlas.'}</em></h1>
            <p className="atlas-name">{heroName} · {heroRole.join(' / ')}</p>
            <p className="atlas-intro">{content.heroLead}</p>
            <div className="atlas-actions">
              <a className="atlas-cta" href="#works">{ru ? 'Открыть каталог' : 'Explore the index'} <span aria-hidden="true">↓</span></a>
              <a className="atlas-quiet" href="https://github.com/memasevich" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
            <div className="atlas-folio">01 ─── {ru ? 'ЛИСТ / АРХИВ' : 'FOLIO / ARCHIVE'}</div>
          </div>
          <AtlasArt locale={locale}/>
        </section>

        <section className="container atlas-focus" aria-label={ru ? "Направления работы" : "Areas of work"}>
          <div><div className="atlas-kicker">{ru ? "ОТ ИДЕИ ДО РАБОТАЮЩЕЙ СИСТЕМЫ" : "FROM IDEA TO WORKING SYSTEM"}</div><h2>{ru ? "Делаю сложное понятным." : "Making complex things clear."}</h2><p>{ru ? "Инфраструктура, приложения и игровые локализации. Проекты, которые можно изучить, попробовать и обсудить." : "Infrastructure, apps, and game localizations. Projects you can explore, try, and discuss."}</p></div>
          <div className="atlas-focus-links"><a href="#engineering">01 / {ru ? "Приложения и инструменты" : "Apps and tools"} ↘</a><a href="#localizations">02 / {ru ? "Игровые локализации" : "Game localizations"} ↘</a><a href="#resume">03 / {ru ? "Опыт и навыки" : "Experience and skills"} ↘</a><span>Linux / Docker / C# / Go</span></div>
        </section>
        <section className="container works" id="works">
          <div className="atlas-index-top"><span className="atlas-kicker">{ru ? '01 / УКАЗАТЕЛЬ' : '01 / DIRECTORY'}</span><span>M / 001–{String(content.tools.length + content.localizations.length).padStart(3, "0")}</span></div>
          <div className="atlas-index-head"><h2>{ru ? 'Каталог работ' : 'Project index'}</h2><nav aria-label={ru ? 'Разделы каталога' : 'Index categories'} className="atlas-index-nav"><a href="#localizations">{content.localizationTitle} · {String(content.localizations.length).padStart(2,'0')}</a><a href="#engineering">{content.toolsTitle} · {String(content.tools.length).padStart(2,'0')}</a></nav></div>
          <div id="localizations" className="atlas-subheading"><span>{ru ? '01A / ЛОКАЛИЗАЦИИ' : '01A / LOCALIZATIONS'}</span><p>{content.localizationIntro}</p></div>
          <div className="localization-grid">
            {content.localizations.map((game, index) => (
              <article className="localization-card" key={game.title}>
                <img className="atlas-tile" alt="" src={index === 0 ? "/atlas/lexicon.webp" : `/atlas/tile-${index}.png`} width="480" height="220" loading="lazy" /><span className="localization-index">L / 00{index + 1}</span>
                <div className="localization-title">
                  <Languages size={18} aria-hidden="true" />
                  
                  <h3>{game.title}</h3>
                </div>
                <p className="atlas-card-teaser">{game.area}</p><details className="atlas-details"><summary>{ru ? "Подробнее о проекте" : "Project details"}</summary><figure className="localization-media"><img src={game.image} alt={game.imageAlt} width="640" height="480" loading="lazy" decoding="async"/></figure><dl>
                  <div>
                    <dt>{ru ? 'ОБЛАСТЬ' : 'AREA'}</dt>
                    <dd>{game.area}</dd>
                  </div>
                  <div>
                    <dt>{ru ? 'СТАТУС' : 'STATUS'}</dt>
                    <dd>{game.status}</dd>
                  </div>
                </dl>
                <p>{game.description}</p>

                {game.tags && game.tags.length > 0 && (
                  <div
                    className="localization-tags"
                    aria-label={ru ? 'Теги технологий' : 'Technology tags'}
                  >
                    {game.tags.map((tag) => (
                      <span className="localization-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {game.highlights && game.highlights.length > 0 && (
                  <div className="localization-highlights-box">
                    <span className="highlights-title">
                      {ru ? 'АРХИТЕКТУРА И ДЕТАЛИ' : 'ARCHITECTURE & DETAILS'}
                    </span>
                    <ul className="localization-highlights">
                      {game.highlights.map((hl) => (
                        <li key={hl}>
                          <span className="hl-bullet" aria-hidden="true">
                            &gt;
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <small>{game.note}</small></details>

                <div className="localization-links-row">
                  {game.links && game.links.length > 0 ? (
                    game.links.map((link) => (
                      <a
                        key={link.label}
                        className="localization-link-btn"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{link.label}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    ))
                  ) : game.href ? (
                    <a
                      className="localization-link"
                      href={game.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {ru ? 'Открыть репозиторий' : 'Open repository'}{' '}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <div id="engineering" className="atlas-subheading">
          <SectionHead
            index="01A"
            command="ls /work/applied"
            title={content.toolsTitle}
            intro={content.toolsIntro}
            icon={<Code2 aria-hidden="true" />}
          />
          </div><div className="work-grid">
            {content.tools.map((item, index) => (
              <WorkCard
                item={item}
                index={index}
                locale={locale}
                key={item.title}
              />
            ))}
          </div>

                    {content.showcase && (
            <details className="atlas-details atlas-public-search"><summary>{ru ? "Проекты в поиске Google" : "Projects in Google Search"}</summary><div className="showcase-container"><GoogleAiShowcase data={content.showcase} locale={locale} /></div></details>
          )}

        </section>

        <section className="container about" id="about">
          <div className="about-label">
            <div className="eyebrow section-command">
              <span>02</span>
              {content.nav.about}
            </div>
            <figure className="portrait-card">
              <img
                src="/portrait/memasevich-workspace.webp"
                alt={
                  ru
                    ? 'Memasevich за рабочим местом'
                    : 'Memasevich at the workspace'
                }
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>MEMASEVICH</span>
                <small>WORKSPACE / 2025</small>
              </figcaption>
            </figure>
          </div>
          <div className="about-copy">
            <h2>{ru ? "За терминалом" : "At the terminal"}</h2>
            <p className="about-intro">{content.aboutText[0]}</p><details className="atlas-details atlas-personal-story"><summary>{ru ? "Подробнее о моём пути" : "More about my journey"}</summary><div className="about-story">
              {content.aboutText.slice(1).map((paragraph, index) => (
                <p key={paragraph}>
                  <span className="story-index">
                    0{index + 2} / {storyLabels[index + 1]}
                  </span>
                  <span>{paragraph}</span>
                </p>
              ))}
            </div></details>
            <span className="about-sign">
              MEMASEVICH / INDEPENDENT / SYSTEMS
            </span>
          </div>
          <dl className="about-spec">
            <div>
              <dt>PUBLIC_ROLE</dt>
              <dd>SYSADMIN / DEVOPS / SOFTWARE ENGINEER</dd>
            </div>
            <div>
              <dt>WORK_MODE</dt>
              <dd>INDEPENDENT</dd>
            </div>
            <div>
              <dt>FAV_GAMES</dt>
              <dd>RIMWORLD / SATISFACTORY / GNOMORIA / MELVOR IDLE</dd>
            </div>
            <div>
              <dt>VALUES</dt>
              <dd>RELIABILITY / CLARITY / SUPPORT</dd>
            </div>
          </dl>
        </section>

        <section className="container atlas-repository" aria-label={ru ? "GitHub" : "GitHub"}><details className="atlas-details"><summary>{ru ? "Активность и публичные материалы / GitHub" : "Activity and public materials / GitHub"}</summary><p className="atlas-demo-note">{ru ? "Иллюстративная интерактивная схема. Это не текущая статистика GitHub." : "An illustrative interactive diagram, not current GitHub statistics."}</p><GithubActivity locale={locale}/></details><a className="atlas-quiet" href="https://github.com/memasevich" target="_blank" rel="noopener noreferrer">{ru ? "Фактическая активность и репозитории на GitHub" : "Actual GitHub activity and repositories"} ↗</a></section>

        <section
          className="container cv-section"
          id="resume"
          aria-label={ru ? 'Резюме и опыт' : 'Resume and experience'}
        >
          {/* Панель ключевых метрик инфраструктурного опыта */}
          {content.infraMetrics && content.infraMetrics.length > 0 && (
            <div className="cv-metrics-panel">
              <div className="cv-metrics-header">
                <span className="eyebrow section-command">
                  <span>03</span>{' '}
                  {content.infraMetricsTitle ||
                    (ru
                      ? 'МАСШТАБ СИСТЕМ И ИНФРАСТРУКТУРЫ'
                      : 'SYSTEM & INFRASTRUCTURE SCALE')}
                </span>
                <span className="cv-metrics-status">
                  <StatusMark accent="lime" />
                  <span>{ru ? "ОПЫТ И МАСШТАБ" : "EXPERIENCE & SCALE"}</span>
                </span>
              </div>
              <div className="cv-metrics-grid">
                {content.infraMetrics.map((metric) => (
                  <div className="cv-metric-card" key={metric.label}>
                    <span className="cv-metric-value">{metric.value}</span>
                    <span className="cv-metric-label">{metric.label}</span>
                    <p className="cv-metric-desc">{metric.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="cv-grid">
            <div className="experience-log">
              <div className="cv-heading">
                <span className="eyebrow">RESUME / 03A</span>
                <h2>{ru ? "Опыт работы" : "Experience"}</h2><a className="atlas-quiet atlas-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">{ru ? "Резюме PDF ↗" : "Résumé PDF ↗"}</a>
              </div>
              <div className="exp-timeline">
                {content.experience.map((job, idx) => (
                  <article
                    className={`exp-node ${idx === 0 ? 'exp-node-current' : ''}`}
                    key={idx}
                  >
                    <div className="exp-meta">
                      <span className="exp-period">{job.period}</span>
                      <b className="exp-company">{job.company}</b>
                      {job.location && (
                        <span className="exp-location">{job.location}</span>
                      )}
                    </div>
                    <div className="exp-content">
                      <div className="exp-header-row">
                        <h3>{job.role}</h3>
                        {job.scale && (
                          <span className="exp-scale-badge">{job.scale}</span>
                        )}
                      </div>
                      <p className="exp-desc">{job.desc}</p>

                      {job.highlights && job.highlights.length > 0 && (
                        <ul className="exp-highlights">
                          {job.highlights.map((hl, hIdx) => (
                            <li key={hIdx}>
                              <span className="hl-bullet" aria-hidden="true">
                                &gt;
                              </span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {job.stack && job.stack.length > 0 && (
                        <div
                          className="exp-stack-tags"
                          aria-label={ru ? 'Стек технологий' : 'Technologies'}
                        >
                          {job.stack.map((tech) => (
                            <span className="exp-stack-tag" key={tech}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="cv-sidebar">
              <div className="cv-heading">
                <span className="eyebrow">RESUME / 03B</span>
                <h2>{ru ? "Технологии" : "Technology stack"}</h2>
              </div>
              <div className="stack-grid">
                {content.techStack.map((stack) => (
                  <div className="stack-group" key={stack.category}>
                    <h4>{stack.category}</h4>
                    <ul>
                      {stack.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Блок образования и квалификации */}
              {content.education && content.education.length > 0 && (
                <div className="cv-education-section">
                  <div className="cv-heading cv-heading-sub">
                    <span className="eyebrow">RESUME / 03C</span>
                    <h2>
                      {content.educationTitle ||
                        (ru
                          ? 'ОБРАЗОВАНИЕ И КВАЛИФИКАЦИЯ'
                          : 'EDUCATION & QUALIFICATION')}
                    </h2>
                  </div>
                  <div className="education-cards">
                    {content.education.map((edu, eIdx) => (
                      <div className="education-card" key={eIdx}>
                        <div className="education-head">
                          <span className="education-year">{edu.year}</span>
                          {edu.honors && (
                            <span className="education-honors-badge">
                              {edu.honors}
                            </span>
                          )}
                        </div>
                        <h4 className="education-inst">{edu.institution}</h4>
                        <p className="education-degree">{edu.degree}</p>
                        {edu.details && edu.details.length > 0 && (
                          <ul className="education-details">
                            {edu.details.map((item, dIdx) => (
                              <li key={dIdx}>
                                <span className="hl-bullet" aria-hidden="true">
                                  &gt;
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>

        <section
          className="container games-section"
          id="games"
          aria-label={ru ? 'Инженерные игры' : 'Engineering Games'}
        >
          <SectionHead
            index="04"
            command="ls /games/engineering"
            title={ru ? "Миры и симуляции" : "Worlds & simulations"}
            intro={content.favoriteGamesIntro}
            icon={<Gamepad2 aria-hidden="true" />}
          />
          <div className="games-grid">
            {content.favoriteGames.map((game, index) => (
              <article className="game-card" key={game.title}>
                <span className="game-index">GAME_0{index + 1}</span>
                <figure className="game-media">
                  <img
                    src={game.img}
                    alt={game.title}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="game-info">
                  <h3>
                    {game.title}{' '}
                    <span className="game-playtime">{game.playtime}</span>
                  </h3>
                  <p>{game.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container">
            <div className="contact-terminal">
              <div className="contact-prompt">
                <span>{ru ? "ПОЛЕВОЙ АТЛАС" : "FIELD ATLAS"}</span> / CONNECT
              </div>
              <div className="contact-status-meta">
                <span className="status-mark status-lime" />
                <span>{ru ? "КАНАЛЫ СВЯЗИ" : "CONTACT CHANNELS"}</span>
              </div>
            </div>

            <div className="contact-top contact-top-split">
              <div className="contact-info">
                <div className="eyebrow section-command">
                  <span>05</span> {content.contactEyebrow}
                </div>
                <h2 className="contact-title">{content.contactTitle}</h2>
                <p className="contact-desc">{content.contactText}</p>

                <div className="contact-availability-box">
                  <div className="avail-header">
                    <span className="status-mark status-lime" />
                    <span>
                      {ru ? 'СОТРУДНИЧЕСТВО' : 'COLLABORATION'}
                    </span>
                  </div>
                  <p className="avail-desc">
                    {ru
                      ? 'Рассматриваю интересные инженерные задачи, проекты по автоматизации и реверс-инжинирингу.'
                      : 'Open to high-impact infrastructure, automation, and reverse engineering challenges.'}
                  </p>
                </div>
              </div>

              <div className="contact-brand-column">
                <figure className="atlas-radio"><img src="/atlas/relay.webp" alt="" width="960" height="540" loading="lazy"/><figcaption>{ru ? "FIG. 03 / КАНАЛ СВЯЗИ" : "FIG. 03 / RELAY"}</figcaption></figure>
              </div>
            </div>

            <div className="contact-bento-grid">
              {contactChannels.map((channel) => (
                <a
                  key={channel.key}
                  href={channel.href}
                  target={
                    channel.href.startsWith('http') ? '_blank' : undefined
                  }
                  rel={
                    channel.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className={`contact-card contact-card-${channel.key}`}
                >
                  <div className="contact-card-top">
                    <div className="contact-card-icon">{channel.icon}</div>
                    <span className="contact-card-badge">{channel.badge}</span>
                  </div>
                  <div className="contact-card-body">
                    <div className="contact-card-name-row">
                      <span className="contact-card-name">{channel.name}</span>
                      <span className="contact-card-handle">
                        {channel.handle}
                      </span>
                    </div>
                    <p className="contact-card-desc">{channel.desc}</p>
                  </div>
                  <div className="contact-card-footer">
                    <span>{channel.actionText}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>© 2026 MEMASEVICH</span>
        <span>{content.footer}</span>
        <span className="footer-status">
          <StatusMark />
          FIELD ARCHIVE
        </span>
      </footer>
    </div>
  );
}
