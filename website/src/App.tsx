import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  AtSign,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";

type Language = "en" | "zh";

function getLanguageFromPathname(pathname: string): Language | null {
  const firstPathSegment = pathname.split("/").filter(Boolean)[0];
  return firstPathSegment === "en" || firstPathSegment === "zh"
    ? firstPathSegment
    : null;
}

const copy = {
  en: {
    pageTitle: "Sara — Personal AI companion",
    home: "Home",
    changelog: "Changelog",
    community: "Community",
    downloads: "Downloads",
    getApp: "Get App",
    brandDescription: [
      "A close companion for your desktop.",
      "An AI that keeps every conversation on your machine—where it belongs.",
    ],
    versions: [
      "Sara v1.1.1+27",
      "Sara v1.1.2+11",
      "Sara v1.1.3+9",
      "Sara v1.1.4+16",
      "Sara v1.1.5+8",
    ],
    more: "More...",
    legal: "Legal & Security",
    legalLinks: ["Privacy Policy", "Terms of Use", "License"],
    copyright: "All rights reserved.",
    license: "PolyForm Noncommercial License 1.0.0",
  },
  zh: {
    pageTitle: "Sara — 个人 AI 伙伴",
    home: "首页",
    changelog: "更新日志",
    community: "社区",
    downloads: "下载",
    getApp: "获取应用",
    brandDescription: [
      "桌面上的贴心伙伴。",
      "AI 会将每一次对话都留在你的设备上——这才是它们该在的地方。",
    ],
    versions: [
      "Sara v1.1.1+27",
      "Sara v1.1.2+11",
      "Sara v1.1.3+9",
      "Sara v1.1.4+16",
      "Sara v1.1.5+8",
    ],
    more: "更多...",
    legal: "法律与安全",
    legalLinks: ["隐私政策", "使用条款", "许可证"],
    copyright: "版权所有。",
    license: "PolyForm 非商业许可证 1.0.0",
  },
} as const;

const homeCopy = {
  en: {
    heroTitle: "A little more clarity, whenever you need it.",
    heroDescription:
      "A calm place to pause, put your thoughts into words, and see what comes next—with Sara by your side on the Linux desktop.",
    download: "Download for Linux",
    viewGitHub: "View on GitHub",
  },
  zh: {
    heroTitle: "为思绪留一点空间，让方向更清晰。",
    heroDescription:
      "当你想停下来整理思绪、理清问题，Sara 会在 Linux 桌面上陪你慢慢找到下一步。",
    download: "下载 Linux 版",
    viewGitHub: "在 GitHub 上查看",
  },
} as const;

const repository = "https://github.com/neveerlabs/Sara";
const releaseList = `${repository}/releases`;
const latestRelease = `${releaseList}/latest`;
const licenseUrl = `${repository}/blob/main/LICENSE`;

const versionTags = [
  "v1.1.1",
  "v1.1.2",
  "v1.1.3",
  "v1.1.4",
  "v1.1.5",
];

const contacts = [
  {
    label: "Email",
    href: "mailto:neverlabs4@gmail.com",
    Icon: Mail,
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@neveerlabs",
    Icon: AtSign,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/neveerlabs/",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/neverlabs/",
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/neveerlabs/",
    Icon: Github,
  },
];

function Brand({ href }: { href: string }) {
  return (
    <a className="brand" href={href} aria-label="Sara home">
      <img className="brand-logo" src="/images/badge.png" alt="Sara" />
    </a>
  );
}

