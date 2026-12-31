import { ArrowRightIcon, SearchIcon, XIcon } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Ask, AskBand, BatteryPhoto, PageHead, Reveal } from "@/components/site/parts";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { groups, products } from "@/data/products";
import { useSeo, useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Products() {
  const { t, pick } = useSite();
  const [params, setParams] = useSearchParams();
  const group = groups.some((g) => g.id === params.get("group")) ? params.get("group") : "";
  const [text, setText] = useState("");
  const needle = useDeferredValue(text.trim().toLowerCase());
  const title = t("Batteries first. Everything around them too.", "প্রথমে ব্যাটারি। সঙ্গে আরও অনেক কিছু।");
  const intro = t("Easy-bike batteries are our main work. We also supply phones, audio, watches and accessories.", "ইজি বাইকের ব্যাটারি আমাদের মূল পণ্য। সঙ্গে আছে ফোন, অডিও, ঘড়ি ও এক্সেসরিজ।");
  useSeo(t("Products", "পণ্য"), intro);
  const found = products.filter((p) => !needle || needle.split(/\s+/).every((w) => `${p.name.en} ${p.name.bn} ${p.short.en} ${p.short.bn} ${groups.find((g) => g.id === p.group).name.en}`.toLowerCase().includes(w)));
  const shown = groups.filter((g) => !group || g.id === group).map((g) => ({ ...g, list: found.filter((p) => p.group === g.id) })).filter((g) => g.list.length);
  const choose = (id) => setParams(id ? { group: id } : {}, { replace: true, preventScrollReset: true });
  const count = (id) => found.filter((p) => !id || p.group === id).length;
  return (
    <>
      <PageHead title={title} text={intro} crumb={t("Products", "পণ্য")} art={<BatteryPhoto pack={batteries[2]} sizes="(min-width: 1024px) 40rem, 92vw" fetchPriority="high" />} actions={<Ask />} className="lg:pb-12" />
      <div className="sticky top-[4.5rem] z-30 border-b bg-background lg:top-[5.25rem]">
        <div className="wrap flex items-center gap-x-6 max-lg:flex-col-reverse max-lg:items-stretch max-lg:pt-3">
          <div role="group" aria-label={t("Product group", "পণ্যের ধরন")} className="no-bar -mx-5 flex grow overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {[{ id: "", name: t("All", "সব") }, ...groups].map((g) => (
              <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => choose(g.id)} className={cn("shrink-0 whitespace-nowrap border-b-2 px-3 py-4 text-sm transition-colors first:pl-0 sm:text-base lg:px-4 lg:py-5", group === g.id ? "border-teal text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
                {pick(g.name)} <span className="ml-1 text-xs tabular-nums opacity-70">{count(g.id)}</span>
              </button>
            ))}
          </div>
          <label className="flex h-11 items-center gap-2.5 border border-input px-3.5 focus-within:border-foreground/50 lg:w-64">
            <Icon icon={SearchIcon} className="text-muted-foreground" />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("Search products", "পণ্য খুঁজুন")} aria-label={t("Search products", "পণ্য খুঁজুন")} className="min-w-0 grow bg-transparent text-base outline-none placeholder:text-muted-foreground" />
            {text && (
              <button type="button" aria-label={t("Clear", "মুছুন")} onClick={() => setText("")}>
                <Icon icon={XIcon} />
              </button>
            )}
          </label>
        </div>
      </div>
      <div className="wrap min-h-[60svh] py-14 lg:py-24">
        {shown.map((g) => (
          <section key={g.id} className="mb-16 last:mb-0 lg:mb-28">
            <div className="mb-7 lg:mb-10">
              <h2 className="h-section">{pick(g.name)}</h2>
              <p className="mt-2 text-muted-foreground lg:text-lg">{pick(g.intro)}</p>
            </div>
            <div className={cn("grid gap-3 sm:gap-5", g.id === "batteries" ? "lg:grid-cols-3" : "grid-cols-2 lg:grid-cols-4")}>
              {g.list.map((p, i) => (
                <Reveal key={p.slug} wait={(i % 4) * 0.06} className="min-w-0">
                  <ProductCard product={p} wide={!!p.pack} />
                </Reveal>
              ))}
              {/* A last tile fills the row and asks for what is not listed. */}
              {!g.scene || needle || g.list.length % 4 === 0 ? null : (
                <Link to="/query?topic=other" className={cn("dark group relative flex min-h-56 flex-col justify-end overflow-hidden bg-[#0a1621] p-5 text-white sm:p-8", g.list.length % 2 ? "" : "max-lg:col-span-2", ["", "lg:col-span-3", "lg:col-span-2", ""][g.list.length % 4])}>
                  <img src={g.scene.src} srcSet={g.scene.srcSet} sizes="(min-width: 1024px) 40rem, 92vw" alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <span className="shade absolute inset-0" />
                  <span className="relative text-lg leading-tight lg:text-2xl">{t("Looking for another model?", "অন্য মডেল খুঁজছেন?")}</span>
                  <span className="relative mt-2 flex items-center gap-2 text-sm text-white/80 lg:text-base">
                    {t("Ask us", "জিজ্ঞাসা করুন")}
                    <Icon icon={ArrowRightIcon} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )}
            </div>
          </section>
        ))}
        {!shown.length && (
          <div className="border py-20 text-center">
            <p className="text-xl">{t("No product matches your search", "এই নামে কোনো পণ্য পাওয়া যায়নি")}</p>
            <p className="mt-2 text-muted-foreground">{t("Tell us what you need and we will check for you.", "কী দরকার জানান, আমরা খুঁজে দেখব।")}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button size="lg" variant="outline" onClick={() => { setText(""); choose(""); }}>{t("Show everything", "সব পণ্য দেখুন")}</Button>
              <Ask />
            </div>
          </div>
        )}
        {shown.some((g) => g.list.some((p) => p.sample)) && (
          <p className="mt-10 text-sm text-muted-foreground">{t("Phones, audio, watches and accessories are shown as examples. Our team confirms the exact model when you ask.", "ফোন, অডিও, ঘড়ি ও এক্সেসরিজ নমুনা হিসেবে দেখানো হয়েছে। জিজ্ঞাসা করলে আমাদের টিম সঠিক মডেল জানাবে।")}</p>
        )}
      </div>
      <AskBand />
    </>
  );
}
