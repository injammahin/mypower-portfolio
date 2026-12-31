import { ArrowUpRightIcon, MessageSquareTextIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { BatteryPhoto } from "./parts";
import { Icon } from "@/components/ui/icon";
import { groups } from "@/data/products";
import { useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The product on a clear background, whichever kind it is. */
export const Picture = ({ product, sizes, className, ...props }) =>
  product.pack ? (
    <BatteryPhoto pack={product.pack} alt="" sizes={sizes} loading="lazy" className={cn("max-h-full object-contain", className)} {...props} />
  ) : (
    <img src={product.cutout.src} srcSet={product.cutout.srcSet} sizes={sizes} alt="" loading="lazy" className={cn("size-full min-h-0 object-contain", className)} {...props} />
  );

/** The whole card opens the product. On hover the photo in its setting fades in. */
export function ProductCard({ product: p, wide }) {
  const { t, pick } = useSite();
  const sizes = wide ? "(min-width: 1024px) 40rem, 92vw" : "(min-width: 1024px) 20rem, 46vw";
  return (
    <article className="lift group relative flex h-full flex-col border bg-card">
      <div className={cn("tile relative", wide ? "aspect-[4/3] sm:aspect-[2/1] lg:aspect-auto lg:h-80" : "aspect-square lg:aspect-auto lg:h-80")}>
        <Picture product={p} sizes={sizes} className={cn("studio transition-transform duration-700 ease-out group-hover:scale-[1.05]", p.pack ? "h-auto w-[84%]" : "p-[14%]")} />
        {p.photo && <img src={p.photo.src} srcSet={p.photo.srcSet} sizes={sizes} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-lg:hidden" />}
        <span className="absolute right-3 top-3 grid size-10 place-items-center border border-black/10 bg-white/90 text-[#0a1b2e] opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-lg:hidden">
          <Icon icon={ArrowUpRightIcon} />
        </span>
      </div>
      <div className="flex grow flex-col border-t p-4 sm:p-6">
        <p className="text-xs text-muted-foreground sm:text-sm">{pick(groups.find((g) => g.id === p.group).name)}</p>
        <h3 className="mt-1.5 font-normal leading-snug sm:text-xl">
          <Link to={p.to} className="outline-offset-4 transition-colors after:absolute after:inset-0 group-hover:text-teal">{pick(p.name)}</Link>
        </h3>
        <p className="mb-5 mt-2 text-sm text-muted-foreground max-sm:hidden">{pick(p.short)}</p>
        <Link to={`/query?product=${p.slug}`} aria-label={t(`Send a query about ${p.name.en}`, `${p.name.bn} সম্পর্কে কোয়েরি পাঠান`)} className="relative z-10 mt-auto inline-flex min-h-10 items-center gap-2 self-start text-sm font-medium text-teal underline-offset-4 hover:underline max-sm:mt-2">
          <Icon icon={MessageSquareTextIcon} />
          {t("Query", "কোয়েরি")}
        </Link>
      </div>
    </article>
  );
}
