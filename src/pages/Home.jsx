import { ArrowRightIcon, PhoneIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import easyBike from "@/assets/easy-bike.webp";
import easyBikeSmall from "@/assets/easy-bike-sm.webp";
import { Ask, BatteryPhoto, CallBand, GroupTiles, Head, Lines, Months, More, Pack3D, Reveal, WhatsApp, onDark, useScroll } from "@/components/site/parts";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { batteries, longest } from "@/data/batteries";
import { scene } from "@/data/products";
import { company } from "@/data/site";
import { useSeo, useSite } from "@/lib/site";
import { between, clamp, cn } from "@/lib/utils";

const big = batteries[2];

const Figure = ({ value, unit, label, className }) => (
  <div className={cn("flex flex-col-reverse", className)}>
    <dt className="mt-1 text-sm text-[#9fb1bf]">{label}</dt>
    <dd className="text-3xl tabular-nums tracking-tight lg:text-5xl">
      {value} <span className="text-base tracking-normal text-teal lg:text-xl">{unit}</span>
    </dd>
  </div>
);

/** Choose a model and the battery changes to its true width, so the three can be compared. */
function Hero() {
  const { t } = useSite();
  const ref = useRef(null);
  const art = useRef(null);
  const [slug, setSlug] = useState(big.slug);
  const p = batteries.find((x) => x.slug === slug);
  const share = p.len / longest;
  useScroll(ref, (box) => {
    const k = clamp(-box.top / box.height);
    art.current.style.transform = `translateY(${k * -5}%) scale(${1 + k * 0.05})`;
  });
  const figures = [
    [p.kwh, "kWh", t("Energy", "মোট শক্তি")],
    [p.hours.join("–"), t("h", "ঘণ্টা"), t("Full charge at 30A", "30A চার্জারে ফুল চার্জ")],
  ];
  return (
    <section ref={ref} className="dark stage relative flex min-h-[min(100svh,64rem)] flex-col overflow-hidden text-foreground">
      <div className="stage-floor absolute inset-x-0 bottom-0 h-[38%] lg:h-[33%]" aria-hidden="true" />
      <div className="wrap relative grid gap-6 pt-24 lg:grid-cols-[1.9fr_1fr] lg:items-end lg:pt-32">
        <h1 className="rise text-[clamp(2.75rem,1.5rem+3.4vw,5rem)] font-normal leading-[1.02] tracking-[-0.045em] [:lang(bn)_&]:text-[clamp(2.4rem,1.5rem+2.8vw,4.4rem)] [:lang(bn)_&]:leading-[1.22] [:lang(bn)_&]:tracking-normal">
          <span className="block">
            {t("More power.", "আরও শক্তি।")} <span className="block sm:inline">{t("More rides.", "আরও রাইড।")}</span>
          </span>
          <span className="block text-gold">{t("More income.", "আরও আয়।")}</span>
        </h1>
        <div className="rise lg:justify-self-end" style={{ "--wait": "0.15s" }}>
          <p className="max-w-[38ch] text-[#b4c3cf] lg:text-lg">{t("Lithium batteries for easy-bikes. Choose a model and see its real size.", "ইজি বাইকের জন্য শক্তিশালী লিথিয়াম ব্যাটারি। মডেল বেছে নিন, আসল মাপ দেখুন।")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent">
              <Link to={`/batteries/${p.slug}`}>{t("See this battery", "ব্যাটারি দেখুন")}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className={cn("bg-transparent", onDark)}>
              <Link to="/products">{t("All products", "সব পণ্য")}</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="wrap relative flex grow flex-col justify-end pt-10 lg:pt-2">
        <dl className="absolute inset-x-0 bottom-[38%] hidden justify-between xl:flex" aria-live="polite">
          {figures.map(([value, unit, label], i) => (
            <Figure key={label} value={value} unit={unit} label={label} className={i ? "text-right" : ""} />
          ))}
        </dl>
        <div ref={art}>
          <Link to={`/batteries/${p.slug}`} aria-label={`MyPower ${p.name}`} className="rise relative mx-auto block transition-[width] duration-700 ease-out" style={{ width: `min(${share * 100}%, ${share * 56}rem, ${share * 112}svh)`, "--wait": "0.25s" }}>
            <span key={p.slug} className="relative block duration-700 animate-in fade-in-0">
              <BatteryPhoto pack={p} sizes="(min-width: 1024px) 56rem, 100vw" fetchPriority="high" />
              <span className="sweep absolute inset-0" style={{ mask: `url(${p.photo.src}) center / 100% 100% no-repeat` }} aria-hidden="true" />
            </span>
            <span className="relative block h-14 overflow-hidden sm:h-20" aria-hidden="true">
              <BatteryPhoto pack={p} alt="" sizes="(min-width: 1024px) 56rem, 100vw" className="reflection" />
              <span className="absolute inset-x-0 bottom-1 flex items-center gap-3 text-sm text-[#b4c3cf]">
                <span className="h-2.5 w-px bg-current" />
                <span className="h-px grow bg-current opacity-30" />
                <span className="tabular-nums">{p.len} mm</span>
                <span className="h-px grow bg-current opacity-30" />
                <span className="h-2.5 w-px bg-current" />
              </span>
            </span>
          </Link>
        </div>
        <dl className="mt-6 flex justify-between xl:hidden">
          {figures.map(([value, unit, label], i) => (
            <Figure key={label} value={value} unit={unit} label={label} className={i ? "text-right" : ""} />
          ))}
        </dl>
      </div>

      <div className="wrap relative mt-7 pb-7 lg:pb-9">
        <div role="radiogroup" aria-label={t("Battery model", "ব্যাটারির মডেল")} className="grid grid-cols-3 gap-2 max-sm:mr-14 sm:gap-5 lg:mr-20">
          {batteries.map((b) => (
            <button key={b.slug} type="button" role="radio" aria-checked={b === p} onClick={() => setSlug(b.slug)} className={cn("relative flex flex-wrap items-baseline justify-between gap-x-4 border-t pt-4 text-left transition-colors duration-300", b === p ? "border-teal text-foreground" : "border-white/20 text-[#8a9caa] hover:border-white/50 hover:text-foreground")}>
              <span className="tabular-nums sm:text-lg">
                {b.volts}V <span className="block sm:inline">{b.ah}Ah</span>
              </span>
              <span className="text-sm tabular-nums opacity-85 sm:text-base">{b.kg} kg</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A point on the battery photo with a fine line out to its name. `up` runs the line above the pack, otherwise below. */
const Callout = ({ x, y, up, end, wait, children }) => (
  <Reveal wait={wait} className="pointer-events-none absolute" style={{ left: `${x}%`, top: `${y}%` }}>
    <span className="absolute -left-1.5 -top-1.5 size-3 rounded-full border-2 border-white bg-[#0e8c9c] shadow-[0_0_0_4px_rgb(14_140_156/0.25)]" />
    <span className={cn("absolute left-0 w-px bg-[#0a1b2e]/35", up ? "bottom-2 h-12 lg:h-20" : "top-2 h-10 lg:h-14")} />
    <span className={cn("absolute whitespace-nowrap text-sm font-medium text-[#0a1b2e] lg:text-base", up ? "bottom-14 lg:bottom-[5.5rem]" : "top-[3.25rem] lg:top-[4.25rem]", end ? "right-0 translate-x-3" : "left-0 -translate-x-1/2")}>{children}</span>
  </Reveal>
);

/** Who we are: a short statement, the whole pack in the studio, and the figures a driver counts on. */
function Company() {
  const { t } = useSite();
  const other = scene("phones");
  const facts = [
    ["13.2", "kWh", t("in our largest pack", "আমাদের সবচেয়ে বড় ব্যাটারিতে")],
    ["50", t("months", "মাস"), t("of guarantee and warranty", "গ্যারান্টি ও ওয়ারেন্টি")],
    ["6–8", t("hours", "ঘণ্টা"), t("to a full charge at 30A", "30A চার্জারে ফুল চার্জ")],
    ["3", t("models", "মডেল"), t("for 51.2V and 64V bikes", "51.2V ও 64V ইজি বাইকের জন্য")],
  ];
  const tile = "dark relative min-w-0 overflow-hidden bg-[#0a1621] text-foreground";
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="wrap">
        <Reveal className="grid gap-x-20 gap-y-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <h2 className="h-section max-w-[20ch]">{t("Every trip is income. The battery makes it possible.", "প্রতি ট্রিপেই আয়, আর সেই আয়ের ভরসা ব্যাটারি")}</h2>
          <div>
            <p className="max-w-[54ch] text-muted-foreground lg:text-lg">{t("We put first what a driver counts on each day: distance, charging time and years of service. MyPower supplies lithium batteries from Dhaka, with phones and accessories alongside.", "কতদূর চলবে, কত সময়ে চার্জ হবে, কত বছর টিকবে: চালকের প্রতিদিনের এই হিসাবকেই আমরা গুরুত্ব দিই। ঢাকা থেকে আমরা সরবরাহ করি লিথিয়াম ব্যাটারি, সঙ্গে মোবাইল ও এক্সেসরিজ।")}</p>
            <More to="/about" className="mt-5">{t("About MyPower", "আমাদের কথা")}</More>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-3 lg:mt-14 lg:h-[39rem] lg:grid-cols-[1.75fr_1fr] lg:grid-rows-2 lg:gap-4">
          <Reveal className="relative flex min-w-0 flex-col overflow-hidden border border-[#dfe5ea] bg-[radial-gradient(70%_60%_at_50%_40%,#ffffff_0%,#eef3f6_55%,#d9e2e8_100%)] text-[#0a1b2e] lg:row-span-2">
            <div className="grid grow place-items-center px-6 pb-20 pt-28 sm:px-12 lg:px-16 lg:pb-16 lg:pt-28">
              <div className="relative w-full max-w-[44rem]">
                <BatteryPhoto pack={big} sizes="(min-width: 1024px) 44rem, 88vw" loading="lazy" className="studio" />
                <Callout x={32} y={12} up wait={0.3}>{t("Folding handles", "ভাঁজ করা হাতল")}</Callout>
                <Callout x={93.5} y={22} up end wait={0.42}>{t("Terminals on top", "ওপরে টার্মিনাল")}</Callout>
                <Callout x={50} y={93} wait={0.54}>{t("Voltage on the front", "সামনে লেখা ভোল্টেজ")}</Callout>
              </div>
            </div>
            <div className="border-t border-[#0a1b2e]/10 bg-white/55 p-6 lg:px-9 lg:py-7">
              <h3 className="text-xl font-normal lg:text-2xl">{t("Built to be lifted, fitted and used", "তোলা, বসানো আর চালানোর জন্য তৈরি")}</h3>
              <p className="mt-1.5 text-[#51606e]">{t("A closed case, with everything where your hand can reach it.", "বন্ধ কেস, সবকিছু সহজেই হাতের নাগালে।")}</p>
            </div>
          </Reveal>

          <Reveal wait={0.08} className={cn(tile, "flex min-h-72 flex-col justify-between gap-8 p-6 lg:min-h-0 lg:p-8")}>
            <div className="call-glow absolute inset-0" aria-hidden="true" />
            <Lines />
            <div className="relative">
              <h3 className="text-xl font-normal lg:text-2xl">{t("Charge at night, drive in the morning", "রাতে চার্জ, সকালে রাস্তায়")}</h3>
              <p className="mt-1.5 text-[#b4c3cf]">{t("Full in about 7–8 hours on a 30A charger.", "30A চার্জারে প্রায় ৭–৮ ঘণ্টায় ফুল।")}</p>
            </div>
            <div className="relative" aria-hidden="true">
              <div className="flex h-20 items-end gap-1.5 lg:h-24">
                {Array.from({ length: 16 }, (_, i) => (
                  <span key={i} className="grow bg-linear-to-t from-[#0e8c9c] to-[#4fd6e4]" style={{ height: `${22 + i * 5.2}%`, opacity: 0.3 + i * 0.0466 }} />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-sm tabular-nums text-[#9fb1bf]">
                <span>{t("10 pm", "রাত ১০টা")}</span>
                <span>{t("6 am", "সকাল ৬টা")}</span>
              </div>
            </div>
          </Reveal>

          <Reveal wait={0.16} className={cn(tile, "group aspect-[4/3] sm:aspect-[2/1] lg:aspect-auto")}>
            <Link to="/products" className="absolute inset-0">
              <img src={other.src} srcSet={other.srcSet} sizes="(min-width: 1024px) 34rem, 92vw" alt="" loading="lazy" className="size-full object-cover object-[50%_62%] transition-transform duration-1000 group-hover:scale-105" />
              <span className="shade absolute inset-0" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-8">
                <span className="text-xl lg:text-2xl">{t("Phones and accessories too", "মোবাইল ও এক্সেসরিজও আছে")}</span>
                <Icon icon={ArrowRightIcon} className="text-2xl transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-14 lg:grid-cols-4 lg:gap-x-0">
          {facts.map(([n, unit, text], i) => (
            <Reveal key={text} wait={i * 0.07} className="flex flex-col-reverse justify-end border-l pl-5 lg:pl-8">
              <dt className="mt-1 text-sm text-muted-foreground lg:text-base">{text}</dt>
              <dd className="text-3xl tabular-nums tracking-tight lg:text-[2.75rem] lg:leading-tight">
                {n}
                <span className="ml-2 text-base tracking-normal text-teal lg:text-lg">{unit}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** The page holds still while the pack opens, one part at a time. */
function Inside() {
  const { t } = useSite();
  const ref = useRef(null);
  const at = useRef(0);
  const [step, setStep] = useState(0);
  const steps = [
    [t("One pack, ready to fit", "এক প্যাকেই সব"), t("Two handles, the terminals on top, and the voltage printed on the front where you can check it.", "দুটি হাতল, ওপরে টার্মিনাল, আর সামনে লেখা ভোল্টেজ, যাতে সহজেই মিলিয়ে নেওয়া যায়।")],
    [t("A built-in BMS", "বিল্ট-ইন BMS"), t("The battery management system watches over the cells while they charge and while you drive.", "চার্জের সময় ও চলার সময়, ব্যাটারি ম্যানেজমেন্ট সিস্টেম সেলগুলোর দিকে নজর রাখে।")],
    [t("20 LiFePO₄ cells", "২০টি LiFePO₄ সেল"), t("Each cell gives 3.2V. Twenty in a line make 64V.", "প্রতিটি সেল 3.2V। বিশটি এক সারিতে জুড়ে হয় 64V।")],
    [t("13.2 kWh when full", "পূর্ণ চার্জে 13.2 kWh"), t("Full again in about 7–8 hours on a 30A charger, so it is ready by morning.", "30A চার্জারে প্রায় ৭–৮ ঘণ্টায় আবার ফুল, রাতে চার্জ দিলে সকালে তৈরি।")],
  ];
  useScroll(ref, (box, h) => {
    const k = clamp(-box.top / (box.height - h));
    at.current = k;
    setStep(Math.min(3, Math.floor(k * 4.0001)));
  });
  const state = () => {
    const k = at.current;
    return { open: between(k, 0.18, 0.36), lift: between(k, 0.44, 0.66), charge: between(k, 0.72, 0.96), yaw: -0.62 + k * 1.15 };
  };
  return (
    <section ref={ref} className="dark relative h-[440svh] bg-[#060c13] text-foreground">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="stage-side absolute inset-0 opacity-80" aria-hidden="true" />
        <h2 className="sr-only">{t("Inside the battery", "ব্যাটারির ভেতরে")}</h2>
        <Pack3D pack={big} state={state} label={t("A MyPower 64V 206Ah pack opening to show its cells", "মাই পাওয়ার 64V 206Ah ব্যাটারির ভেতরের অংশ")} className="mt-16 min-h-0 grow lg:absolute lg:bottom-0 lg:left-[30%] lg:right-0 lg:top-[5.25rem] lg:mt-0" />
        <div className="wrap relative pb-14 lg:my-auto lg:pb-0">
          <ol className="grid lg:max-w-[25rem]">
            {steps.map(([title, text], i) => (
              <li key={title} className={cn("col-start-1 row-start-1 self-end transition-[opacity,transform] duration-500 lg:self-center", i === step ? "" : cn("pointer-events-none opacity-0", i < step ? "-translate-y-6" : "translate-y-6"))}>
                <h3 className="text-[clamp(1.9rem,1.2rem+2.3vw,3.4rem)] font-normal leading-[1.12] tracking-[-0.03em] [:lang(bn)_&]:leading-[1.3]">{title}</h3>
                <p className="mt-4 max-w-[38ch] text-[#b4c3cf] lg:text-lg">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex max-w-60 gap-1.5" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className={cn("h-0.5 grow transition-colors duration-500", i <= step ? "bg-teal" : "bg-white/20")} />
            ))}
          </div>
        </div>
        <p className="absolute bottom-5 right-5 text-xs text-[#8a9caa]">{t("Illustration of the inside", "ভেতরের অংশটি বোঝানোর জন্য আঁকা")}</p>
      </div>
    </section>
  );
}

/** All three packs against one ruler, so the difference in size is real. */
function Range() {
  const { t } = useSite();
  return (
    <section className="wrap py-20 lg:py-36">
      <Head title={t("Three packs, drawn to one scale", "তিনটি ব্যাটারি, একই স্কেলে")} text={t("Start with your controller's voltage. Then choose how much energy you want to carry.", "আগে কন্ট্রোলারের ভোল্টেজ মিলিয়ে নিন। তারপর বেছে নিন কত শক্তি নিয়ে চলবেন।")}>
        <More to="/batteries">{t("Compare all details", "সব তথ্য তুলনা করুন")}</More>
      </Head>
      <div className="border-t">
        {batteries.map((p, i) => (
          <Reveal key={p.slug} wait={i * 0.06}>
            <Link to={`/batteries/${p.slug}`} className="group relative grid items-center gap-x-12 gap-y-6 border-b py-9 lg:grid-cols-[1.55fr_1fr] lg:py-12">
              <span className="block">
                <span className="block transition-transform duration-700 ease-out group-hover:translate-x-3" style={{ width: `${(p.len / 1000) * 100}%` }}>
                  <BatteryPhoto pack={p} sizes="(min-width: 1024px) 48rem, 92vw" loading="lazy" className="studio" />
                </span>
                <span className="mt-5 flex items-center gap-3 text-sm tabular-nums text-muted-foreground" style={{ width: `${(p.len / 1000) * 100}%` }}>
                  <span className="h-3 w-px bg-current" />
                  <span className="h-px grow bg-border" />
                  {p.len} mm
                  <span className="h-px grow bg-border" />
                  <span className="h-3 w-px bg-current" />
                </span>
              </span>
              <span className="flex items-end justify-between gap-6">
                <span>
                  <h3 className="text-3xl font-normal tabular-nums tracking-tight transition-colors group-hover:text-teal lg:text-5xl">
                    {p.volts}V <span className="text-muted-foreground">{p.ah}Ah</span>
                  </h3>
                  <span className="mt-4 block tabular-nums text-muted-foreground lg:text-lg">
                    {p.kwh} kWh, {p.kg} kg
                    <span className="block">{t(`Full in about ${p.hours.join("–")} hours`, `প্রায় ${p.hours.join("–")} ঘণ্টায় ফুল চার্জ`)}</span>
                  </span>
                </span>
                <span className="grid size-12 shrink-0 place-items-center border transition-colors duration-500 group-hover:border-[#22bccf] group-hover:bg-[#22bccf] group-hover:text-[#04121c] lg:size-14">
                  <Icon icon={ArrowRightIcon} className="text-xl" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** The other things we supply, beside the batteries. */
function Beyond() {
  const { t } = useSite();
  return (
    <section className="border-t bg-secondary/60 py-20 lg:py-36">
      <div className="wrap">
        <Head title={t("Batteries, and more", "ব্যাটারি, এবং আরও কিছু")} text={t("Everything MyPower supplies, in five groups.", "মাই পাওয়ারের সব পণ্য, পাঁচটি ভাগে।")}>
          <More to="/products">{t("All products", "সব পণ্য")}</More>
        </Head>
        <GroupTiles />
      </div>
    </section>
  );
}

/** The photo runs in from the left and fades into the words, as in the shop. */
function Road() {
  const { t } = useSite();
  const ref = useRef(null);
  const img = useRef(null);
  useScroll(ref, (box, h) => {
    const k = clamp((h - box.top) / (h + box.height));
    img.current.style.transform = `translateY(${(k - 0.5) * 7}%) scale(1.08)`;
  });
  return (
    <section ref={ref} className="dark relative overflow-hidden bg-[#0a1621] text-foreground">
      <div className="relative aspect-[3/2] overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[68%]">
        <img ref={img} src={easyBike} srcSet={`${easyBikeSmall} 1400w, ${easyBike} 3000w`} sizes="(min-width: 1024px) 68vw, 100vw" alt={t("A driver carrying passengers in an easy-bike", "যাত্রী নিয়ে চলছেন একজন ইজি বাইক চালক")} loading="lazy" className="size-full object-cover object-[50%_60%]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0a1621_0%,transparent_30%)] lg:bg-[linear-gradient(270deg,#0a1621_0%,transparent_42%)]" />
      </div>
      <div className="wrap relative pb-16 pt-4 lg:grid lg:min-h-[46rem] lg:grid-cols-[1.55fr_1fr] lg:items-center lg:py-20">
        <Reveal className="lg:col-start-2">
          <h2 className="h-section">{t("Power from lithium. Trust in MyPower.", "শক্তি লিথিয়ামে, ভরসা মাই পাওয়ারে")}</h2>
          <p className="mt-4 max-w-[46ch] text-[#b4c3cf] lg:text-lg">{t("Not sure which battery fits your easy-bike? Tell us its voltage and we will help you choose.", "আপনার ইজি বাইকে কোন ব্যাটারি মানাবে নিশ্চিত নন? ভোল্টেজ জানান, আমরা বেছে দিতে সাহায্য করব।")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="accent" size="lg">
              <a href={`tel:${company.phone}`}>
                <Icon icon={PhoneIcon} />
                {company.phone}
              </a>
            </Button>
            <WhatsApp text={t("Hello MyPower, which battery fits my easy-bike?", "হ্যালো মাই পাওয়ার, আমার ইজি বাইকে কোন ব্যাটারি লাগবে?")} className={onDark} />
          </div>
          <More to="/batteries#fit" className="mt-9">{t("Or find your fit yourself", "অথবা নিজেই মিলিয়ে দেখুন")}</More>
        </Reveal>
      </div>
    </section>
  );
}

function Promise50() {
  const { t } = useSite();
  return (
    <section className="dark bg-[#060c13] py-20 text-foreground lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.45fr] lg:items-end lg:gap-20">
        <Reveal>
          <h2 className="h-section">{t("We stand behind it for 50 months", "৫০ মাস আমরা আপনার পাশে")}</h2>
          <p className="mt-5 max-w-[44ch] text-[#b4c3cf] lg:text-lg">{t("It is printed on every pack: a 30-month guarantee, then a 20-month warranty.", "প্রতিটি ব্যাটারির গায়েই লেখা: ৩০ মাস গ্যারান্টি, তারপর ২০ মাস ওয়ারেন্টি।")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Ask />
            <More to="/support">{t("How support works", "সাপোর্ট যেভাবে পাবেন")}</More>
          </div>
        </Reveal>
        <Months />
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useSite();
  useSeo("", t("MyPower Technology: LiFePO₄ lithium batteries for easy-bikes in Bangladesh. 51.2V and 64V packs, 9.1 to 13.2 kWh.", "মাই পাওয়ার টেকনোলজি: ইজি বাইকের LiFePO₄ লিথিয়াম ব্যাটারি। 51.2V ও 64V, 9.1 থেকে 13.2 kWh।"));
  return (
    <>
      <Hero />
      <Company />
      <Inside />
      <Range />
      <Beyond />
      <Road />
      <Promise50 />
      <CallBand />
    </>
  );
}
