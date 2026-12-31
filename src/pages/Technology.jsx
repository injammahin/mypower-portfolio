import { ActivityIcon, BatteryChargingIcon, DropletOffIcon, LayersIcon, PowerOffIcon, ThermometerSunIcon } from "lucide-react";
import { useState } from "react";
import { CallBand, Head, IconCard, Lines, PageHead, Pack3D, Reveal } from "@/components/site/parts";
import { batteries } from "@/data/batteries";
import { Icon } from "@/components/ui/icon";
import { useSeo, useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Cells in a line add up to the voltage of the pack. */
function Ladder() {
  const { t } = useSite();
  const [n, setN] = useState(20);
  const total = Math.round(n * 32) / 10;
  const match = batteries.find((p) => p.cells === n);
  return (
    <section className="wrap py-16 lg:py-32">
      <Head title={t("Small cells add up to a big pack", "ছোট সেল মিলে বড় ব্যাটারি")} text={t("One LiFePO₄ cell gives 3.2V. Joined in a line, their voltages add up. Try it.", "একটি LiFePO₄ সেল দেয় 3.2V। এক সারিতে জুড়লে ভোল্টেজ যোগ হয়। নিজেই দেখুন।")} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.8fr] lg:items-end lg:gap-20">
        <div>
          <p className="text-7xl tabular-nums tracking-tight lg:text-9xl" aria-live="polite">
            {total}
            <span className="ml-2 text-3xl text-teal">V</span>
          </p>
          <p className="mt-4 min-h-12 text-muted-foreground lg:text-lg">{match ? (n === 16 ? t("Our 51.2V pack: 16 cells", "আমাদের 51.2V ব্যাটারি: ১৬টি সেল") : t("Our 64V packs: 20 cells", "আমাদের 64V ব্যাটারি: ২০টি সেল")) : `3.2V × ${n}`}</p>
          <label className="mt-6 block">
            <span className="font-medium">{t("Number of cells", "সেলের সংখ্যা")}</span>
            <input type="range" min={1} max={20} value={n} onChange={(e) => setN(+e.target.value)} className="mt-2" style={{ "--at": `${((n - 1) / 19) * 100}%` }} />
          </label>
        </div>
        <div className="flex h-56 items-end gap-1 sm:gap-1.5 lg:h-96" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className={cn("grow transition-[background-color,opacity] duration-300", i < n ? "bg-[#0e8c9c] dark:bg-[#35bccb]" : "bg-foreground/8")} style={{ height: `${((i + 1) / 20) * 100}%` }} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** The usual shape of a CC-CV charge. It explains the idea and is not a measurement of a pack. */
function Curve() {
  const { t } = useSite();
  const [at, setAt] = useState(38);
  const cv = 78;
  const x = (k) => 40 + k * 9.2;
  const current = (k) => (k <= cv ? 1 : Math.exp(-(k - cv) / 7));
  const volts = (k) => (k >= cv ? 1 : 0.46 + 0.3 * (1 - Math.exp(-k / 7)) + 0.24 * (k / cv) ** 5);
  const line = (f) => Array.from({ length: 101 }, (_, k) => `${k ? "L" : "M"}${x(k)} ${370 - f(k) * 300}`).join("");
  const steady = at <= cv;
  return (
    <section className="dark relative border-b border-white/8 bg-[#060c13] py-16 text-foreground lg:py-32">
      <div className="wrap">
        <Head title={t("A charge in two parts", "দুই ধাপে চার্জ")} text={t("Our packs charge with the CC-CV method: first a steady current, then a steady voltage.", "আমাদের ব্যাটারি CC-CV পদ্ধতিতে চার্জ হয়: প্রথমে স্থির কারেন্ট, তারপর স্থির ভোল্টেজ।")} className="[&_p]:text-[#b4c3cf]" />
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <div>
            <svg viewBox="0 0 1000 400" className="w-full overflow-visible" role="img" aria-label={t("Current stays level and then falls, while voltage climbs and then stays level", "কারেন্ট স্থির থেকে পরে কমে, আর ভোল্টেজ বেড়ে পরে স্থির হয়")}>
              <rect x={x(cv)} y="30" width={x(100) - x(cv)} height="340" fill="#fff" opacity="0.05" />
              <path d="M40 370H960" stroke="#fff" opacity="0.25" />
              <path d={line(current)} fill="none" stroke="#f6c945" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <path d={line(volts)} fill="none" stroke="#35bccb" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <path d={`M${x(at)} 30V370`} stroke="#fff" opacity="0.5" strokeDasharray="4 5" />
              <circle cx={x(at)} cy={370 - current(at) * 300} r="8" fill="#f6c945" stroke="#060c13" strokeWidth="3" />
              <circle cx={x(at)} cy={370 - volts(at) * 300} r="8" fill="#35bccb" stroke="#060c13" strokeWidth="3" />
            </svg>
            <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(+e.target.value)} aria-label={t("Move through the charge", "চার্জের সময় ধরে এগোন")} className="mx-[4%] w-[92%]!" style={{ "--at": `${at}%` }} />
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <span className="flex items-center gap-2.5"><span className="h-0.5 w-6 bg-[#f6c945]" />{t("Current", "কারেন্ট")}</span>
              <span className="flex items-center gap-2.5"><span className="h-0.5 w-6 bg-[#35bccb]" />{t("Voltage", "ভোল্টেজ")}</span>
              <span className="text-[#9fb1bf]">{t("Shows the principle, not a measurement", "ধারণা বোঝানোর জন্য, পরিমাপ নয়")}</span>
            </div>
          </div>
          <div aria-live="polite" className="self-center">
            <h3 className="text-2xl font-normal lg:text-4xl">{steady ? t("Steady current", "স্থির কারেন্ট") : t("Steady voltage", "স্থির ভোল্টেজ")}</h3>
            <p className="mt-4 text-[#b4c3cf] lg:text-lg">
              {steady
                ? t("The charger pushes the same current all the way, and the voltage climbs. Most of the energy goes in here.", "চার্জার একই কারেন্ট দিতে থাকে, আর ভোল্টেজ বাড়ে। বেশির ভাগ শক্তি এই ধাপেই জমা হয়।")
                : t("The voltage has reached its limit: 58.4V or 73V. It is held there while the current fades and the cells fill up.", "ভোল্টেজ সীমায় পৌঁছেছে: 58.4V বা 73V। সেখানেই স্থির থাকে, কারেন্ট কমে আসে আর সেল পূর্ণ হয়।")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Heat() {
  const { t } = useSite();
  const at = (c) => ((c + 25) / 90) * 100;
  const bars = [
    [t("Charge", "চার্জ"), 0, 45, "bg-[#f6c945]"],
    [t("Drive", "চলা"), -20, 55, "bg-[#0e8c9c] dark:bg-[#35bccb]"],
  ];
  return (
    <section className="wrap py-16 lg:py-32">
      <Head title={t("Made for the heat of the road", "রাস্তার গরমের জন্য তৈরি")} text={t("Charge between 0 and 45°C and drive between −20 and 55°C. After a hot day, let the pack cool in the shade before you plug it in.", "0 থেকে 45°C তাপমাত্রায় চার্জ দিন, −20 থেকে 55°C পর্যন্ত চালান। গরমের দিনে চার্জ দেওয়ার আগে ব্যাটারি ছায়ায় ঠান্ডা হতে দিন।")} />
      <Reveal className="grid gap-9">
        {bars.map(([name, a, b, color]) => (
          <div key={name}>
            <p className="mb-3 flex justify-between text-lg">
              {name}
              <span className="tabular-nums">{String(a).replace("-", "−")}–{b}°C</span>
            </p>
            <div className="relative h-14 bg-foreground/6 lg:h-20">
              <span className={cn("absolute inset-y-0", color)} style={{ left: `${at(a)}%`, right: `${100 - at(b)}%` }} />
            </div>
          </div>
        ))}
        <div className="relative h-6 text-sm tabular-nums text-muted-foreground" aria-hidden="true">
          {[-20, 0, 20, 40, 60].map((c) => (
            <span key={c} className="absolute -translate-x-1/2" style={{ left: `${at(c)}%` }}>{String(c).replace("-", "−")}°</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

const still = window.matchMedia("(prefers-reduced-motion: reduce)");
/** The opened pack turns slowly from side to side while its cells fill. */
const drift = () => {
  const k = still.matches ? 0 : performance.now() / 1000;
  return { open: 1, lift: 1, charge: 0.55 - 0.45 * Math.cos(k * 0.5), yaw: -0.55 + 0.22 * Math.sin(k * 0.35) };
};

/** Twenty cells with a light passing along them, the way the BMS reads one after another. */
function Bms() {
  const { t } = useSite();
  const jobs = [
    [BatteryChargingIcon, t("While it charges", "চার্জের সময়"), t("Stops the charge when the cells are full, so none is pushed too far.", "সেল পূর্ণ হলে চার্জ বন্ধ করে, যাতে কোনো সেলে বেশি চাপ না পড়ে।")],
    [PowerOffIcon, t("While you drive", "চলার সময়"), t("Cuts the power at the lower limit, 40V or 50V, before a cell runs too low.", "নিচের সীমা 40V বা 50V এ পৌঁছালে পাওয়ার বন্ধ করে, যাতে সেল অতিরিক্ত খালি না হয়।")],
    [ActivityIcon, t("Cell by cell", "প্রতিটি সেলে"), t("Watches the cells one by one, because a line of cells is only as strong as its weakest.", "প্রতিটি সেল আলাদা করে দেখে, কারণ একটি দুর্বল সেল পুরো সারিকে দুর্বল করে।")],
  ];
  return (
    <section className="dark relative overflow-hidden bg-[#0a1621] py-16 text-foreground lg:py-32">
      <div className="call-glow absolute inset-0" aria-hidden="true" />
      <Lines />
      <div className="wrap relative">
        <Head title={t("The BMS never looks away", "BMS সব সময় নজরে রাখে")} text={t("The battery management system is a small computer inside every pack.", "প্রতিটি ব্যাটারির ভেতরে থাকা ছোট একটি কম্পিউটার হলো ব্যাটারি ম্যানেজমেন্ট সিস্টেম।")} className="[&_p]:text-[#b4c3cf]" />
        <Reveal className="border border-white/12 bg-[#060c13]/70 p-4 sm:p-8" aria-hidden="true">
          <div className="grid grid-cols-10 gap-1.5 sm:gap-2.5 lg:grid-cols-20">
            {Array.from({ length: 20 }, (_, i) => (
              <span key={i} className="grid gap-1.5">
                <span className="mx-auto h-1.5 w-1/2 bg-white/25" />
                <span className="watch-cell grid h-16 place-items-end bg-[#35bccb]/20 p-1 text-[0.65rem] tabular-nums text-white/80 sm:h-24 sm:p-2 sm:text-xs lg:h-36" style={{ "--wait": `${i * 0.2}s` }}>{i + 1}</span>
              </span>
            ))}
          </div>
        </Reveal>
        <dl className="mt-10 grid gap-9 lg:mt-14 lg:grid-cols-3 lg:gap-14">
          {jobs.map(([icon, a, b], i) => (
            <Reveal key={a} wait={i * 0.08} className="border-t border-white/20 pt-6">
              <dt className="flex items-center gap-3.5 text-xl lg:text-2xl"><Icon icon={icon} className="text-2xl text-teal" />{a}</dt>
              <dd className="mt-3 text-[#b4c3cf] lg:text-lg">{b}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function Technology() {
  const { t } = useSite();
  const title = t("What makes a pack last", "যা ব্যাটারিকে টেকসই করে");
  const text = t("The cell, the charge and the electronics that look after both.", "সেল, চার্জ আর দুটোর যত্ন নেওয়া ইলেকট্রনিকস।");
  useSeo(t("Technology", "প্রযুক্তি"), text);
  const why = [
    [ThermometerSunIcon, t("Calm when it is warm", "গরমেও স্থিতিশীল"), t("Among lithium cells, LiFePO₄ is known for staying stable when it gets warm. That matters under the seat of a working easy-bike.", "লিথিয়াম সেলের মধ্যে LiFePO₄ গরমেও স্থিতিশীল থাকার জন্য পরিচিত। সারাদিন চলা ইজি বাইকের জন্য তা জরুরি।")],
    [LayersIcon, t("An even pull", "সমান টান"), t("It holds its voltage nearly level until the charge is almost gone, so the bike pulls the same in the afternoon as in the morning.", "চার্জ প্রায় শেষ না হওয়া পর্যন্ত ভোল্টেজ প্রায় সমান থাকে, তাই বিকেলেও বাইক সকালের মতোই টানে।")],
    [DropletOffIcon, t("No water to top up", "পানি দিতে হয় না"), t("The cells are sealed. There is nothing to refill and nothing to spill.", "সেলগুলো সিল করা। পানি দেওয়ার বা উপচে পড়ার ঝামেলা নেই।")],
  ];
  const art = (
    <div className="relative">
      <Pack3D pack={batteries[2]} state={drift} label={t("The inside of a MyPower 64V pack: 20 cells filling with charge", "মাই পাওয়ার 64V ব্যাটারির ভেতরে ২০টি সেল চার্জ হচ্ছে")} className="h-[20rem] sm:h-[26rem] lg:h-[34rem]" />
      <p className="text-right text-xs text-[#8a9caa]">{t("Illustration of the inside", "ভেতরের অংশটি বোঝানোর জন্য আঁকা")}</p>
    </div>
  );
  return (
    <>
      <PageHead title={title} text={text} crumb={t("Technology", "প্রযুক্তি")} art={art} className="pb-10 lg:pb-10 lg:pt-32" />
      <section className="wrap py-16 lg:py-32">
        <Head title={t("Why LiFePO₄", "কেন LiFePO₄")} text={t("The name is short for lithium iron phosphate, the material inside every cell we use.", "নামটির মানে লিথিয়াম আয়রন ফসফেট, আমাদের প্রতিটি সেলের ভেতরের উপাদান।")} />
        <div className="grid gap-3 sm:gap-5 lg:grid-cols-3">
          {why.map(([icon, a, b], i) => (
            <IconCard key={a} icon={icon} title={a} wait={i * 0.08} className="lg:p-10"><p className="lg:text-lg">{b}</p></IconCard>
          ))}
        </div>
      </section>
      <div className="border-t bg-secondary/60"><Ladder /></div>
      <Curve />
      <Bms />
      <Heat />
      <CallBand />
    </>
  );
}
