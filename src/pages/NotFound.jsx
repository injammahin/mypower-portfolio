import { More, PageHead } from "@/components/site/parts";
import { useSeo, useSite } from "@/lib/site";

export default function NotFound() {
  const { t } = useSite();
  const title = t("This page is not here", "পেজটি পাওয়া যায়নি");
  useSeo(title);
  return (
    <PageHead title={title} text={t("The address may have changed.", "ঠিকানাটি হয়তো বদলে গেছে।")} className="min-h-[80svh]">
      <div className="mt-10 flex flex-wrap gap-8">
        <More to="/">{t("Home", "হোম")}</More>
        <More to="/batteries">{t("Batteries", "ব্যাটারি")}</More>
      </div>
    </PageHead>
  );
}
