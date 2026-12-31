import { ArrowRightIcon, ChevronRightIcon, MessageSquareTextIcon, PhoneIcon } from "lucide-react";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { groups, products } from "@/data/products";
import { company, wa, whatsappIcon } from "@/data/site";
import { useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

const Model = lazy(() => import("./Battery3D"));

/** Loads the 3D code only when the pack is about to be seen. The photo stands in until then. */
export function Pack3D({ pack, className, ...props }) {
  const [ref, near] = useSeen("600px");
  return (
    <div ref={ref} className={cn("relative", className)}>
      {near && (
        <Suspense fallback={null}>
          <Model pack={pack} className="absolute! inset-0" {...props} />
        </Suspense>
      )}
    </div>
  );
}

export function useSeen(margin = "0px 0px -8% 0px") {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: margin },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen];
}

export function Reveal({ as: As = "div", wait = 0, className, style, ...props }) {
  const [ref, seen] = useSeen();
  return <As ref={ref} data-seen={seen} className={cn("reveal", className)} style={{ "--wait": `${wait}s`, ...style }} {...props} />;
}

/** Calls `fn` with how far the page has scrolled through an element: 0 when its top meets the top of the window, 1 at its end. */
export function useScroll(ref, fn) {
  const last = useRef(fn);
  last.current = fn;
  useEffect(() => {
    let frame;
    const run = () => {
      frame = null;
      const box = ref.current?.getBoundingClientRect();
      if (box) last.current(box, window.innerHeight);
    };
    const ask = () => (frame ??= requestAnimationFrame(run));
    run();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [ref]);
}

export const BatteryPhoto = ({ pack, className, sizes = "60vw", alt, ...props }) => (
  <img src={pack.photo.src} srcSet={pack.photo.srcSet} sizes={sizes} width="2416" height="942" alt={alt ?? `MyPower ${pack.name}`} className={cn("h-auto w-full", className)} {...props} />
);

export const More = ({ to, children, className }) => (
  <Link to={to} className={cn("group inline-flex items-center gap-2.5 border-b border-current pb-1 font-medium transition-colors hover:text-teal", className)}>
    {children}
    <Icon icon={ArrowRightIcon} className="transition-transform duration-300 group-hover:translate-x-1" />
  </Link>
);

/** Every "query" button. With a product it opens the query form with that product already chosen. */
export const Ask = ({ product, topic, extra, children, icon = true, ...props }) => {
  const { t } = useSite();
  const q = new URLSearchParams({ ...(topic && { topic }), ...(product && { product }), ...extra }).toString();
  return (
    <Button asChild size="lg" variant="accent" {...props}>
      <Link to={`/query${q ? `?${q}` : ""}`}>
        {icon && <Icon icon={MessageSquareTextIcon} />}
        {children ?? t("Send a query", "কোয়েরি পাঠান")}
      </Link>
    </Button>
  );
};
export const WhatsApp = ({ text, className, ...props }) => (
  <Button asChild size="lg" variant="outline" className={cn("bg-transparent", className)} {...props}>
    <a href={wa(text)} target="_blank" rel="noopener">
      <Icon icon={whatsappIcon} className="text-lg text-[#25a35a]" />
      WhatsApp
    </a>
  </Button>
);
export const onDark = "border-white/25 hover:border-white/50 hover:bg-white/10";

/** Fine lines behind dark sections, fading out from the light. */
export const Lines = ({ className }) => <div className={cn("grid-lines pointer-events-none absolute inset-0", className)} aria-hidden="true" />;

/** The dark opening of every inner page. `art` sits on the right on a large screen and below the words on a phone. */
export function PageHead({ title, text, crumb, art, actions, children, className }) {
  const { t } = useSite();
  return (
    <section className={cn("dark relative overflow-hidden bg-[#060c13] pb-14 pt-28 text-foreground lg:pb-20 lg:pt-40", className)}>
      <div className="stage-side absolute inset-0" aria-hidden="true" />
      <Lines />
      <div className="wrap relative">
        <div className={cn(art && "grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.1fr_1fr]")}>
          <div className="min-w-0">
            {crumb && (
              <nav aria-label={t("You are here", "আপনি এখানে")} className="rise mb-6 flex flex-wrap items-center gap-1.5 text-sm text-[#9fb1bf]">
                <Link to="/" className="transition-colors hover:text-foreground">{t("Home", "হোম")}</Link>
                <Icon icon={ChevronRightIcon} />
                <span>{crumb}</span>
              </nav>
            )}
            <h1 className="h-page rise max-w-[17ch]">{title}</h1>
            {text && (
              <p className="rise mt-5 max-w-[54ch] text-[#b4c3cf] lg:mt-7 lg:text-xl" style={{ "--wait": "0.12s" }}>
                {text}
              </p>
            )}
            {actions && <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--wait": "0.2s" }}>{actions}</div>}
          </div>
          {art && <div className="rise min-w-0" style={{ "--wait": "0.25s" }}>{art}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** A close-up cut from the battery photo. `x` and `y` choose the spot, `zoom` how near. */
export const CloseUp = ({ pack, x, y, zoom, className, label }) => (
  <span
    {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    className={cn("block bg-no-repeat", className)}
    style={{ backgroundImage: `url(${pack.photo.src})`, backgroundSize: `${zoom}% auto`, backgroundPosition: `${x}% ${y}%` }}
  />
);

export const IconCard = ({ icon, title, children, wait, className }) => (
  <Reveal wait={wait} className={cn("lift group relative overflow-hidden border bg-card p-6 lg:p-8", className)}>
    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-teal transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
    <span className="grid size-12 place-items-center border border-teal/30 bg-teal/10 text-2xl text-teal">
      <Icon icon={icon} />
    </span>
    <h3 className="mt-6 text-xl font-normal lg:mt-8 lg:text-2xl">{title}</h3>
    <div className="mt-2 text-muted-foreground">{children}</div>
  </Reveal>
);

/** The product groups as pictures: the batteries large, the rest around them. */
export function GroupTiles({ className }) {
  const { t, pick } = useSite();
  const big = batteries[2];
  const words = "absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white lg:p-7";
  const arrow = "grid size-10 shrink-0 place-items-center border border-white/30 transition-colors duration-500 group-hover:border-[#22bccf] group-hover:bg-[#22bccf] group-hover:text-[#04121c]";
  const count = (id) => {
    const n = products.filter((p) => p.group === id).length;
    return t(`${n} products`, `${n}টি পণ্য`);
  };
  return (
    <div className={cn("grid grid-cols-2 gap-3 lg:h-[44rem] lg:grid-cols-4 lg:grid-rows-2 lg:gap-4", className)}>
      {groups.map((g, i) => (
        <Reveal key={g.id} wait={i * 0.06} className={cn("min-w-0", i === 0 && "col-span-2 lg:row-span-2")}>
          <Link to={`/products?group=${g.id}`} className={cn("group relative block size-full overflow-hidden bg-[#0a1621]", i === 0 ? "aspect-[5/4] lg:aspect-auto" : "aspect-[3/4] sm:aspect-[4/3] lg:aspect-auto")}>
            {i === 0 ? (
              <span className="stage absolute inset-0 block">
                <Lines />
                <BatteryPhoto pack={big} alt="" sizes="(min-width: 1024px) 42rem, 92vw" loading="lazy" className="absolute left-1/2 top-[42%] w-[86%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 ease-out group-hover:scale-[1.05]" />
              </span>
            ) : (
              <img src={g.scene.src} srcSet={g.scene.srcSet} sizes="(min-width: 1024px) 22rem, 46vw" alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]" />
            )}
            <span className="shade absolute inset-0" />
            <span className={words}>
              <span className="min-w-0">
                <span className={cn("block leading-tight", i === 0 ? "text-2xl lg:text-4xl" : "text-lg lg:text-xl")}>{pick(g.name)}</span>
                <span className="mt-1.5 block text-sm text-white/75">{count(g.id)}</span>
              </span>
              <span className={cn(arrow, i > 0 && "max-sm:hidden")}>
                <Icon icon={ArrowRightIcon} />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export const Head = ({ title, text, className, children }) => (
  <Reveal className={cn("mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 lg:mb-14", className)}>
    <div>
      <h2 className="h-section max-w-[24ch]">{title}</h2>
      {text && <p className="mt-4 max-w-[58ch] text-muted-foreground lg:text-lg">{text}</p>}
    </div>
    {children}
  </Reveal>
);

/** The guarantee and the warranty as 50 marks, one for each month. */
export function Months() {
  const { t } = useSite();
  const [ref, seen] = useSeen();
  return (
    <div ref={ref}>
      <div className="flex h-28 items-end gap-[2px] sm:gap-1 lg:h-44" aria-hidden="true">
        {Array.from({ length: 50 }, (_, i) => (
          <span
            key={i}
            className={cn("grow origin-bottom transition-transform duration-700 ease-out", i < 30 ? "bg-[#f6c945]" : "bg-[#35bccb]", !seen && "scale-y-0")}
            style={{ height: i % 10 === 9 || i === 0 ? "100%" : "72%", transitionDelay: `${i * 22}ms` }}
          />
        ))}
      </div>
      <dl className="mt-5 grid grid-cols-[3fr_2fr] gap-1">
        {[
          ["30", t("months guarantee", "মাস গ্যারান্টি")],
          ["20", t("months warranty", "মাস ওয়ারেন্টি")],
        ].map(([n, text]) => (
          <div key={n} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-[#9fb1bf] sm:text-base">{text}</dt>
            <dd className="text-5xl tabular-nums tracking-tight lg:text-7xl">{n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The last thing on most pages. Choosing a voltage shows the packs that match and writes the message. */
export function CallBand() {
  const { t } = useSite();
  const [volts, setVolts] = useState(64);
  const choices = [
    [51.2, "51.2V"],
    [64, "64V"],
    [0, t("Not sure", "জানি না")],
  ];
  const text = volts
    ? t(`Hello MyPower, my easy-bike controller is ${volts}V. Which battery fits?`, `হ্যালো মাই পাওয়ার, আমার ইজি বাইকের কন্ট্রোলার ${volts}V। কোন ব্যাটারি লাগবে?`)
    : t("Hello MyPower, I am sending a photo of my controller label. Which battery fits?", "হ্যালো মাই পাওয়ার, কন্ট্রোলারের লেবেলের ছবি পাঠাচ্ছি। কোন ব্যাটারি লাগবে?");
  return (
    <section className="dark relative overflow-hidden border-b border-white/8 bg-[#060c13] text-foreground">
      <div className="call-glow absolute inset-0" aria-hidden="true" />
      <Lines />
      <svg viewBox="0 0 800 800" className="pointer-events-none absolute -left-52 top-1/2 w-[54rem] -translate-y-1/2 text-teal opacity-25" fill="none" stroke="currentColor" aria-hidden="true">
        {[150, 235, 320, 398].map((r, i) => (
          <circle key={r} cx="400" cy="400" r={r} strokeDasharray={i % 2 ? "2 14" : undefined} opacity={1 - i * 0.2} />
        ))}
      </svg>
      <div className="wrap relative grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20 lg:py-32">
        <Reveal className="min-w-0">
          <h2 className="h-section max-w-[18ch] lg:text-[clamp(2.5rem,1rem+3vw,4rem)]">{t("Tell us your voltage. We will find your pack.", "ভোল্টেজ জানান। সঠিক ব্যাটারি আমরা খুঁজে দেব।")}</h2>
          <p className="mt-5 max-w-[44ch] text-[#b4c3cf] lg:text-lg">{t("Not sure which one you have? A photo of the label on your motor controller is enough.", "কত ভোল্ট জানা নেই? মোটর কন্ট্রোলারের লেবেলের একটি ছবিই যথেষ্ট।")}</p>
          <a href={`tel:${company.phone}`} className="group mt-9 flex items-center gap-4 lg:gap-6">
            <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-[#22bccf] text-2xl text-[#04121c] lg:size-[4.5rem]">
              <span className="ring-out absolute inset-0 rounded-full border border-[#22bccf]" aria-hidden="true" />
              <Icon icon={PhoneIcon} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-[#9fb1bf]">{t("Call us", "কল করুন")}</span>
              <span className="block whitespace-nowrap text-[clamp(1.9rem,1rem+4vw,4rem)] tabular-nums leading-tight tracking-tight transition-colors group-hover:text-teal">{company.phone}</span>
            </span>
          </a>
        </Reveal>
        <Reveal wait={0.12} className="min-w-0 border border-white/12 bg-[#0c1926]/85 p-5 shadow-[0_40px_80px_-40px_#000] sm:p-8">
          <fieldset>
            <legend className="mb-3 text-[#b4c3cf]">{t("The voltage on your controller", "আপনার কন্ট্রোলারের ভোল্টেজ")}</legend>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {choices.map(([v, label]) => (
                <label key={v} className={cn("grid min-h-14 cursor-pointer place-items-center border px-2 text-center tabular-nums transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring sm:text-xl", v === volts ? "border-[#22bccf] bg-[#22bccf] text-[#04121c]" : "border-white/20 hover:border-white/50")}>
                  <input type="radio" name="call-volts" className="sr-only" checked={v === volts} onChange={() => setVolts(v)} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-5 grid min-h-[12.5rem] content-center" aria-live="polite">
            {volts ? (
              <ul key={volts} className="grid gap-2.5 duration-500 animate-in fade-in-0 slide-in-from-bottom-2">
                {batteries.filter((p) => p.volts === volts).map((p) => (
                  <li key={p.slug}>
                    <Link to={`/batteries/${p.slug}`} className="group flex items-center gap-4 border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-teal sm:gap-6 sm:p-4">
                      <BatteryPhoto pack={p} alt="" sizes="10rem" loading="lazy" className="w-20 shrink-0 sm:w-40" />
                      <span className="min-w-0 grow tabular-nums">
                        <span className="block sm:text-xl">{p.name}</span>
                        <span className="block whitespace-nowrap text-sm text-[#9fb1bf]">{p.kwh} kWh, {p.len} mm</span>
                      </span>
                      <Icon icon={ArrowRightIcon} className="text-xl text-[#9fb1bf] transition-[transform,color] group-hover:translate-x-1 group-hover:text-teal" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p key="0" className="text-lg leading-relaxed duration-500 animate-in fade-in-0">{t("Look for a sticker on the motor controller. Take a photo of it and send it on WhatsApp; we will read it for you.", "মোটর কন্ট্রোলারের গায়ে একটি স্টিকার থাকে। তার ছবি তুলে হোয়াটসঅ্যাপে পাঠান, আমরা দেখে জানাব।")}</p>
            )}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Button asChild size="lg" className="bg-[#128c4a] text-white hover:bg-[#0f7a41]">
              <a href={wa(text)} target="_blank" rel="noopener">
                <Icon icon={whatsappIcon} className="text-lg" />
                {t("Ask on WhatsApp", "হোয়াটসঅ্যাপে জানান")}
              </a>
            </Button>
            <Ask topic="fit" extra={volts ? { volts } : {}} variant="outline" className={cn("bg-transparent", onDark)} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** The closing band of the pages that are not only about batteries. */
export function AskBand({ title, text, product }) {
  const { t } = useSite();
  const back = groups.at(-1).scene;
  return (
    <section className="dark relative overflow-hidden border-b border-white/8 bg-[#0a1621] text-foreground">
      <img src={back.src} srcSet={back.srcSet} sizes="(min-width: 1024px) 50vw, 100vw" alt="" loading="lazy" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_40%] opacity-30 lg:w-1/2 lg:opacity-80" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a1621_30%,rgb(10_22_33/.4))] lg:bg-[linear-gradient(90deg,#0a1621_50%,transparent_85%)]" aria-hidden="true" />
      <Lines />
      <Reveal className="wrap relative py-20 lg:py-32">
        <h2 className="h-section max-w-[18ch]">{title ?? t("Need a price, or more than one piece?", "দাম জানতে চান, নাকি একাধিক পিস লাগবে?")}</h2>
        <p className="mt-5 max-w-[44ch] text-[#b4c3cf] lg:text-lg">{text ?? t("Choose the products, add the quantity and send it to us in one message.", "পণ্য বেছে নিন, পরিমাণ দিন, এক মেসেজেই পাঠিয়ে দিন।")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Ask product={product} />
          <WhatsApp text={t("Hello MyPower, I have a question about your products.", "হ্যালো মাই পাওয়ার, আপনাদের পণ্য সম্পর্কে জানতে চাই।")} className={onDark} />
        </div>
      </Reveal>
    </section>
  );
}

/** Real dimensions, drawn to one scale. The ink follows the text colour around it. */
export function SizeDrawing({ pack, className }) {
  const L = pack.len;
  return (
    <svg viewBox="-40 -40 1400 690" className={cn("w-full", className)} role="img" aria-label={pack.size}>
      <g transform={`translate(${(1320 - L - 240) / 2} 40)`} fontSize="36" fontFamily="inherit" fill="currentColor">
        <path d={`M0 118 200 0h${L}L${L} 118z`} fill="#2fa8ec" />
        <path d={`M0 118h${L}v255H0z`} fill="#16263a" />
        <path d={`M${L} 118 ${L + 200} 0v255L${L} 373z`} fill="#0d1b2b" />
        <g stroke="currentColor" strokeWidth="2.5" fill="none" opacity="0.55">
          <path d={`M0 418h${L}M0 402v32M${L} 402v32`} />
          <path d={`M${L + 232} 0v255m-14-255h28m-28 255h28`} />
          <path d={`M${L + 22} 396 ${L + 222} 278`} />
        </g>
        <text x={L / 2} y="478" textAnchor="middle">{L} mm</text>
        <text x={L + 136} y="392">435 mm</text>
        <text x={L + 256} y="140" fontSize="32">255</text>
      </g>
    </svg>
  );
}