function HomeSections({
  language,
}: {
  language: Language;
}) {
  const text = homeCopy[language];

  return (
    <div className="home-content w-full bg-[#faf9f8]">
      <section
        aria-labelledby="hero-title"
        className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-4xl -translate-y-8 flex-col items-center justify-center px-5 py-10 text-center md:min-h-[calc(100vh-95px)] md:-translate-y-10 md:px-8 md:py-24"
      >
        <h1
          id="hero-title"
          className="max-w-4xl text-4xl font-bold tracking-tight text-[#22242b] md:text-6xl"
        >
          {text.heroTitle}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#9a9ba0] md:mt-6 md:text-xl">
          {text.heroDescription}
        </p>
        <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row md:mt-8">
          <a
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4774ed] px-6 py-3 font-medium text-white transition hover:bg-[#3560d9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4774ed] sm:w-auto"
            href={latestRelease}
          >
            <Terminal size={20} strokeWidth={1.5} />
            {text.download}
          </a>
          <a
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#e6e5e3] bg-white px-6 py-3 font-medium text-[#22242b] transition hover:bg-[#faf9f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4774ed] sm:w-auto"
            href={repository}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={20} strokeWidth={1.5} />
            {text.viewGitHub}
          </a>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(
    () => getLanguageFromPathname(window.location.pathname) ?? "en",
  );
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const text = copy[language];
  const isChinese = language === "zh";

  useEffect(() => {
    document.title = text.pageTitle;
  }, [text.pageTitle]);

  useEffect(() => {
    const syncLanguageFromUrl = () => {
      const pathLanguage = getLanguageFromPathname(window.location.pathname);
      const nextLanguage = pathLanguage ?? "en";

      setLanguage(nextLanguage);

      const canonicalPath = `/${nextLanguage}/`;
      if (window.location.pathname !== canonicalPath) {
        window.history.replaceState(
          null,
          "",
          `${canonicalPath}${window.location.search}${window.location.hash}`,
        );
      }
    };

    syncLanguageFromUrl();
    window.addEventListener("popstate", syncLanguageFromUrl);
    return () => window.removeEventListener("popstate", syncLanguageFromUrl);
  }, []);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 8) {
        setIsHeaderVisible(true);
      } else if (currentScrollY < previousScrollY) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > previousScrollY) {
        setIsHeaderVisible(false);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLanguage = (nextLanguage: Language) => {
    window.history.pushState(
      null,
      "",
      `/${nextLanguage}/${window.location.search}${window.location.hash}`,
    );
    setLanguage(nextLanguage);
  };

  const homeUrl = `/${language}/`;

  return (
    <main
      className={isChinese ? "page page-zh" : "page"}
      lang={isChinese ? "zh-CN" : "en"}
    >
      <header
        className={isHeaderVisible ? "topbar" : "topbar topbar-hidden"}
        aria-hidden={!isHeaderVisible}
      >
        <Brand href={homeUrl} />
        <nav className="main-nav" aria-label={isChinese ? "主导航" : "Main navigation"}>
          <a href={homeUrl}>{text.home}</a>
          <a href="#changelog">{text.changelog}</a>
          <a href={`${repository}/discussions`}>{text.community}</a>
          <a href={releaseList}>{text.downloads}</a>
        </nav>
        <div className="topbar-actions">
          <a className="get-app" href={latestRelease}>
            {text.getApp}
            <ArrowUpRight size={17} strokeWidth={1.7} />
          </a>
          <div className="language-switch" role="group" aria-label="Language">
            <button
              className={isChinese ? "language-option active" : "language-option"}
              type="button"
              onClick={() => changeLanguage("zh")}
              aria-pressed={isChinese}
            >
              中文
            </button>
            <button
              className={!isChinese ? "language-option active" : "language-option"}
              type="button"
              onClick={() => changeLanguage("en")}
              aria-pressed={!isChinese}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <HomeSections language={language} />

      <div className="section-rule home-footer-rule" />
      <footer className="site-footer">
        <div className="footer-grid">
          <section className="footer-brand" aria-label="Sara">
            <Brand href={homeUrl} />
            <div className="brand-description">
              {text.brandDescription.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <nav className="social-links" aria-label={isChinese ? "联系方式" : "Contact links"}>
              {contacts.map(({ label, href, Icon }) => (
                <a
                  href={href}
                  key={label}
                  aria-label={label}
                  title={label}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  rel={href.startsWith("https://") ? "noreferrer" : undefined}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </a>
              ))}
            </nav>
          </section>

          <nav className="footer-column changelog-column" id="changelog" aria-label={text.changelog}>
            <h2>{text.changelog}</h2>
            {text.versions.map((version, index) => (
              <a
                className="footer-link"
                href={`${repository}/releases/tag/${versionTags[index]}`}
                key={version}
                target="_blank"
                rel="noreferrer"
              >
                {version}
              </a>
            ))}
            <a className="footer-link" href={releaseList} target="_blank" rel="noreferrer">
              {text.more}
            </a>
          </nav>

          <nav className="footer-column legal-column" aria-label={text.legal}>
            <h2>{text.legal}</h2>
            {text.legalLinks.map((label, index) => {
              const href =
                index === 0 ? `${repository}#privacy` : licenseUrl;
              return (
                <a
                  className="footer-link"
                  href={href}
                  key={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Sara. {text.copyright}
          </span>
          <a href={licenseUrl} target="_blank" rel="noreferrer">
            {text.license}
          </a>
        </div>
      </footer>
    </main>
  );
}
