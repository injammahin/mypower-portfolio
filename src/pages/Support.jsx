import { BatteryWarningIcon, CameraIcon, HeadsetIcon, LockIcon, MessageCircleQuestionIcon, PhoneIcon, PlugZapIcon, SearchCheckIcon, ThermometerIcon, UsersIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Ask, BatteryPhoto, CallBand, Head, IconCard, Lines, Months, PageHead, Reveal } from "@/components/site/parts";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Field, Input } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { faqs } from "@/data/site";
import { useSeo, useSite } from "@/lib/site";
import { clamp, cn } from "@/lib/utils";

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** The same day some months later, or the last day of that month when it is shorter. */
const later = (d, months) => {
  const day = new Date(d.getFullYear(), d.getMonth() + months, 1);
  day.setDate(Math.min(d.getDate(), new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate()));
  return day;
};

/** Type the day of purchase and see how long the guarantee and the warranty run. */
function Dates() {
  const { t, lang } = useSite();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [value, setValue] = useState(iso(later(today, -12)));
  const [y, m, d] = value.split("-").map(Number);
  const start = y > 2000 && m && d ? new Date(y, m - 1, d) : null;
  const ok = start && start <= today;
  const one = ok && later(start, 30);
  const two = ok && later(start, 50);
  const show = (x) => x.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const at = ok ? clamp((today - start) / (two - start)) * 100 : 0;
  const state = !ok ? "" : today <= one ? t("Your guarantee is running", "আপনার গ্যারান্টি চলছে") : today <= two ? t("Your warranty is running", "আপনার ওয়ারেন্টি চলছে") : t("The 50 months are over", "৫০ মাস শেষ হয়েছে");
  return (
    <div className="grid border bg-card lg:grid-cols-[1fr_1.7fr]">
      <div className="p-6 lg:p-10">
        <h3 className="text-2xl font-normal">{t("Check your dates", "আপনার মেয়াদ দেখুন")}</h3>
        <p className="mb-7 mt-2 text-muted-foreground">{t("The date is on your receipt.", "তারিখটি রসিদে লেখা আছে।")}</p>
        <Field label={t("The day you bought the battery", "ব্যাটারি কেনার তারিখ")} error={value && !ok ? t("Choose a day that is not in the future", "আজ বা আগের কোনো তারিখ দিন") : ""}>
          <Input type="date" max={iso(today)} value={value} onChange={(e) => setValue(e.target.value)} />
        </Field>
      </div>
      <div className="dark relative overflow-hidden bg-[#0a1621] p-6 text-foreground lg:p-10" aria-live="polite">
        <div className="call-glow absolute inset-0" aria-hidden="true" />
        {ok ? (
          <div className="relative">
            <p className="text-2xl lg:text-3xl">{state}</p>
            <div className="relative mb-7 mt-12 flex h-4 gap-1" aria-hidden="true">
              <span className="w-3/5 bg-[#f6c945]" />
              <span className="w-2/5 bg-[#35bccb]" />
              <span className="absolute -bottom-2 -top-2 w-0.5 bg-white transition-[left] duration-700" style={{ left: `${at}%` }}>
                <span className={cn("absolute bottom-full mb-1 whitespace-nowrap text-sm", at > 85 ? "right-0" : at < 10 ? "left-0" : "-translate-x-1/2")}>{today <= two ? t("Today", "আজ") : t("Ended", "শেষ")}</span>
              </span>
            </div>
            <dl className="grid gap-5 sm:grid-cols-[3fr_2fr]">
              {[
                [t("Guarantee until", "গ্যারান্টি শেষ"), one, "bg-[#f6c945]"],
                [t("Warranty until", "ওয়ারেন্টি শেষ"), two, "bg-[#35bccb]"],
              ].map(([name, date, color]) => (
                <div key={name}>
                  <dt className="flex items-center gap-2.5 text-sm text-[#9fb1bf]"><span className={cn("size-2.5", color)} />{name}</dt>
                  <dd className="mt-1 text-xl lg:text-2xl">{show(date)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 text-sm text-[#9fb1bf]">{t("Worked out from 30 and 50 months. Your receipt and the written terms decide.", "৩০ ও ৫০ মাস ধরে হিসাব করা। রসিদ ও লিখিত শর্তই চূড়ান্ত।")}</p>
          </div>
        ) : (
          <p className="relative text-xl text-[#b4c3cf]">{t("Choose the date to see your guarantee and warranty.", "গ্যারান্টি ও ওয়ারেন্টি দেখতে তারিখ দিন।")}</p>
        )}
      </div>
    </div>
  );
}

export default function Support() {
  const { t, pick } = useSite();
  const title = t("We are still here after you buy", "কেনার পরেও আমরা পাশে আছি");
  useSeo(t("Support", "সাপোর্ট"), t("Warranty, battery care and answers to common questions.", "ওয়ারেন্টি, ব্যাটারির যত্ন ও সাধারণ প্রশ্নের উত্তর।"));
  const jumps = [
    ["/query?topic=warranty", BatteryWarningIcon, t("Report a problem", "সমস্যা জানান")],
    ["#warranty", SearchCheckIcon, t("Check your warranty", "ওয়ারেন্টি দেখুন")],
    ["#care", PlugZapIcon, t("Battery care", "ব্যাটারির যত্ন")],
    ["#faq", MessageCircleQuestionIcon, t("Questions", "প্রশ্নোত্তর")],
  ];
  const steps = [
    [PhoneIcon, t("Contact us", "যোগাযোগ করুন"), t("Call or write, and tell us what the battery is doing.", "কল করুন বা লিখুন, ব্যাটারির সমস্যাটি জানান।")],
    [CameraIcon, t("Send the details", "তথ্য পাঠান"), t("A photo of the label, the date you bought it and your receipt.", "লেবেলের ছবি, কেনার তারিখ ও রসিদ।")],
    [HeadsetIcon, t("We check it", "আমরা দেখি"), t("Our team looks at the case and tells you what happens next.", "আমাদের টিম বিষয়টি দেখে পরের ধাপ জানাবে।")],
  ];
  const care = [
    [PlugZapIcon, t("Use a matching charger", "সঠিক চার্জার ব্যবহার করুন"), t("A CC-CV charger for LiFePO₄: 58.4V for the 51.2V pack, 73V for the 64V packs.", "LiFePO₄ এর CC-CV চার্জার: 51.2V ব্যাটারির জন্য 58.4V, 64V ব্যাটারির জন্য 73V।")],
    [ThermometerIcon, t("Charge it cool", "ঠান্ডা অবস্থায় চার্জ দিন"), t("Keep it between 0 and 45°C while it charges, out of the sun.", "চার্জের সময় তাপমাত্রা 0 থেকে 45°C রাখুন, রোদ থেকে দূরে।")],
    [LockIcon, t("Keep the case closed", "ঢাকনা খুলবেন না"), t("There is nothing inside for you to service. If something is wrong, call us.", "ভেতরে নিজে ঠিক করার মতো কিছু নেই। সমস্যা হলে আমাদের কল করুন।")],
    [UsersIcon, t("Lift it with two people", "দুজনে মিলে তুলুন"), t("The packs weigh 72 to 102 kg. Use both handles.", "ব্যাটারির ওজন 72 থেকে 102 কেজি। দুটি হাতলই ধরুন।")],
  ];
  return (
    <>
      <PageHead title={title} text={t("Every pack carries a 30-month guarantee and a 20-month warranty.", "প্রতিটি ব্যাটারিতে ৩০ মাস গ্যারান্টি ও ২০ মাস ওয়ারেন্টি।")} crumb={t("Support", "সাপোর্ট")} art={<Months />}>
        <ul className="mt-12 grid grid-cols-2 gap-3 lg:mt-20 lg:grid-cols-4 lg:gap-4">
          {jumps.map(([to, icon, name], i) => (
            <li key={to} className="rise" style={{ "--wait": `${0.2 + i * 0.07}s` }}>
              <Link to={to} className="group flex h-full min-h-28 flex-col justify-between gap-5 border border-white/12 bg-[#0c1926]/80 p-4 transition-colors hover:border-teal sm:p-6 lg:min-h-36">
                <Icon icon={icon} className="text-3xl text-teal" />
                <span className="leading-tight sm:text-lg">{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </PageHead>

      <section id="warranty" className="wrap py-16 lg:py-32">
        <Head title={t("How long are you covered?", "কত দিন কভারেজ আছে?")} />
        <Reveal><Dates /></Reveal>
        <Head title={t("If something goes wrong", "কোনো সমস্যা হলে")} className="mt-20 lg:mt-32">
          <Ask topic="warranty">{t("Report a problem", "সমস্যা জানান")}</Ask>
        </Head>
        <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-14">
          <span className="absolute left-7 top-0 h-full w-px bg-border lg:left-0 lg:top-7 lg:h-px lg:w-full" aria-hidden="true" />
          {steps.map(([icon, a, b], i) => (
            <Reveal as="li" key={a} wait={i * 0.1} className="relative flex gap-6 lg:block">
              <span className="relative grid size-14 shrink-0 place-items-center border border-teal bg-background text-2xl text-teal">
                <Icon icon={icon} />
                <span className="absolute -right-2.5 -top-2.5 grid size-6 place-items-center bg-[#22bccf] text-sm tabular-nums text-[#04121c]">{i + 1}</span>
              </span>
              <span className="block lg:mt-8">
                <h3 className="text-2xl font-normal">{a}</h3>
                <p className="mt-1.5 max-w-[36ch] text-muted-foreground lg:text-lg">{b}</p>
              </span>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="care" className="border-y bg-secondary/60 py-16 lg:py-32">
        <div className="wrap grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <Reveal className="dark stage relative min-h-80 overflow-hidden p-7 text-foreground lg:p-10">
            <Lines />
            <h2 className="h-section relative">{t("Look after your battery", "ব্যাটারির যত্ন নিন")}</h2>
            <BatteryPhoto pack={batteries[2]} alt="" loading="lazy" sizes="40rem" className="absolute bottom-8 left-8 w-[150%] max-w-none" />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
            {care.map(([icon, a, b], i) => (
              <IconCard key={a} icon={icon} title={a} wait={(i % 2) * 0.08}>{b}</IconCard>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="wrap grid gap-x-24 gap-y-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-32">
        <Reveal className="self-start lg:sticky lg:top-32">
          <h2 className="h-section">{t("Questions we often hear", "যে প্রশ্নগুলো বেশি আসে")}</h2>
          <p className="mt-4 text-muted-foreground lg:text-lg">{t("Yours is not here? Ask us.", "আপনার প্রশ্নটি নেই? আমাদের জিজ্ঞাসা করুন।")}</p>
          <Ask variant="outline" topic="other" className="mt-6" />
        </Reveal>
        <Accordion type="single" collapsible defaultValue="0" className="border-t [&_button]:py-6 [&_button]:lg:text-xl">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q.en} value={String(i)} title={pick(q)}>
              {pick(a)}
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <CallBand />
    </>
  );
}
