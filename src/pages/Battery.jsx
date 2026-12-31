import { BoxIcon, ChevronLeftIcon, ChevronRightIcon, PhoneIcon, RotateCwIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { Ask, BatteryPhoto, CallBand, CloseUp, Head, Lines, Months, More, Pack3D, Reveal, SizeDrawing, WhatsApp, onDark } from "@/components/site/parts";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { company } from "@/data/site";
import { useSeo, useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

/** One large view with small ones below it: the 3D pack, the photo, the label and the real size. */
function Viewer({ pack }) {
  const { t } = useSite();
  const [view, setView] = useState(0);
  const [open, setOpen] = useState(false);
  const inside = useRef(false);
  inside.current = open;
  const state = () => (inside.current ? { open: 1, lift: 1, charge: 0.7, yaw: -0.55 } : { yaw: -0.55 });
  const views = [
    [t("3D", "3D"), <Icon key="i" icon={BoxIcon} className="text-2xl" />],
    [t("Photo", "ছবি"), <BatteryPhoto key="i" pack={pack} alt="" sizes="8rem" className="px-2" />],
    [t("Label", "লেবেল"), <img key="i" src={pack.photo.label} alt="" className="w-full px-1.5" />],
    [t("Size", "মাপ"), <SizeDrawing key="i" pack={pack} className="px-1" />],
  ];
  const go = (d) => setView((view + d + views.length) % views.length);
  const arrow = "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#0a1621]/80 transition-colors hover:border-[#22bccf] hover:bg-[#22bccf] hover:text-[#04121c]";
  const layer = (i) => cn("absolute inset-0 grid place-items-center transition-[opacity,transform] duration-700", view !== i && "pointer-events-none scale-95 opacity-0");
  return (
    <div>
      <div className="relative -mx-5 h-[24rem] sm:mx-0 sm:h-[31rem] lg:h-[min(64svh,42rem)]" role="group" aria-label={t("Views of the battery", "ব্যাটারির ছবি")}>
        <div className={layer(0)} inert={view !== 0}>
          <Pack3D pack={pack} state={state} drag label={t(`MyPower ${pack.name} in 3D. Drag to turn it.`, `মাই পাওয়ার ${pack.name}, 3D। ঘোরাতে টানুন।`)} className="size-full" />
          <Button variant="outline" aria-pressed={open} onClick={() => setOpen(!open)} className={cn("absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#0a1621]/80", onDark)}>
            {open ? t("Close the pack", "ঢাকনা বন্ধ করুন") : t("Look inside", "ভেতরে দেখুন")}
          </Button>
        </div>
        <div className={layer(1)}>
          <BatteryPhoto pack={pack} sizes="(min-width: 1024px) 50rem, 92vw" className="w-[86%]" />
        </div>
        <div className={layer(2)}>
          <img src={pack.photo.label} alt={t(`Label of the ${pack.name} pack`, `${pack.name} ব্যাটারির লেবেল`)} className="w-[88%]" />
        </div>
        <div className={layer(3)}>
          <SizeDrawing pack={pack} className="w-[88%]" />
        </div>
        <button type="button" aria-label={t("Previous view", "আগের ছবি")} onClick={() => go(-1)} className={cn(arrow, "left-3 lg:left-0")}>
          <Icon icon={ChevronLeftIcon} className="text-xl" />
        </button>
        <button type="button" aria-label={t("Next view", "পরের ছবি")} onClick={() => go(1)} className={cn(arrow, "right-3 lg:right-0")}>
          <Icon icon={ChevronRightIcon} className="text-xl" />
        </button>
      </div>
      <p className={cn("mt-3 flex items-center justify-center gap-2 text-sm text-[#9fb1bf] transition-opacity", view && "opacity-0")}>
        <Icon icon={RotateCwIcon} />
        {open ? t("Drag to turn. The inside is an illustration.", "ঘোরাতে টানুন। ভেতরের অংশটি বোঝানোর জন্য আঁকা।") : t("Drag to turn", "ঘোরাতে টানুন")}
      </p>
      <div className="mx-auto mt-5 grid max-w-md grid-cols-4 gap-3">
        {views.map(([name, small], i) => (
          <button key={name} type="button" aria-pressed={view === i} onClick={() => setView(i)} className="group text-center text-sm">
            <span className={cn("grid aspect-[4/3] place-items-center overflow-hidden border bg-white/5 transition-colors", view === i ? "border-teal" : "border-white/15 group-hover:border-white/45")}>{small}</span>
            <span className={cn("mt-2 block", view === i ? "text-foreground" : "text-[#9fb1bf]")}>{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** The parts of this page. It stays below the header and marks where the reader is. */
function PageNav({ parts }) {
  const { t } = useSite();
  const [at, setAt] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => setAt((id) => (e.isIntersecting ? e.target.id : id === e.target.id ? "" : id))), { rootMargin: "-35% 0px -60% 0px" });
    parts.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []); // eslint-disable-line -- the sections stay the same for the life of the page
  return (
    <nav aria-label={t("On this page", "এই পাতায়")} className="sticky top-[4.5rem] z-30 border-b bg-background lg:top-[5.25rem]">
      <div className="wrap no-bar flex gap-7 overflow-x-auto lg:gap-10">
        {parts.map(([id, name]) => (
          <a key={id} href={`#${id}`} aria-current={at === id ? "true" : undefined} className={cn("shrink-0 whitespace-nowrap border-b-2 py-4 text-sm transition-colors sm:text-base", at === id ? "border-teal" : "border-transparent text-muted-foreground hover:text-foreground")}>
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
}

/** Close-ups from the photo, the size drawing and the electronics, side by side. */
function UpClose({ pack }) {
  const { t } = useSite();
  const tile = "relative min-w-0 overflow-hidden";
  const words = "absolute inset-x-0 bottom-0 p-6 lg:p-8";
  return (
    <section id="closer" className="wrap scroll-mt-10 py-16 lg:py-32">
      <Head title={t("Look closer", "কাছ থেকে দেখুন")} />
      <div className="grid gap-3 lg:grid-cols-3 lg:gap-4">
        <Reveal className={cn(tile, "dark aspect-[4/5] bg-[#1c1c1c] text-foreground sm:aspect-[2/1] lg:col-span-2 lg:aspect-auto lg:h-[30rem]")}>
          <CloseUp pack={pack} x={4} y={6} zoom={185} className="absolute inset-0 max-sm:bg-[length:345%_auto]!" />
          <div className="shade absolute inset-0" />
          <div className={words}>
            <h3 className="text-2xl font-normal lg:text-3xl">{t("Two folding handles", "দুটি ভাঁজ করা হাতল")}</h3>
            <p className="mt-1.5 max-w-[46ch] text-[#c6d2db]">{t(`The pack weighs ${pack.kg} kg, so lift it with two people, one at each end.`, `ব্যাটারির ওজন ${pack.kg} কেজি, তাই দুই পাশ থেকে দুজনে মিলে তুলুন।`)}</p>
          </div>
        </Reveal>
        <Reveal wait={0.08} className={cn(tile, "dark flex min-h-80 flex-col justify-between bg-[#0a1621] p-6 text-foreground lg:p-8")}>
          <div className="call-glow absolute inset-0" aria-hidden="true" />
          <Lines />
          <div className="relative grid gap-1.5" style={{ gridTemplateColumns: `repeat(${pack.cells / 4}, minmax(0, 1fr))` }} aria-hidden="true">
            {Array.from({ length: pack.cells }, (_, i) => (
              <span key={i} className="watch-cell h-10 bg-[#35bccb]/20 lg:h-12" style={{ "--wait": `${i * 0.2}s` }} />
            ))}
          </div>
          <div className="relative mt-8">
            <h3 className="text-2xl font-normal">{t(`${pack.cells} cells, one watchman`, `${pack.cells}টি সেল, এক পাহারাদার`)}</h3>
            <p className="mt-1.5 text-[#c6d2db]">{t("The built-in BMS looks after every cell while you charge and drive.", "চার্জ ও চলার সময় বিল্ট-ইন BMS প্রতিটি সেলের খেয়াল রাখে।")}</p>
          </div>
        </Reveal>
        <Reveal className={cn(tile, "dark flex min-h-80 flex-col justify-between gap-8 bg-[#0a1621] p-6 text-foreground lg:p-8")}>
          <div className="call-glow absolute inset-0 [transform:scaleX(-1)]" aria-hidden="true" />
          <img src={pack.photo.label} alt={t(`Label of the ${pack.name} pack`, `${pack.name} ব্যাটারির লেবেল`)} loading="lazy" className="relative w-full shadow-[0_24px_48px_-16px_#000]" />
          <div className="relative">
            <h3 className="text-2xl font-normal">{t("Nothing hidden", "কিছু লুকানো নেই")}</h3>
            <p className="mt-1.5 text-[#c6d2db]">{t("Voltage, capacity, guarantee and warranty are printed on the front.", "ভোল্টেজ, ক্যাপাসিটি, গ্যারান্টি ও ওয়ারেন্টি সামনেই লেখা।")}</p>
          </div>
        </Reveal>
        <Reveal wait={0.08} className={cn(tile, "grid items-center gap-6 border bg-secondary/60 p-6 sm:grid-cols-[1.4fr_1fr] lg:col-span-2 lg:p-8")}>
          <SizeDrawing pack={pack} />
          <div>
            <h3 className="text-2xl font-normal lg:text-3xl">{t("Will it fit?", "জায়গায় বসবে?")}</h3>
            <p className="mt-1.5 text-muted-foreground">{t(`Your battery bay needs to be at least ${pack.len} mm long, 435 mm wide and 255 mm high.`, `ব্যাটারি রাখার জায়গা কমপক্ষে ${pack.len} মিমি লম্বা, 435 মিমি চওড়া ও 255 মিমি উঁচু হতে হবে।`)}</p>
            <More to="/batteries#fit" className="mt-5">{t("Check your bay", "জায়গা মিলিয়ে দেখুন")}</More>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** How long a charge takes from any level, worked out from the time the leaflet gives for a full one. */
function ChargeTime({ pack }) {
  const { t } = useSite();
  const [from, setFrom] = useState(20);
  const left = (100 - from) / 100;
  const half = (n) => Math.max(0.5, Math.round(n * 2) / 2);
  const [a, b] = pack.hours.map((h) => half(h * left));
  const lit = Math.round((from / 100) * pack.cells);
  return (
    <section id="charging" className="wrap scroll-mt-10 pb-16 pt-4 lg:pb-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
        <Reveal>
          <h2 className="h-section">{t("Ready when you are", "সময়মতো তৈরি")}</h2>
          <p className="mt-4 max-w-[48ch] text-muted-foreground lg:text-lg">{t("Slide to the charge you have left and see how long a 30A charger needs.", "কতটুকু চার্জ বাকি আছে তা ঠিক করুন, 30A চার্জারে কত সময় লাগবে দেখুন।")}</p>
          <label className="mt-10 block">
            <span className="flex items-baseline justify-between">
              <span className="font-medium">{t("Charge left", "চার্জ বাকি")}</span>
              <output className="text-2xl tabular-nums">{from}%</output>
            </span>
            <input type="range" min={0} max={90} step={5} value={from} onChange={(e) => setFrom(+e.target.value)} className="mt-3" style={{ "--at": `${(from / 90) * 100}%` }} />
          </label>
        </Reveal>
        <Reveal wait={0.1} className="dark bg-[#0a1621] p-7 text-foreground sm:p-10 lg:p-14">
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${pack.cells / 2}, minmax(0, 1fr))` }} aria-hidden="true">
            {Array.from({ length: pack.cells }, (_, i) => (
              <span key={i} className={cn("h-16 transition-colors duration-500 lg:h-24", i < lit ? "bg-[#22bccf]" : "bg-white/10")} />
            ))}
          </div>
          <p className="mt-9 text-[#9fb1bf]" aria-live="polite">
            {t("Time to full, about", "ফুল হতে সময় লাগবে, প্রায়")}
            <span className="mt-1 block text-5xl tabular-nums tracking-tight text-foreground lg:text-7xl">
              {a === b ? a : `${a}–${b}`}
              <span className="ml-3 text-xl tracking-normal text-teal lg:text-2xl">{t("hours", "ঘণ্টা")}</span>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default function Battery() {
  const { slug } = useParams();
  const pack = batteries.find((p) => p.slug === slug);
  return pack ? <Detail key={slug} pack={pack} /> : <NotFound />;
}

function Detail({ pack }) {
  const { t } = useSite();
  const text = t(
    `${pack.kwh} kWh of LiFePO₄ power for ${pack.volts}V easy-bikes, with a built-in BMS.`,
    `${pack.volts}V ইজি বাইকের জন্য ${pack.kwh} kWh LiFePO₄ ব্যাটারি, বিল্ট-ইন BMS সহ।`,
  );
  useSeo(t(`${pack.name} lithium battery`, `${pack.name} লিথিয়াম ব্যাটারি`), text);
  const ask = t(`Hello MyPower, I would like to know more about the ${pack.name} battery.`, `হ্যালো মাই পাওয়ার, ${pack.name} ব্যাটারি সম্পর্কে জানতে চাই।`);
  const hours = pack.hours.join("–");
  const facts = [
    [pack.kwh, "kWh", t("Energy", "মোট শক্তি")],
    [hours, t("h", "ঘণ্টা"), t("Full charge at 30A", "30A চার্জারে ফুল চার্জ")],
    [pack.kg, "kg", t("Weight", "ওজন")],
  ];
  const specs = [
    [
      t("Power", "শক্তি"),
      [
        [t("Voltage", "ভোল্টেজ"), `${pack.volts}V`],
        [t("Capacity", "ক্যাপাসিটি"), `${pack.ah}Ah`],
        [t("Energy", "মোট শক্তি"), `${pack.wh.toLocaleString("en-IN")} Wh`],
        [t("Cells", "সেল"), `LiFePO₄, ${pack.cells}S (3.2V × ${pack.cells})`],
        [t("Protection", "সুরক্ষা"), t("Built-in BMS", "বিল্ট-ইন BMS")],
      ],
    ],
    [
      t("Charging", "চার্জিং"),
      [
        [t("Method", "পদ্ধতি"), "CC-CV"],
        [t("Full charge voltage", "ফুল চার্জ ভোল্টেজ"), `${pack.full}V`],
        [t("Cut-off voltage", "কাট-অফ ভোল্টেজ"), `${pack.cutoff}V`],
        [t("Time at 30A", "30A চার্জারে সময়"), t(`About ${hours} hours`, `প্রায় ${hours} ঘণ্টা`)],
      ],
    ],
    [
      t("Body and use", "মাপ ও ব্যবহার"),
      [
        [t("Length × width × height", "দৈর্ঘ্য × প্রস্থ × উচ্চতা"), pack.size],
        [t("Weight", "ওজন"), `${pack.kg} kg`],
        [t("Charge between", "চার্জের তাপমাত্রা"), "0–45°C"],
        [t("Use between", "ব্যবহারের তাপমাত্রা"), "−20–55°C"],
      ],
    ],
  ];
  return (
    <>
      <section className="dark relative overflow-hidden bg-[#060c13] pb-16 pt-28 text-foreground lg:pb-24 lg:pt-36">
        <div className="stage-side absolute inset-0 [transform:scaleX(-1)]" aria-hidden="true" />
        <Lines className="[transform:scaleX(-1)]" />
        <div className="wrap relative grid gap-x-16 gap-y-10 lg:grid-cols-[1.55fr_1fr] lg:items-center">
          <Viewer pack={pack} />
          <div className="max-lg:row-start-1">
            <Link to="/batteries" className="text-[#9fb1bf] transition-colors hover:text-foreground">{t("All batteries", "সব ব্যাটারি")}</Link>
            <h1 className="mt-4 text-[clamp(3rem,2rem+3.6vw,5.5rem)] font-normal leading-[1] tabular-nums tracking-[-0.045em]">
              {pack.volts}V <span className="block text-gold">{pack.ah}Ah</span>
            </h1>
            <p className="mt-6 max-w-[38ch] text-[#b4c3cf] lg:text-lg">{text}</p>
            <dl className="mt-9 grid grid-cols-3 gap-5 border-y border-white/15 py-6 max-lg:hidden">
              {facts.map(([n, unit, name]) => (
                <div key={name} className="flex flex-col-reverse justify-end gap-1.5">
                  <dt className="text-sm text-[#9fb1bf]">{name}</dt>
                  <dd className="text-3xl tabular-nums tracking-tight">
                    {n}
                    <span className="ml-1 text-sm tracking-normal text-teal">{unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3 max-lg:hidden">
              <Ask product={pack.slug}>{t("Ask price and stock", "দাম ও স্টক জানুন")}</Ask>
              <WhatsApp text={ask} className={onDark} />
            </div>
          </div>
        </div>
      </section>

      <PageNav
        parts={[
          ["closer", t("Up close", "কাছ থেকে")],
          ["charging", t("Charging", "চার্জিং")],
          ["specs", t("Specification", "স্পেসিফিকেশন")],
          ["cover", t("Guarantee", "গ্যারান্টি")],
          ["others", t("Other packs", "অন্য ব্যাটারি")],
        ]}
      />
      <UpClose pack={pack} />
      <ChargeTime pack={pack} />

      <section id="specs" className="scroll-mt-10 border-y bg-secondary/60 py-16 lg:py-32">
        <div className="wrap">
          <Head title={t("The full specification", "সম্পূর্ণ তথ্য")} />
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-3">
            {specs.map(([name, rows], i) => (
              <Reveal key={name} wait={i * 0.08}>
                <h3 className="border-b-2 border-foreground pb-4 text-xl font-normal">{name}</h3>
                <dl>
                  {rows.map(([a, b]) => (
                    <div key={a} className="flex justify-between gap-6 border-b py-4">
                      <dt className="text-muted-foreground">{a}</dt>
                      <dd className="text-right tabular-nums">{b}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[80ch] text-sm text-muted-foreground">{t("Sizes, weight and charging times are approximate. Match the voltage to your easy-bike's motor controller before you buy; 51.2V and 64V packs are not interchangeable.", "মাপ, ওজন ও চার্জের সময় আনুমানিক। কেনার আগে ইজি বাইকের কন্ট্রোলারের ভোল্টেজ মিলিয়ে নিন; 51.2V ও 64V ব্যাটারি একটির বদলে আরেকটি চলে না।")}</p>
        </div>
      </section>

      <section id="cover" className="dark scroll-mt-10 bg-[#060c13] py-16 text-foreground lg:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.45fr] lg:items-end lg:gap-20">
          <Reveal>
            <h2 className="h-section">{t("Covered for 50 months", "৫০ মাসের নিশ্চয়তা")}</h2>
            <p className="mt-5 max-w-[42ch] text-[#b4c3cf] lg:text-lg">{t("The guarantee and the warranty are printed on the label of your pack.", "গ্যারান্টি ও ওয়ারেন্টির মেয়াদ আপনার ব্যাটারির লেবেলেই লেখা আছে।")}</p>
          </Reveal>
          <Months />
        </div>
      </section>

      <section id="others" className="wrap scroll-mt-10 py-16 lg:py-32">
        <Head title={t("The other packs", "অন্য ব্যাটারি")} />
        <div className="grid gap-5 sm:grid-cols-2">
          {batteries.filter((p) => p !== pack).map((p) => (
            <Link key={p.slug} to={`/batteries/${p.slug}`} className="lift group border">
              <span className="tile relative aspect-[16/9]">
                <span className="block transition-transform duration-700 ease-out group-hover:scale-[1.04]" style={{ width: `${(p.len / 955) * 84}%` }}>
                  <BatteryPhoto pack={p} alt="" sizes="(min-width: 640px) 40vw, 90vw" loading="lazy" className="studio" />
                </span>
              </span>
              <span className="flex items-baseline justify-between gap-4 border-t p-6 tabular-nums lg:p-8">
                <span className="text-2xl transition-colors group-hover:text-teal lg:text-3xl">{p.name}</span>
                <span className="text-muted-foreground">{p.kwh} kWh</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CallBand />
      <div className="dark no-print sticky bottom-0 z-40 flex items-center gap-2 border-t border-white/10 bg-[#060c13] px-5 py-3 text-foreground lg:hidden">
        <span className="mr-auto tabular-nums">{pack.name}</span>
        <Button asChild variant="outline" size="icon" className={cn("size-12 bg-transparent", onDark)}>
          <a href={`tel:${company.phone}`} aria-label={t("Call us", "কল করুন")}>
            <Icon icon={PhoneIcon} />
          </a>
        </Button>
        <Ask product={pack.slug}>{t("Query", "কোয়েরি")}</Ask>
      </div>
    </>
  );
}
