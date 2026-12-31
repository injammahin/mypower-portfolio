import { BatteryChargingIcon, Building2Icon, CheckIcon, CopyIcon, HandCoinsIcon, MailIcon, MessageCircleQuestionIcon, MinusIcon, PlusIcon, ShieldCheckIcon, TagIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { PageHead, Reveal } from "@/components/site/parts";
import { Picture } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { groups, products } from "@/data/products";
import { company, whatsappIcon } from "@/data/site";
import { allRight, send } from "@/lib/send";
import { useSeo, useSite } from "@/lib/site";
import { cn, normalizeMobile } from "@/lib/utils";

const Step = ({ n, title, text, children }) => (
  <Reveal as="section" className="relative pb-14 pl-0 sm:pl-20 lg:pb-20">
    <span className="absolute bottom-0 left-6 top-14 w-px bg-border max-sm:hidden" aria-hidden="true" />
    <span className="mb-4 grid size-12 place-items-center border border-teal bg-background text-xl tabular-nums text-teal sm:absolute sm:left-0 sm:top-0" aria-hidden="true">{n}</span>
    <h2 className="text-2xl font-normal lg:text-3xl">{title}</h2>
    {text && <p className="mt-1.5 text-muted-foreground">{text}</p>}
    <div className="mt-6">{children}</div>
  </Reveal>
);

function Form() {
  const { t, pick } = useSite();
  const [query] = useSearchParams();
  const topics = [
    ["price", TagIcon, t("Price and stock", "দাম ও স্টক")],
    ["fit", BatteryChargingIcon, t("Which battery fits", "কোন ব্যাটারি লাগবে")],
    ["bulk", Building2Icon, t("Dealer or bulk order", "ডিলার বা পাইকারি")],
    ["emi", HandCoinsIcon, t("EMI", "কিস্তি")],
    ["warranty", ShieldCheckIcon, t("Warranty or a problem", "ওয়ারেন্টি বা সমস্যা")],
    ["other", MessageCircleQuestionIcon, t("Something else", "অন্য বিষয়")],
  ];
  const first = products.find((p) => p.slug === query.get("product"));
  const [topic, setTopic] = useState(topics.some(([k]) => k === query.get("topic")) ? query.get("topic") : "price");
  const [items, setItems] = useState(first ? { [first.slug]: 1 } : {});
  const [group, setGroup] = useState(first?.group ?? "batteries");
  const [v, setV] = useState({ name: "", mobile: "", place: "", business: "", volts: query.get("volts") ?? "", bay: "", date: "", text: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState("");
  const option = first && query.get("option");
  const bind = (k) => ({
    name: k,
    value: v[k],
    onChange: (e) => {
      setV({ ...v, [k]: e.target.value });
      setErrors({ ...errors, [k]: undefined });
      setDone("");
    },
  });
  const count = (slug, n) => {
    const next = { ...items, [slug]: Math.min(999, n) };
    if (n < 1) delete next[slug];
    setItems(next);
    setErrors({ ...errors, items: undefined });
    setDone("");
  };
  const list = products.filter((p) => items[p.slug]);
  const topicName = topics.find(([k]) => k === topic)[2];
  const lines = [
    [t("About", "বিষয়"), topicName],
    ...list.map((p) => [`${items[p.slug]} ×`, `${pick(p.name)}${p === first && option ? ` (${option})` : ""}`]),
    ...(topic === "fit" ? [[t("Controller", "কন্ট্রোলার"), v.volts && `${v.volts}V`], [t("Battery bay", "ব্যাটারির জায়গা"), v.bay && `${v.bay} mm`]] : []),
    ...(topic === "bulk" ? [[t("Business", "প্রতিষ্ঠান"), v.business.trim()]] : []),
    ...(topic === "warranty" ? [[t("Bought on", "কেনার তারিখ"), v.date]] : []),
    [t("Name", "নাম"), v.name.trim()],
    [t("Mobile", "মোবাইল"), v.mobile.trim()],
    [t("Area", "এলাকা"), v.place.trim()],
  ].filter(([, x]) => x);
  const submit = (how) => async (e) => {
    e.preventDefault();
    const mobile = normalizeMobile(v.mobile);
    const wrong = {
      ...(["price", "bulk"].includes(topic) && !list.length && { items: t("Choose at least one product", "অন্তত একটি পণ্য বেছে নিন") }),
      ...(!v.name.trim() && { name: t("Enter your name", "আপনার নাম লিখুন") }),
      ...(!mobile && { mobile: t("Enter an 11-digit mobile number, like 01711000000", "১১ সংখ্যার মোবাইল নম্বর দিন, যেমন 01711000000") }),
      ...(["warranty", "other"].includes(topic) && !v.text.trim() && { text: t("Tell us a little more", "আরেকটু বিস্তারিত লিখুন") }),
    };
    setErrors(wrong);
    if (!allRight(wrong)) return;
    const body = [...lines.map(([a, b]) => (a.endsWith("×") ? `${a} ${b}` : `${a}: ${b}`)), v.text.trim() && `\n${v.text.trim()}`].filter(Boolean).join("\n");
    if (how === "copy") {
      try {
        await navigator.clipboard.writeText(body);
        setDone(t("Copied. Paste it in any app.", "কপি হয়েছে। যেকোনো অ্যাপে পেস্ট করুন।"));
      } catch {
        setDone(t("Your browser did not allow copying. Please use WhatsApp or email.", "ব্রাউজার কপি করতে দেয়নি। হোয়াটসঅ্যাপ বা ইমেইল ব্যবহার করুন।"));
      }
      return;
    }
    send(how, topicName, body);
    setDone(t("Your message is ready in the app that opened. Press send there.", "অ্যাপে আপনার মেসেজ তৈরি আছে। সেখানে সেন্ড চাপুন।"));
  };
  const step = "grid size-11 place-items-center transition-colors hover:bg-secondary";
  return (
    <form noValidate onSubmit={submit("whatsapp")} className="wrap grid gap-x-16 py-14 lg:grid-cols-[1.7fr_1fr] lg:py-24">
      <div className="min-w-0">
        <Step n="1" title={t("What do you want to know?", "কী জানতে চান?")}>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {topics.map(([k, icon, name]) => (
              <label key={k} className={cn("relative flex min-h-28 cursor-pointer flex-col justify-between gap-4 border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring sm:p-5", k === topic ? "border-teal bg-teal/8" : "border-input hover:border-foreground/50")}>
                <input type="radio" name="topic" value={k} className="sr-only" checked={k === topic} onChange={() => { setTopic(k); setErrors({}); setDone(""); }} />
                <Icon icon={icon} className={cn("text-2xl", k === topic ? "text-teal" : "text-muted-foreground")} />
                <span className="leading-tight">{name}</span>
                {k === topic && <Icon icon={CheckIcon} className="absolute right-3.5 top-3.5 text-teal" />}
              </label>
            ))}
          </div>
        </Step>

        <Step n="2" title={t("Which products?", "কোন পণ্য?")} text={["price", "bulk"].includes(topic) ? t("Choose one or more and set the quantity.", "এক বা একাধিক পণ্য বেছে পরিমাণ দিন।") : t("Choose them if you know. You can skip this.", "জানা থাকলে বেছে নিন। না জানলে বাদ দিন।")}>
          <div role="group" aria-label={t("Product group", "পণ্যের ধরন")} className="no-bar -mx-5 mb-4 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            {groups.map((g) => (
              <button key={g.id} type="button" aria-pressed={g.id === group} onClick={() => setGroup(g.id)} className={cn("min-h-10 shrink-0 whitespace-nowrap border px-4 text-sm transition-colors", g.id === group ? "border-foreground bg-primary text-primary-foreground" : "border-input hover:border-foreground/50")}>
                {pick(g.name)}
              </button>
            ))}
          </div>
          <ul className="grid gap-2.5">
            {products.filter((p) => p.group === group).map((p) => {
              const n = items[p.slug] ?? 0;
              return (
                <li key={p.slug} className={cn("flex items-center gap-3 border p-2.5 transition-colors sm:gap-5", n ? "border-teal bg-teal/6" : "border-border")}>
                  <span className="tile h-16 w-20 shrink-0 sm:h-20 sm:w-28">
                    <Picture product={p} sizes="8rem" className="p-2" />
                  </span>
                  <span className="min-w-0 grow leading-snug">
                    {pick(p.name)}
                    <span className="mt-0.5 block text-sm text-muted-foreground max-sm:hidden">{pick(p.short)}</span>
                  </span>
                  {n ? (
                    <span className="flex shrink-0 items-center border border-input bg-card">
                      <button type="button" className={step} aria-label={t("One less", "একটি কমান")} onClick={() => count(p.slug, n - 1)}><Icon icon={MinusIcon} /></button>
                      <output className="w-8 text-center tabular-nums">{n}</output>
                      <button type="button" className={step} aria-label={t("One more", "একটি বাড়ান")} onClick={() => count(p.slug, n + 1)}><Icon icon={PlusIcon} /></button>
                    </span>
                  ) : (
                    <Button variant="outline" className="h-11 shrink-0 max-sm:px-3.5" aria-label={t(`Add ${p.name.en}`, `${p.name.bn} যোগ করুন`)} onClick={() => count(p.slug, 1)}>
                      <Icon icon={PlusIcon} />
                      <span className="max-sm:hidden">{t("Add", "যোগ করুন")}</span>
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
          {errors.items && <p role="alert" className="mt-3 text-sm font-medium text-destructive">{errors.items}</p>}
        </Step>

        <Step n="3" title={t("How do we reach you?", "আপনার সঙ্গে যোগাযোগ")}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("Name", "নাম")} error={errors.name}>
              <Input autoComplete="name" {...bind("name")} />
            </Field>
            <Field label={t("Mobile number", "মোবাইল নম্বর")} error={errors.mobile}>
              <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" {...bind("mobile")} />
            </Field>
            <Field label={t("Area or district (optional)", "এলাকা বা জেলা (ঐচ্ছিক)")} className={topic === "bulk" || topic === "warranty" ? "" : "sm:col-span-2"}>
              <Input autoComplete="address-level2" {...bind("place")} />
            </Field>
            {topic === "bulk" && (
              <Field label={t("Business name (optional)", "প্রতিষ্ঠানের নাম (ঐচ্ছিক)")}>
                <Input autoComplete="organization" {...bind("business")} />
              </Field>
            )}
            {topic === "warranty" && (
              <Field label={t("Bought on (optional)", "কেনার তারিখ (ঐচ্ছিক)")}>
                <Input type="date" {...bind("date")} />
              </Field>
            )}
            {topic === "fit" && (
              <>
                <Field label={t("Controller voltage", "কন্ট্রোলারের ভোল্টেজ")}>
                  <Select options={[["", t("Not sure", "জানি না")], ["51.2", "51.2V"], ["64", "64V"]]} {...bind("volts")} />
                </Field>
                <Field label={t("Length of the battery bay, mm (optional)", "ব্যাটারি রাখার জায়গার দৈর্ঘ্য, মিমি (ঐচ্ছিক)")}>
                  <Input type="number" inputMode="numeric" min="0" placeholder="900" {...bind("bay")} />
                </Field>
              </>
            )}
            <Field label={["warranty", "other"].includes(topic) ? t("Message", "মেসেজ") : t("Message (optional)", "মেসেজ (ঐচ্ছিক)")} error={errors.text} className="sm:col-span-2">
              <Textarea rows={5} placeholder={topic === "warranty" ? t("What is the battery doing?", "ব্যাটারিতে কী সমস্যা হচ্ছে?") : ""} {...bind("text")} />
            </Field>
          </div>
        </Step>
      </div>

      <aside className="dark self-start bg-[#0a1621] text-foreground lg:sticky lg:top-28">
        <div className="relative overflow-hidden p-6 sm:p-8">
          <div className="call-glow absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-2xl font-normal">{t("Your query", "আপনার কোয়েরি")}</h2>
            <dl className="mt-5 border-t border-white/15" aria-live="polite">
              {lines.map(([a, b], i) => {
                const p = a.endsWith("×") && list[i - 1];
                return (
                  <div key={a + b + i} className="flex items-center gap-3 border-b border-white/10 py-3">
                    <dt className="w-24 shrink-0 text-sm tabular-nums text-[#9fb1bf]">{a}</dt>
                    <dd className="min-w-0 grow break-words">{b}</dd>
                    {p && (
                      <button type="button" aria-label={t(`Remove ${p.name.en}`, `${p.name.bn} বাদ দিন`)} onClick={() => count(p.slug, 0)} className="grid size-9 shrink-0 place-items-center text-[#9fb1bf] hover:text-foreground">
                        <Icon icon={XIcon} />
                      </button>
                    )}
                  </div>
                );
              })}
            </dl>
            <div className="mt-7 grid gap-2.5">
              <Button type="submit" size="lg" className="bg-[#128c4a] text-white hover:bg-[#0f7a41]">
                <Icon icon={whatsappIcon} className="text-lg" />
                {t("Send on WhatsApp", "হোয়াটসঅ্যাপে পাঠান")}
              </Button>
              <div className="grid grid-cols-2 gap-2.5">
                <Button size="lg" variant="outline" className="border-white/25 bg-transparent px-3 hover:bg-white/10" onClick={submit("mail")}>
                  <Icon icon={MailIcon} />
                  {t("Email", "ইমেইল")}
                </Button>
                <Button size="lg" variant="outline" className="border-white/25 bg-transparent px-3 hover:bg-white/10" onClick={submit("copy")}>
                  <Icon icon={CopyIcon} />
                  {t("Copy", "কপি")}
                </Button>
              </div>
            </div>
            <p role="status" className={cn("mt-4 text-sm", done ? "text-[#58d6a4]" : "text-[#9fb1bf]")}>{done || t("Nothing is stored on this site. The message goes from your own app.", "এই সাইটে কিছু জমা থাকে না। মেসেজ যাবে আপনার নিজের অ্যাপ থেকে।")}</p>
            <p className="mt-5 border-t border-white/15 pt-5 text-sm text-[#9fb1bf]">
              {t("In a hurry?", "তাড়া আছে?")}{" "}
              <a href={`tel:${company.phone}`} className="font-medium tabular-nums text-foreground hover:text-teal">{company.phone}</a>
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}

export default function Query() {
  const { t } = useSite();
  const { search } = useLocation();
  const text = t("Prices, stock, dealer orders or a warranty. Three short steps, one message.", "দাম, স্টক, ডিলার অর্ডার বা ওয়ারেন্টি। তিনটি ছোট ধাপ, একটি মেসেজ।");
  useSeo(t("Send a query", "কোয়েরি পাঠান"), text);
  return (
    <>
      <PageHead title={t("Ask us anything", "যা জানতে চান, জিজ্ঞাসা করুন")} text={text} crumb={t("Query", "কোয়েরি")} />
      <Form key={search} />
    </>
  );
}
