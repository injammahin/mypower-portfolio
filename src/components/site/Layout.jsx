import { MailIcon, MapPinIcon, MenuIcon, MoonIcon, PhoneIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Assistant } from "./Assistant";
import { Logo } from "./Logo";
import { Ask } from "./parts";
import { Button } from "@/components/ui/button";
import { Dialog, SheetContent } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { groups } from "@/data/products";
import { company, menu, wa, whatsappIcon } from "@/data/site";
import { useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

function LangSwitch({ className }) {
  const { lang, setLang } = useSite();
  return (
    <div role="group" aria-label="Language / ভাষা" className={cn("flex border border-white/20 text-xs", className)}>
      {[
        ["bn", "বাংলা"],
        ["en", "English"],
      ].map(([k, label]) => (
        <button key={k} type="button" lang={k} aria-pressed={lang === k} onClick={() => setLang(k)} className={cn("h-8 px-2.5 transition-colors", lang === k ? "bg-white text-[#0a1b2e]" : "text-white/75 hover:text-white")}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { t, pick, theme, setTheme } = useSite();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const run = () => setSolid(window.scrollY > 24);
    run();
    window.addEventListener("scroll", run, { passive: true });
    return () => window.removeEventListener("scroll", run);
  }, []);
  const night = theme === "dark";
  return (
    <header className={cn("dark no-print fixed inset-x-0 top-0 z-50 border-b text-foreground transition-colors duration-500", solid ? "border-white/8 bg-[#060c13]" : "border-transparent")}>
      <div className="wrap flex h-[4.5rem] items-center gap-2 lg:h-[5.25rem]">
        <Link to="/" aria-label={t("MyPower home", "মাই পাওয়ার হোম")} className="mr-auto">
          <Logo />
        </Link>
        <nav className="mr-3 hidden items-center xl:flex" aria-label={t("Main", "প্রধান")}>
          {menu.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => cn("px-3 py-2 text-[0.95rem] text-white/75 transition-colors hover:text-white", isActive && "text-white underline decoration-teal underline-offset-8")}>
              {pick(label)}
            </NavLink>
          ))}
        </nav>
        <LangSwitch className="hidden sm:flex" />
        <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label={night ? t("Light theme", "লাইট থিম") : t("Dark theme", "ডার্ক থিম")} onClick={() => setTheme(night ? "light" : "dark")}>
          <Icon icon={night ? SunIcon : MoonIcon} className="text-lg" />
        </Button>
        <Ask size="default" className="hidden sm:inline-flex" />
        <Button variant="ghost" size="icon" className="-mr-2 xl:hidden" aria-label={t("Open menu", "মেনু খুলুন")} onClick={() => setOpen(true)}>
          <Icon icon={MenuIcon} className="text-2xl" />
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <SheetContent title={t("Menu", "মেনু")} className="dark w-full bg-[#0a1621] sm:w-[26rem]">
          <nav className="grow overflow-y-auto px-6 py-4">
            {[["/", { en: "Home", bn: "হোম" }], ...menu].map(([to, label]) => (
              <NavLink key={to} to={to} end onClick={() => setOpen(false)} className={({ isActive }) => cn("block border-b border-white/10 py-4 text-2xl", isActive ? "text-teal" : "text-foreground")}>
                {pick(label)}
              </NavLink>
            ))}
          </nav>
          <div className="grid gap-3 border-t border-white/10 p-6">
            <div className="flex items-center justify-between">
              <LangSwitch />
              <Button variant="ghost" onClick={() => setTheme(night ? "light" : "dark")}>
                <Icon icon={night ? SunIcon : MoonIcon} />
                {night ? t("Light", "লাইট") : t("Dark", "ডার্ক")}
              </Button>
            </div>
            <Ask onClick={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Dialog>
    </header>
  );
}

function Footer() {
  const { t, pick } = useSite();
  const link = "transition-colors hover:text-teal";
  const contact = [
    [PhoneIcon, company.phone, `tel:${company.phone}`],
    [whatsappIcon, "WhatsApp", wa()],
    [MailIcon, company.email, `mailto:${company.email}`],
    [MapPinIcon, pick(company.address), company.map],
  ];
  return (
    <footer className="dark no-print bg-[#060c13] text-foreground">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr] lg:py-24">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-7 text-2xl leading-snug lg:text-3xl">
            <span className="block">{t("Longer range.", "দীর্ঘ যাত্রা,")}</span>
            {t("Longer life.", "দীর্ঘ আয়ু।")}
          </p>
        </div>
        <nav aria-label={t("Batteries", "ব্যাটারি")}>
          <p className="mb-4 text-sm text-[#9fb1bf]">{t("Batteries", "ব্যাটারি")}</p>
          <ul className="grid gap-2.5">
            {batteries.map((p) => (
              <li key={p.slug}>
                <Link to={`/batteries/${p.slug}`} className={link}>{p.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/batteries#fit" className={link}>{t("Find your fit", "সঠিকটি খুঁজুন")}</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={t("Products", "পণ্য")}>
          <p className="mb-4 text-sm text-[#9fb1bf]">{t("Products", "পণ্য")}</p>
          <ul className="grid gap-2.5">
            {groups.slice(1).map((g) => (
              <li key={g.id}>
                <Link to={`/products?group=${g.id}`} className={link}>{pick(g.name)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t("Company", "প্রতিষ্ঠান")}>
          <p className="mb-4 text-sm text-[#9fb1bf]">{t("Company", "প্রতিষ্ঠান")}</p>
          <ul className="grid gap-2.5">
            {[...menu.slice(2), ["/query", { en: "Send a query", bn: "কোয়েরি পাঠান" }]].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className={link}>{pick(label)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="col-span-2 grid content-start gap-3.5 sm:col-span-1">
          {contact.map(([icon, text, href]) => (
            <li key={href}>
              <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} className={cn("flex gap-3.5", link)}>
                <Icon icon={icon} className="mt-1 w-5 shrink-0 text-[#9fb1bf]" />
                <span className="min-w-0 break-words">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-sm text-[#9fb1bf]">
          <span>© {new Date().getFullYear()} {t("MyPower Technology", "মাই পাওয়ার টেকনোলজি")}</span>
          <span>
            {t("Developed by", "ডেভেলপ করেছে")}{" "}
            <a href="https://nexolioit.com/" target="_blank" rel="noopener" className={cn("font-medium text-foreground", link)}>NexolioIT</a>
          </span>
          <span>
            {t("Easy-bike photo:", "ইজি বাইকের ছবি:")}{" "}
            <a href="https://commons.wikimedia.org/w/index.php?curid=33437871" target="_blank" rel="noopener" className={link}>Biswarup Ganguly</a>,{" "}
            <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener" className={link}>CC BY 3.0</a>
            {". "}
            {t("Power bank photo:", "পাওয়ার ব্যাংকের ছবি:")}{" "}
            <a href="https://www.flickr.com/photos/123670378@N02/14110619209" target="_blank" rel="noopener" className={link}>androidPT.Oficial</a>,{" "}
            <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener" className={link}>CC BY 2.0</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

/** A new page starts at its top. A link with a # goes to that part once the page is drawn. */
function useStart() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
      if (el || ++tries > 30) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, [pathname, hash]);
}

/** The assistant and WhatsApp, always within reach. Product pages have a bar along the bottom on phones, so the buttons sit above it. */
function Floating() {
  const { t } = useSite();
  const { pathname } = useLocation();
  if (pathname === "/query") return null; // this page has its own WhatsApp button and summary in that corner
  const bar = /^\/(batteries|products)\/./.test(pathname);
  return (
    <div className={cn("no-print fixed right-4 z-40 grid gap-3 sm:right-6", bar ? "bottom-24 lg:bottom-6" : "bottom-4 sm:bottom-6")}>
      <Assistant />
      <a href={wa()} target="_blank" rel="noopener" aria-label={t("Chat on WhatsApp", "হোয়াটসঅ্যাপে কথা বলুন")} className="grid size-12 place-items-center rounded-full bg-[#128c4a] text-2xl text-white shadow-md transition-colors hover:bg-[#0f7a41] sm:size-14">
        <Icon icon={whatsappIcon} />
      </a>
    </div>
  );
}

export function Layout({ children }) {
  const { t } = useSite();
  useStart();
  return (
    <>
      <a href="#main" className="fixed left-3 top-3 z-[90] -translate-y-20 bg-background px-4 py-2 focus:translate-y-0">{t("Skip to content", "মূল লেখায় যান")}</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Floating />
    </>
  );
}
