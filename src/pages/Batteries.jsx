import { CheckIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { BatteryPhoto, CallBand, Head, More, PageHead, Reveal } from "@/components/site/parts";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { useSeo, useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Voltage and bay length decide the pack. The ruler shows why one does not fit. */
function Fit() {
  const { t } = useSite();
  const [volts, setVolts] = useState(64);
  const [bay, setBay] = useState(900);
  const min = 600;
  const max = 1100;
  const best = batteries.filter((p) => p.volts === volts && p.len <= bay).at(-1);
  return (
    <section id="fit" className="wrap py-16 lg:py-32">
      <Head title={t("Find your fit", "সঠিক ব্যাটারি খুঁজুন")} text={t("Read the voltage on your motor controller and measure the length of the battery bay.", "মোটর কন্ট্রোলারে লেখা ভোল্টেজ দেখুন এবং ব্যাটারি রাখার জায়গার দৈর্ঘ্য মাপুন।")} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div className="grid content-start gap-10">
          <fieldset>
            <legend className="mb-3 font-medium">{t("Controller voltage", "কন্ট্রোলারের ভোল্টেজ")}</legend>
            <div className="grid grid-cols-2 gap-3">
              {[51.2, 64].map((v) => (
                <label key={v} className={cn("cursor-pointer border p-5 text-2xl tabular-nums transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring lg:text-3xl", v === volts ? "border-foreground bg-primary text-primary-foreground" : "border-input hover:border-foreground/50")}>
                  <input type="radio" name="volts" className="sr-only" checked={v === volts} onChange={() => setVolts(v)} />
                  {v}V
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="flex items-baseline justify-between gap-4">
              <span className="font-medium">{t("Length of the battery bay", "ব্যাটারি রাখার জায়গার দৈর্ঘ্য")}</span>
              <output className="shrink-0 text-2xl tabular-nums">{bay} mm</output>
            </span>
            <input type="range" min={min} max={max} step={5} value={bay} onChange={(e) => setBay(+e.target.value)} className="mt-3" style={{ "--at": `${((bay - min) / (max - min)) * 100}%` }} />
          </label>
          <div aria-live="polite" className="border-t pt-6">
            {best ? (
              <>
                <p className="text-xl lg:text-2xl">{t(`Your pack: ${best.name}`, `আপনার ব্যাটারি: ${best.name}`)}</p>
                <p className="mt-2 text-muted-foreground">{t(`${best.kwh} kWh, with ${bay - best.len} mm to spare. The bay also needs 435 mm of width and 255 mm of height.`, `${best.kwh} kWh, ফাঁকা থাকবে ${bay - best.len} মিমি। জায়গাটির প্রস্থ 435 ও উচ্চতা 255 মিমি হতে হবে।`)}</p>
                <More to={`/batteries/${best.slug}`} className="mt-5">{t("See this battery", "এই ব্যাটারি দেখুন")}</More>
              </>
            ) : (
              <>
                <p className="text-xl lg:text-2xl">{t("None of our packs fits this bay", "এই জায়গায় আমাদের কোনো ব্যাটারি বসবে না")}</p>
                <p className="mt-2 text-muted-foreground">{t("Measure it once more, or send us a photo. We will look at it with you.", "আরেকবার মেপে দেখুন, অথবা একটি ছবি পাঠান। আমরা একসঙ্গে দেখে নেব।")}</p>
                <More to="/query?topic=fit" className="mt-5">{t("Send a query", "কোয়েরি পাঠান")}</More>
              </>
            )}
          </div>
        </div>
        <div className="relative self-start pt-9">
          <span className="absolute inset-y-0 z-10 border-l-2 border-dashed border-teal transition-[left] duration-200" style={{ left: `${(bay / max) * 100}%` }} aria-hidden="true">
            <span className="absolute right-2 top-0 whitespace-nowrap text-sm text-teal">{t("End of the bay", "জায়গার শেষ")}</span>
          </span>
          <ul className="border-l-2 border-foreground/70">
            {batteries.map((p) => {
              const wrong = p.volts !== volts;
              const over = p.len - bay;
              const ok = !wrong && over <= 0;
              return (
                <li key={p.slug} className="py-5">
                  <div className={cn("transition-opacity duration-500", !ok && "opacity-25")} style={{ width: `${(p.len / max) * 100}%` }}>
                    <BatteryPhoto pack={p} alt="" sizes="(min-width: 1024px) 44rem, 88vw" loading="lazy" />
                  </div>
                  <p className="mt-3 flex flex-wrap items-center gap-x-3 pl-4 tabular-nums">
                    <span className="font-medium">{p.name}</span>
                    <span className={cn("flex items-center gap-1.5 text-sm", ok ? "text-success" : "text-muted-foreground")}>
                      {ok && <Icon icon={CheckIcon} />}
                      {ok ? t("Fits", "বসবে") : wrong ? t("Different voltage", "ভোল্টেজ আলাদা") : t(`${over} mm too long`, `${over} মিমি বেশি লম্বা`)}
                    </span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Compare() {
  const { t } = useSite();
  const rows = [
    [t("Voltage", "ভোল্টেজ"), (p) => `${p.volts}V`],
    [t("Capacity", "ক্যাপাসিটি"), (p) => `${p.ah}Ah`],
    [t("Energy", "মোট শক্তি"), (p) => `${p.kwh} kWh`],
    [t("Cells", "সেল"), (p) => `${p.cells}S (3.2V × ${p.cells})`],
    [t("Full charge at 30A", "30A চার্জারে ফুল চার্জ"), (p) => t(`${p.hours.join("–")} hours`, `${p.hours.join("–")} ঘণ্টা`)],
    [t("Full charge voltage", "ফুল চার্জ ভোল্টেজ"), (p) => `${p.full}V`],
    [t("Cut-off voltage", "কাট-অফ ভোল্টেজ"), (p) => `${p.cutoff}V`],
    [t("Size", "মাপ"), (p) => p.size],
    [t("Weight", "ওজন"), (p) => `${p.kg} kg`],
  ];
  return (
    <div className="-mx-5 overflow-x-auto px-5">
      <table className="w-full min-w-[46rem] table-fixed text-left tabular-nums">
        <thead>
          <tr className="align-bottom">
            <td className="w-[22%]" />
            {batteries.map((p) => (
              <th key={p.slug} scope="col" className="pb-6 pr-6 font-normal">
                <Link to={`/batteries/${p.slug}`} className="group block">
                  <span className="block" style={{ width: `${(p.len / 955) * 100}%` }}>
                    <BatteryPhoto pack={p} alt="" sizes="20rem" loading="lazy" className="studio" />
                  </span>
                  <span className="mt-6 block text-xl transition-colors group-hover:text-teal lg:text-2xl">{p.name}</span>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, value]) => (
            <tr key={name} className="border-t">
              <th scope="row" className="py-4 pr-4 font-normal text-muted-foreground">{name}</th>
              {batteries.map((p) => (
                <td key={p.slug} className="py-4 pr-6">{value(p)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Batteries() {
  const { t } = useSite();
  const title = t("Batteries for easy-bikes", "ইজি বাইকের ব্যাটারি");
  const text = t("Three LiFePO₄ packs with a built-in BMS. One for 51.2V bikes, two for 64V.", "বিল্ট-ইন BMS সহ তিনটি LiFePO₄ ব্যাটারি। একটি 51.2V, দুটি 64V ইজি বাইকের জন্য।");
  useSeo(title, text);
  return (
    <>
      <PageHead title={title} text={text} crumb={t("Batteries", "ব্যাটারি")}>
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-3 sm:items-end lg:mt-20">
          {batteries.map((p, i) => (
            <Link key={p.slug} to={`/batteries/${p.slug}`} className="rise group" style={{ "--wait": `${0.2 + i * 0.1}s` }}>
              <span className="block transition-transform duration-700 ease-out group-hover:-translate-y-2" style={{ width: `${(p.len / 955) * 100}%` }}>
                <BatteryPhoto pack={p} alt="" sizes="(min-width: 640px) 30vw, 92vw" className="studio" />
              </span>
              <span className="mt-6 flex items-baseline justify-between gap-3 border-t border-white/20 pt-4 transition-colors group-hover:border-teal">
                <span className="text-xl tabular-nums lg:text-2xl">{p.name}</span>
                <span className="tabular-nums text-[#9fb1bf]">{p.kwh} kWh</span>
              </span>
            </Link>
          ))}
        </div>
      </PageHead>
      <Fit />
      <section className="border-t bg-secondary/60 py-16 lg:py-32">
        <div className="wrap">
          <Head title={t("Every number, side by side", "সব তথ্য পাশাপাশি")} />
          <Reveal>
            <Compare />
          </Reveal>
          <p className="mt-6 text-sm text-muted-foreground">{t("Sizes, weights and charging times are approximate.", "মাপ, ওজন ও চার্জের সময় আনুমানিক।")}</p>
        </div>
      </section>
      <CallBand />
    </>
  );
}
