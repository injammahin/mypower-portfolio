import { ArrowRightIcon, ArrowUpRightIcon, BatteryChargingIcon, Building2Icon, MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Ask, Head, Lines, PageHead, Reveal, useSeen } from "@/components/site/parts";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { company, faqs, wa, whatsappIcon } from "@/data/site";
import { allRight, send } from "@/lib/send";
import { useSeo, useSite } from "@/lib/site";
import { cn, normalizeMobile } from "@/lib/utils";

/** The map loads only when the reader comes near it. */
function Map() {
  const { t, lang } = useSite();
  const [ref, near] = useSeen("400px");
  return (
    <div ref={ref} className="relative min-h-80 bg-secondary lg:min-h-[36rem]">
      {near && <iframe title={t("Map to the head office", "হেড অফিসের ম্যাপ")} src={`https://www.google.com/maps?q=${encodeURIComponent(company.address.en)}&hl=${lang}&z=15&output=embed`} className="absolute inset-0 size-full border-0 dark:[filter:invert(.9)_hue-rotate(180deg)_saturate(.6)]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
    </div>
  );
}

function Message() {
  const { t } = useSite();
  const [v, setV] = useState({ name: "", mobile: "", text: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const bind = (k) => ({
    name: k,
    value: v[k],
    onChange: (e) => {
      setV({ ...v, [k]: e.target.value });
      setErrors({ ...errors, [k]: undefined });
      setDone(false);
    },
  });
  const submit = (how) => (e) => {
    e.preventDefault();
    const mobile = normalizeMobile(v.mobile);
    const wrong = {
      ...(!v.name.trim() && { name: t("Enter your name", "আপনার নাম লিখুন") }),
      ...(!mobile && { mobile: t("Enter an 11-digit mobile number, like 01711000000", "১১ সংখ্যার মোবাইল নম্বর দিন, যেমন 01711000000") }),
      ...(!v.text.trim() && { text: t("Write your message", "আপনার কথা লিখুন") }),
    };
    setErrors(wrong);
    if (!allRight(wrong)) return;
    send(how, t("Message from the website", "ওয়েবসাইট থেকে মেসেজ"), `${v.text.trim()}\n\n${v.name.trim()}\n${mobile}`);
    setDone(true);
  };
  return (
    <form noValidate onSubmit={submit("whatsapp")} className="grid gap-5 border bg-card p-6 shadow-[0_40px_80px_-50px_rgb(10_27_46/.5)] sm:grid-cols-2 sm:p-10">
      <h2 className="text-2xl font-normal sm:col-span-2 lg:text-3xl">{t("Write a short message", "ছোট করে লিখুন")}</h2>
      <Field label={t("Name", "নাম")} error={errors.name}>
        <Input autoComplete="name" {...bind("name")} />
      </Field>
      <Field label={t("Mobile number", "মোবাইল নম্বর")} error={errors.mobile}>
        <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" {...bind("mobile")} />
      </Field>
      <Field label={t("Message", "মেসেজ")} error={errors.text} className="sm:col-span-2">
        <Textarea rows={5} {...bind("text")} />
      </Field>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit" size="lg" className="max-sm:w-full">
          <Icon icon={whatsappIcon} className="text-lg" />
          {t("Send on WhatsApp", "হোয়াটসঅ্যাপে পাঠান")}
        </Button>
        <Button size="lg" variant="outline" className="max-sm:w-full" onClick={submit("mail")}>
          <Icon icon={MailIcon} />
          {t("Send by email", "ইমেইলে পাঠান")}
        </Button>
      </div>
      <p role="status" className={cn("text-sm sm:col-span-2", done ? "text-success" : "text-muted-foreground")}>
        {done ? t("Your message is ready in the app that opened. Press send there.", "অ্যাপে আপনার মেসেজ তৈরি আছে। সেখানে সেন্ড চাপুন।") : t("Your message opens in the app you choose. Press send there.", "আপনার বেছে নেওয়া অ্যাপে মেসেজটি খুলবে। সেখানে সেন্ড চাপুন।")}
      </p>
    </form>
  );
}

export default function Contact() {
  const { t, pick } = useSite();
  const title = t("Talk to a person", "সরাসরি কথা বলুন");
  const intro = t("Call, write or visit us in Dhanmondi, Dhaka.", "কল করুন, লিখুন, অথবা ঢাকার ধানমন্ডিতে চলে আসুন।");
  useSeo(t("Contact", "যোগাযোগ"), intro);
  const ways = [
    [PhoneIcon, t("Call us", "কল করুন"), company.phone, `tel:${company.phone}`],
    [whatsappIcon, "WhatsApp", company.phone, wa()],
    [MailIcon, t("Email", "ইমেইল"), company.email, `mailto:${company.email}`],
  ];
  const topics = [
    [BatteryChargingIcon, t("Find the right battery", "সঠিক ব্যাটারি খুঁজুন"), t("Tell us the voltage and the space you have.", "ভোল্টেজ ও জায়গার মাপ জানান।"), "fit"],
    [Building2Icon, t("Become a dealer", "ডিলার হতে চান"), t("Order several packs or products together.", "একসঙ্গে একাধিক ব্যাটারি বা পণ্য অর্ডার করুন।"), "bulk"],
    [ShieldCheckIcon, t("Use your warranty", "ওয়ারেন্টি নিতে চান"), t("Send the label, the date and the problem.", "লেবেল, তারিখ ও সমস্যাটি পাঠান।"), "warranty"],
  ];
  return (
    <>
      <PageHead title={title} text={intro} crumb={t("Contact", "যোগাযোগ")} actions={<Ask />}>
        <ul className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {ways.map(([icon, name, text, href], i) => (
            <li key={name} className="rise min-w-0" style={{ "--wait": `${0.25 + i * 0.08}s` }}>
              <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} className="group flex h-full items-center gap-5 border border-white/12 bg-[#0c1926]/80 p-5 transition-colors hover:border-teal lg:block lg:p-8">
                <span className="grid size-12 shrink-0 place-items-center bg-[#22bccf]/12 text-2xl text-teal transition-colors duration-500 group-hover:bg-[#22bccf] group-hover:text-[#04121c] lg:size-14">
                  <Icon icon={icon} />
                </span>
                <span className="min-w-0 lg:mt-12 lg:block">
                  <span className="block text-sm text-[#9fb1bf]">{name}</span>
                  <span className="mt-1 block break-words text-lg tabular-nums sm:text-xl lg:text-2xl">{text}</span>
                </span>
                <Icon icon={ArrowUpRightIcon} className="ml-auto text-xl text-[#9fb1bf] lg:hidden" />
              </a>
            </li>
          ))}
        </ul>
      </PageHead>

      <section className="wrap grid gap-x-20 gap-y-12 py-16 lg:grid-cols-[1fr_1.2fr] lg:py-28">
        <div>
          <Reveal>
            <h2 className="h-section">{t("What is it about?", "কোন বিষয়ে?")}</h2>
            <p className="mt-3 text-muted-foreground lg:text-lg">{t("These open a form with the right questions.", "এগুলোতে দরকারি প্রশ্নসহ ফর্ম খুলবে।")}</p>
          </Reveal>
          <ul className="mt-8 border-t">
            {topics.map(([icon, a, b, topic], i) => (
              <Reveal as="li" key={topic} wait={i * 0.06} className="border-b">
                <Link to={`/query?topic=${topic}`} className="group flex items-center gap-5 py-6">
                  <Icon icon={icon} className="text-3xl text-teal" />
                  <span className="min-w-0 grow">
                    <span className="block text-xl transition-colors group-hover:text-teal">{a}</span>
                    <span className="block text-muted-foreground">{b}</span>
                  </span>
                  <Icon icon={ArrowRightIcon} className="text-xl text-muted-foreground transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal wait={0.1}>
          <Message />
        </Reveal>
      </section>

      <section className="grid border-y lg:grid-cols-[1fr_1.6fr]">
        <div className="dark relative overflow-hidden bg-[#060c13] text-foreground">
          <div className="call-glow absolute inset-0" aria-hidden="true" />
          <Lines />
          <Reveal className="relative flex h-full flex-col justify-center px-5 py-16 lg:py-20 lg:pl-[max(1.25rem,calc((100vw-84rem)/2))] lg:pr-14">
            <Icon icon={MapPinIcon} className="text-4xl text-teal" />
            <h2 className="mt-6 text-3xl font-normal lg:text-4xl">{t("Head office", "হেড অফিস")}</h2>
            <address className="mt-4 max-w-[28ch] text-lg not-italic text-[#b4c3cf]">{pick(company.address)}</address>
            <p className="mt-3 text-[#9fb1bf]">{t("Please call before you come.", "আসার আগে একটি কল করুন।")}</p>
            <Button asChild size="lg" variant="accent" className="mt-8 self-start">
              <a href={company.map} target="_blank" rel="noopener">
                {t("Get directions", "পথ দেখুন")}
                <Icon icon={ArrowUpRightIcon} />
              </a>
            </Button>
          </Reveal>
        </div>
        <Map />
      </section>

      <section className="wrap py-16 lg:py-28">
        <Head title={t("Perhaps it is answered here", "উত্তরটি হয়তো এখানেই আছে")} />
        <Accordion type="single" collapsible className="border-t">
          {faqs.slice(0, 4).map(([q, a], i) => (
            <AccordionItem key={q.en} value={String(i)} title={pick(q)}>{pick(a)}</AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
