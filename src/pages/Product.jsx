import { AudioLinesIcon, BatteryFullIcon, BluetoothIcon, CameraIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, CpuIcon, LayersIcon, PhoneCallIcon, PhoneIcon, PlugIcon, SignalIcon, SmartphoneIcon, TagIcon, UsbIcon, ZapIcon } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { Ask, AskBand, BatteryPhoto, Head, IconCard, Lines, More, Reveal, WhatsApp, onDark } from "@/components/site/parts";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { colors, goods, groups, products } from "@/data/products";
import { company } from "@/data/site";
import { useSeo, useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = { network: SignalIcon, display: SmartphoneIcon, camera: CameraIcon, battery: BatteryFullIcon, charging: ZapIcon, os: CpuIcon, type: TagIcon, connectivity: BluetoothIcon, anc: AudioLinesIcon, playtime: ClockIcon, port: UsbIcon, calling: PhoneCallIcon, compat: SmartphoneIcon, output: ZapIcon, connector: PlugIcon, material: LayersIcon };

/** The clear picture and the photo in its setting. Moving the mouse over it brings that spot closer. */
function Gallery({ product: p }) {
  const { t, pick } = useSite();
  const views = [p.cutout, p.photo].filter(Boolean);
  const [view, setView] = useState(0);
  const [spot, setSpot] = useState(null);
  const go = (d) => setView((view + d + views.length) % views.length);
  const arrow = "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/90 text-[#0a1b2e] transition-colors hover:bg-[#22bccf]";
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    setSpot(`${((e.clientX - b.left) / b.width) * 100}% ${((e.clientY - b.top) / b.height) * 100}%`);
  };
  return (
    <div className="min-w-0">
      <div className="tile relative aspect-square sm:aspect-[5/4]" role="group" aria-label={t("Photos", "ছবি")}>
        <div className="absolute inset-0 cursor-zoom-in overflow-hidden" onPointerMove={move} onPointerLeave={() => setSpot(null)}>
          {views.map((v, i) => (
            <span key={v.src} className={cn("absolute inset-0 transition-opacity duration-700", view !== i && "opacity-0")}>
              <img src={v.src} srcSet={v.srcSet} sizes="(min-width: 1024px) 50rem, 92vw" alt={view === i ? pick(p.name) : ""} className={cn("size-full transition-transform duration-300 ease-out", v === p.cutout ? "studio object-contain p-[11%]" : "object-cover", spot && "scale-[1.9]")} style={spot ? { transformOrigin: spot } : undefined} />
            </span>
          ))}
        </div>
        {views.length > 1 && (
          <>
            <button type="button" aria-label={t("Previous photo", "আগের ছবি")} onClick={() => go(-1)} className={cn(arrow, "left-3")}>
              <Icon icon={ChevronLeftIcon} className="text-xl" />
            </button>
            <button type="button" aria-label={t("Next photo", "পরের ছবি")} onClick={() => go(1)} className={cn(arrow, "right-3")}>
              <Icon icon={ChevronRightIcon} className="text-xl" />
            </button>
          </>
        )}
      </div>
      {views.length > 1 && (
        <div className="mt-3 flex gap-3">
          {views.map((v, i) => (
            <button key={v.src} type="button" aria-label={t(`Photo ${i + 1}`, `ছবি ${i + 1}`)} aria-pressed={view === i} onClick={() => setView(i)} className={cn("tile size-20 border-2 transition-colors", view === i ? "border-[#22bccf]" : "border-transparent hover:border-white/50")}>
              <img src={v.small} alt="" className={cn("size-full", v === p.cutout ? "object-contain p-2" : "object-cover")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const Choice = ({ label, children }) => (
  <fieldset className="mt-7">
    <legend className="mb-3 text-sm text-[#9fb1bf]">{label}</legend>
    <div className="flex flex-wrap gap-2">{children}</div>
  </fieldset>
);

function Detail({ product: p }) {
  const { t, pick } = useSite();
  const group = groups.find((g) => g.id === p.group);
  const [color, setColor] = useState(p.colors[0]);
  const [storage, setStorage] = useState(p.storage?.[0]);
  const name = pick(p.name);
  useSeo(name, pick(p.short));
  const picked = [pick(colors[color]?.name), storage].filter(Boolean).join(", ");
  const extra = picked ? { option: picked } : {};
  const ask = t(`Hello MyPower, I would like to know more about: ${p.name.en}${picked && ` (${picked})`}.`, `হ্যালো মাই পাওয়ার, এই পণ্যটি সম্পর্কে জানতে চাই: ${p.name.bn}${picked && ` (${picked})`}।`);
  const near = products.filter((x) => x.group === p.group && x !== p);
  const more = [...near, ...goods.filter((x) => x.group !== p.group)].slice(0, 4);
  const pill = (on) => cn("flex min-h-11 cursor-pointer items-center gap-2.5 border px-4 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring", on ? "border-[#22bccf] bg-[#22bccf]/12" : "border-white/20 hover:border-white/50");
  return (
    <>
      <section className="dark relative overflow-hidden bg-[#060c13] pb-14 pt-24 text-foreground lg:pb-24 lg:pt-36">
        <div className="stage-side absolute inset-0" aria-hidden="true" />
        <Lines />
        <div className="wrap relative grid gap-x-16 gap-y-9 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <Gallery product={p} />
          <div className="min-w-0">
            <nav aria-label={t("You are here", "আপনি এখানে")} className="flex flex-wrap items-center gap-1.5 text-sm text-[#9fb1bf]">
              <Link to="/products" className="transition-colors hover:text-foreground">{t("Products", "পণ্য")}</Link>
              <Icon icon={ChevronRightIcon} />
              <Link to={`/products?group=${group.id}`} className="transition-colors hover:text-foreground">{pick(group.name)}</Link>
            </nav>
            <h1 className="mt-5 text-[clamp(2.1rem,1.5rem+2.4vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.035em] [:lang(bn)_&]:leading-[1.28] [:lang(bn)_&]:tracking-normal">{name}</h1>
            <p className="mt-4 max-w-[42ch] text-[#b4c3cf] lg:text-lg">{pick(p.short)}</p>
            <Choice label={t("Colour", "রং")}>
              {p.colors.map((c) => (
                <label key={c} className={pill(c === color)}>
                  <input type="radio" name="color" className="sr-only" checked={c === color} onChange={() => setColor(c)} />
                  <span className="size-4 rounded-full border border-white/40" style={{ background: colors[c].hex }} />
                  {pick(colors[c].name)}
                </label>
              ))}
            </Choice>
            {p.storage && (
              <Choice label={t("Memory and storage", "র‍্যাম ও স্টোরেজ")}>
                {p.storage.map((x) => (
                  <label key={x} className={cn(pill(x === storage), "tabular-nums")}>
                    <input type="radio" name="storage" className="sr-only" checked={x === storage} onChange={() => setStorage(x)} />
                    {x}
                  </label>
                ))}
              </Choice>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <Ask product={p.slug} extra={extra}>{t("Ask price and stock", "দাম ও স্টক জানুন")}</Ask>
              <WhatsApp text={ask} className={onDark} />
            </div>
            {p.sample && <p className="mt-6 border-l-2 border-gold pl-4 text-sm text-[#b4c3cf]">{t("Example listing. The photo, model and specification may differ; our team confirms them when you ask.", "এটি নমুনা পণ্য। ছবি, মডেল ও স্পেসিফিকেশন আলাদা হতে পারে; জিজ্ঞাসা করলে আমাদের টিম নিশ্চিত করবে।")}</p>}
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28">
        <Head title={t("At a glance", "এক নজরে")} />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {p.rows.slice(0, 4).map(([label, value, key], i) => (
            <IconCard key={key} icon={icons[key] ?? CheckIcon} title={pick(value)} wait={i * 0.06}>{pick(label)}</IconCard>
          ))}
        </div>
      </section>

      <section className="border-y bg-secondary/60 py-16 lg:py-28">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="h-section mb-8">{t("Specification", "স্পেসিফিকেশন")}</h2>
            <dl className="border-t-2 border-foreground">
              {[...p.rows, [t("Warranty", "ওয়ারেন্টি"), t("Confirmed for each product", "পণ্যভেদে নিশ্চিত করা হয়"), "warranty"]].map(([label, value, key]) => (
                <div key={key} className="flex justify-between gap-6 border-b py-4 lg:text-lg">
                  <dt className="text-muted-foreground">{pick(label)}</dt>
                  <dd className="text-right">{pick(value)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal wait={0.1} className="self-start border bg-card p-6 lg:sticky lg:top-32 lg:p-9">
            <h2 className="text-2xl font-normal">{t("What we will tell you", "আমরা যা জানাব")}</h2>
            <ul className="mt-6 grid gap-4">
              {[t("The exact model and today's price", "সঠিক মডেল ও আজকের দাম"), t("Which colours are in stock", "কোন রং স্টকে আছে"), t("The warranty on this product", "এই পণ্যের ওয়ারেন্টি"), t("How and when it can be delivered", "কীভাবে ও কবে ডেলিভারি হবে")].map((x) => (
                <li key={x} className="flex gap-3">
                  <Icon icon={CheckIcon} className="mt-1 text-lg text-teal" />
                  {x}
                </li>
              ))}
            </ul>
            <Ask product={p.slug} extra={extra} className="mt-8 w-full" />
          </Reveal>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28">
        <Head title={near.length ? t("You may also like", "আরও দেখতে পারেন") : t("More products", "আরও পণ্য")}>
          <More to="/products">{t("All products", "সব পণ্য")}</More>
        </Head>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {more.map((x, i) => (
            <Reveal key={x.slug} wait={i * 0.06} className="min-w-0">
              <ProductCard product={x} />
            </Reveal>
          ))}
        </div>
        <Link to="/batteries" className="dark stage group relative mt-3 grid items-center gap-8 overflow-hidden p-7 text-foreground sm:mt-5 sm:grid-cols-2 lg:p-12">
          <Lines />
          <span className="relative">
            <span className="block text-2xl lg:text-4xl">{t("Do you drive an easy-bike?", "ইজি বাইক চালান?")}</span>
            <span className="mt-3 block text-[#b4c3cf] lg:text-lg">{t("See our lithium batteries, made for that work.", "দেখুন সেই কাজের জন্য তৈরি আমাদের লিথিয়াম ব্যাটারি।")}</span>
          </span>
          <BatteryPhoto pack={batteries[1]} alt="" loading="lazy" sizes="(min-width: 640px) 36rem, 88vw" className="relative transition-transform duration-700 group-hover:scale-[1.03]" />
        </Link>
      </section>
      <AskBand product={p.slug} />
      <div className="dark no-print sticky bottom-0 z-40 flex items-center gap-2 border-t border-white/10 bg-[#060c13] px-5 py-3 text-foreground lg:hidden">
        <span className="mr-auto min-w-0 truncate">{name}</span>
        <Button asChild variant="outline" size="icon" className={cn("size-12 bg-transparent", onDark)}>
          <a href={`tel:${company.phone}`} aria-label={t("Call us", "কল করুন")}>
            <Icon icon={PhoneIcon} />
          </a>
        </Button>
        <Ask product={p.slug} extra={extra}>{t("Query", "কোয়েরি")}</Ask>
      </div>
    </>
  );
}

export default function Product() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  return p.pack ? <Navigate to={p.to} replace /> : <Detail key={slug} product={p} />;
}
