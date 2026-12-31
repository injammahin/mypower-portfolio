import { ArrowUpRightIcon, HeadsetIcon, MapPinIcon, PhoneIcon, RulerIcon, TagIcon } from "lucide-react";
import easyBike from "@/assets/easy-bike.webp";
import easyBikeSmall from "@/assets/easy-bike-sm.webp";
import { Ask, BatteryPhoto, CallBand, CloseUp, GroupTiles, Head, IconCard, Lines, More, PageHead, Reveal, onDark } from "@/components/site/parts";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { batteries } from "@/data/batteries";
import { company } from "@/data/site";
import { useSeo, useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

const big = batteries[2];

export default function About() {
  const { t, pick } = useSite();
  const title = t("Power for the people who keep Bangladesh moving", "যারা বাংলাদেশকে সচল রাখেন, তাদের জন্য শক্তি");
  useSeo(t("About us", "আমাদের কথা"), title);
  const ways = [
    [TagIcon, t("We print the numbers", "সব তথ্য স্পষ্ট লিখি"), t("Voltage, capacity, guarantee and warranty are on the front of every pack. Size, weight and charging time are on this site.", "ভোল্টেজ, ক্যাপাসিটি, গ্যারান্টি ও ওয়ারেন্টি লেখা থাকে প্রতিটি ব্যাটারির সামনে। মাপ, ওজন ও চার্জের সময় আছে এই সাইটে।")],
    [RulerIcon, t("We check the fit first", "আগে মিলিয়ে দেখি"), t("The wrong voltage helps nobody. We would rather look at your controller with you than sell you the bigger pack.", "ভুল ভোল্টেজে কারও লাভ নেই। বড় ব্যাটারি বিক্রির চেয়ে আপনার কন্ট্রোলার মিলিয়ে দেখা আমাদের কাছে জরুরি।")],
    [HeadsetIcon, t("You talk to a person", "সরাসরি কথা বলুন"), t("Call or send a WhatsApp message and our team answers.", "কল করুন বা হোয়াটসঅ্যাপে লিখুন, উত্তর দেবে আমাদের টিম।")],
  ];
  const art = (
    <div className="relative pb-[16%]">
      <img src={easyBike} srcSet={`${easyBikeSmall} 1400w, ${easyBike} 3000w`} sizes="(min-width: 1024px) 40rem, 92vw" alt={t("A driver carrying passengers in an easy-bike", "যাত্রী নিয়ে চলছেন একজন ইজি বাইক চালক")} className="aspect-[5/4] w-full object-cover object-[42%_50%]" />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(0deg,#08131d_18%,transparent)]" aria-hidden="true" />
      <BatteryPhoto pack={big} alt="" sizes="(min-width: 1024px) 36rem, 86vw" className="absolute bottom-0 left-1/2 w-[86%] -translate-x-1/2 drop-shadow-[0_30px_30px_rgb(0_0_0/.6)]" />
    </div>
  );
  return (
    <>
      <PageHead title={title} text={t("MyPower Technology supplies lithium batteries for easy-bikes from Dhaka.", "মাই পাওয়ার টেকনোলজি ঢাকা থেকে ইজি বাইকের লিথিয়াম ব্যাটারি সরবরাহ করে।")} crumb={t("About us", "আমাদের কথা")} art={art} actions={<><Ask /><Button asChild size="lg" variant="outline" className={cn("bg-transparent", onDark)}><a href="#visit">{t("Visit us", "আমাদের ঠিকানা")}</a></Button></>} className="[&_h1]:text-[clamp(2.3rem,1.3rem+2.9vw,4.25rem)]" />

      <section className="wrap grid gap-x-20 gap-y-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-32">
        <Reveal className="relative">
          <div className="tile aspect-[4/3]">
            <CloseUp pack={big} x={97} y={2} zoom={235} className="size-full origin-top" label={t("Close-up of the handle and connections", "হাতল ও সংযোগের কাছের ছবি")} />
          </div>
        </Reveal>
        <Reveal wait={0.1}>
          <h2 className="h-section max-w-[16ch]">{t("A battery is a working tool", "ব্যাটারি একটি কাজের হাতিয়ার")}</h2>
          <div className="mt-6 grid gap-5 text-muted-foreground lg:text-lg lg:leading-relaxed">
            <p>{t("An easy-bike driver earns by the trip. When the battery is slow to charge or runs out early, the day's income stops with it.", "ইজি বাইক চালকের আয় হয় প্রতি ট্রিপে। ব্যাটারি দেরিতে চার্জ হলে বা আগেই ফুরিয়ে গেলে দিনের আয়ও সেখানেই থেমে যায়।")}</p>
            <p>{t("We supply LiFePO₄ lithium packs made for that work, and show the numbers that matter before you buy: voltage, capacity, energy, size and weight.", "আমরা সেই কাজের উপযোগী LiFePO₄ লিথিয়াম ব্যাটারি সরবরাহ করি এবং কেনার আগেই দরকারি সব তথ্য জানাই: ভোল্টেজ, ক্যাপাসিটি, শক্তি, মাপ ও ওজন।")}</p>
          </div>
          <More to="/technology" className="mt-8">{t("See how a pack works", "ব্যাটারি যেভাবে কাজ করে")}</More>
        </Reveal>
      </section>

      <section className="border-y bg-secondary/60 py-16 lg:py-32">
        <div className="wrap">
          <Head title={t("How we work", "আমরা যেভাবে কাজ করি")} />
          <div className="grid gap-3 sm:gap-5 lg:grid-cols-3">
            {ways.map(([icon, a, b], i) => (
              <IconCard key={a} icon={icon} title={a} wait={i * 0.08} className="lg:p-10"><p className="lg:text-lg">{b}</p></IconCard>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-32">
        <Head title={t("What we supply", "আমাদের পণ্য")} text={t("Batteries are our main work. Phones, audio, watches and accessories stand beside them.", "ব্যাটারি আমাদের মূল পণ্য। পাশাপাশি আছে ফোন, অডিও, ঘড়ি ও এক্সেসরিজ।")}>
          <More to="/products">{t("All products", "সব পণ্য")}</More>
        </Head>
        <GroupTiles />
      </section>

      <section id="visit" className="dark stage relative overflow-hidden text-foreground">
        <div className="stage-floor absolute inset-x-0 bottom-0 h-[34%]" aria-hidden="true" />
        <Lines />
        <div className="wrap relative grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32">
          <Reveal>
            <Icon icon={MapPinIcon} className="text-4xl text-teal" />
            <h2 className="h-section mt-5">{t("Come and see one in Dhaka", "ঢাকায় এসে দেখে যান")}</h2>
            <address className="mt-4 max-w-[34ch] not-italic text-[#d5dfe6] lg:text-xl">{pick(company.address)}</address>
            <p className="mt-2 text-[#b4c3cf]">{t("Please call before you come.", "আসার আগে একটি কল করুন।")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="accent">
                <a href={company.map} target="_blank" rel="noopener">
                  {t("Get directions", "পথ দেখুন")}
                  <Icon icon={ArrowUpRightIcon} />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className={cn("bg-transparent", onDark)}>
                <a href={`tel:${company.phone}`}>
                  <Icon icon={PhoneIcon} />
                  {company.phone}
                </a>
              </Button>
            </div>
          </Reveal>
          <Reveal wait={0.1}>
            <BatteryPhoto pack={big} sizes="(min-width: 1024px) 40rem, 92vw" loading="lazy" />
          </Reveal>
        </div>
      </section>
      <CallBand />
    </>
  );
}
