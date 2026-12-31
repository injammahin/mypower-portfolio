import { batteries } from "./batteries";

/**
 * Everything MyPower supplies besides its batteries. To add a product, copy one entry in `others`, give it a new `slug`
 * and put its picture in src/assets/cutouts (`name.webp` and `name-sm.webp`). To add a group, add it to `groups`.
 * `sample: true` marks an example product. The page says so until the real model is filled in; then remove the line.
 */
const files = import.meta.glob("@/assets/{cutouts,photos,scenes}/*.webp", { eager: true, import: "default" });
const widths = { cutouts: [640, 1600], photos: [800, 1700], scenes: [667, 1467] };
const picture = (folder, name) => {
  const find = (n) => Object.entries(files).find(([path]) => path.endsWith(`/${folder}/${n}.webp`))?.[1];
  const src = find(name);
  if (!src) return null;
  const small = find(`${name}-sm`) ?? src;
  return { src, small, srcSet: `${small} ${widths[folder][0]}w, ${src} ${widths[folder][1]}w` };
};
export const scene = (name) => picture("scenes", name);

export const groups = [
  { id: "batteries", name: { en: "Easy-bike batteries", bn: "ইজি বাইকের ব্যাটারি" }, intro: { en: "Our main work: LiFePO₄ packs with a built-in BMS.", bn: "আমাদের মূল পণ্য: বিল্ট-ইন BMS সহ LiFePO₄ ব্যাটারি।" } },
  { id: "mobile-phones", name: {"en": "Mobile phones", "bn": "মোবাইল ফোন"}, intro: {"en": "Smartphones with storage and colour options.", "bn": "স্টোরেজ ও রঙের অপশনসহ স্মার্টফোন।"}, scene: scene("phones") },
  { id: "audio", name: {"en": "Headphones & earbuds", "bn": "হেডফোন ও ইয়ারবাড"}, intro: {"en": "Wireless sound for calls and music.", "bn": "কল ও গানের জন্য ওয়্যারলেস সাউন্ড।"}, scene: scene("audio") },
  { id: "smartwatches", name: {"en": "Smartwatches", "bn": "স্মার্টওয়াচ"}, intro: {"en": "Time, calls and activity on your wrist.", "bn": "কব্জিতেই সময়, কল ও অ্যাক্টিভিটি।"}, scene: scene("smartwatches") },
  { id: "accessories", name: {"en": "Mobile accessories", "bn": "মোবাইল এক্সেসরিজ"}, intro: {"en": "Chargers, cables, power banks and protection.", "bn": "চার্জার, ক্যাবল, পাওয়ার ব্যাংক ও প্রটেকশন।"}, scene: scene("accessories") },
];

/** The name of each specification, by group. */
const labels = {
  "mobile-phones": {
    network: {"en": "Network", "bn": "নেটওয়ার্ক"},
    display: {"en": "Display", "bn": "ডিসপ্লে"},
    chipset: {"en": "Chipset", "bn": "চিপসেট"},
    camera: {"en": "Main camera", "bn": "মূল ক্যামেরা"},
    battery: {"en": "Battery", "bn": "ব্যাটারি"},
    charging: {"en": "Charging", "bn": "চার্জিং"},
    os: {"en": "Software", "bn": "সফটওয়্যার"},
  },
  "audio": {
    type: {"en": "Type", "bn": "ধরন"},
    connectivity: {"en": "Connection", "bn": "কানেকশন"},
    anc: {"en": "Noise cancelling", "bn": "নয়েজ ক্যান্সেলিং"},
    mic: {"en": "Microphone", "bn": "মাইক্রোফোন"},
    playtime: {"en": "Playtime", "bn": "প্লেটাইম"},
    port: {"en": "Charging port", "bn": "চার্জিং পোর্ট"},
  },
  "smartwatches": {
    display: {"en": "Display", "bn": "ডিসপ্লে"},
    calling: {"en": "Bluetooth calling", "bn": "ব্লুটুথ কলিং"},
    battery: {"en": "Battery life", "bn": "ব্যাটারি লাইফ"},
    water: {"en": "Water-resistance rating", "bn": "ওয়াটার রেজিস্ট্যান্স রেটিং"},
    compat: {"en": "Works with", "bn": "যে ফোনে চলবে"},
  },
  "accessories": {
    type: {"en": "Type", "bn": "ধরন"},
    output: {"en": "Output", "bn": "আউটপুট"},
    connector: {"en": "Connector", "bn": "কানেক্টর"},
    material: {"en": "Material", "bn": "উপাদান"},
    compat: {"en": "Works with", "bn": "যে ডিভাইসে চলবে"},
  },
};

const others = [
  {
    slug: "vivo-5g-smartphone",
    group: "mobile-phones",
    img: "phone-1",
    name: {"en": "vivo 5G smartphone", "bn": "vivo 5G স্মার্টফোন"},
    short: {"en": "A slim 5G phone with a bright AMOLED display.", "bn": "উজ্জ্বল AMOLED ডিসপ্লের স্লিম 5G ফোন।"},
    specs: {"network": "5G", "display": "6.7″ AMOLED, 120Hz", "camera": "50 MP", "battery": "5,000 mAh", "charging": "44W", "os": "Android"},
    colors: ["Glacier", "Midnight"],
    storage: ["8/128GB", "8/256GB"],
    sample: true,
  },
  {
    slug: "oppo-portrait-smartphone",
    group: "mobile-phones",
    img: "phone-2",
    name: {"en": "OPPO portrait smartphone", "bn": "OPPO পোর্ট্রেট স্মার্টফোন"},
    short: {"en": "Made for people who take a lot of portraits.", "bn": "যারা প্রচুর পোর্ট্রেট ছবি তোলেন তাদের জন্য।"},
    specs: {"network": "5G", "display": "6.6″ AMOLED, 120Hz", "camera": "64 MP", "battery": "4,800 mAh", "charging": "67W", "os": "Android"},
    colors: ["Teal", "Pearl"],
    storage: ["8/256GB", "12/256GB"],
    sample: true,
  },
  {
    slug: "tecno-big-battery-smartphone",
    group: "mobile-phones",
    img: "phone-3",
    name: {"en": "TECNO big-battery smartphone", "bn": "TECNO বিগ-ব্যাটারি স্মার্টফোন"},
    short: {"en": "A big battery and a big screen at a friendly price.", "bn": "সাধ্যের দামে বড় ব্যাটারি ও বড় স্ক্রিন।"},
    specs: {"network": "4G", "display": "6.8″ IPS, 90Hz", "camera": "50 MP", "battery": "6,000 mAh", "charging": "33W", "os": "Android"},
    colors: ["Midnight", "Sunbeam"],
    storage: ["4/128GB", "8/128GB"],
    sample: true,
  },
  {
    slug: "honor-curved-display-smartphone",
    group: "mobile-phones",
    img: "phone-4",
    name: {"en": "HONOR curved-display smartphone", "bn": "HONOR কার্ভড-ডিসপ্লে স্মার্টফোন"},
    short: {"en": "A light phone with a curved display.", "bn": "কার্ভড ডিসপ্লের হালকা ফোন।"},
    specs: {"network": "5G", "display": "6.78″ AMOLED, 120Hz", "camera": "108 MP", "battery": "5,300 mAh", "charging": "35W", "os": "Android"},
    colors: ["Teal", "Midnight"],
    storage: ["8/256GB"],
    sample: true,
  },
  {
    slug: "havit-over-ear-wireless-headphones",
    group: "audio",
    img: "headphones",
    name: {"en": "Havit over-ear wireless headphones", "bn": "Havit ওভার-ইয়ার ওয়্যারলেস হেডফোন"},
    short: {"en": "Soft cushions and long playtime for travel.", "bn": "নরম কুশন ও লম্বা প্লেটাইম, ভ্রমণের জন্য।"},
    specs: {"type": {"en": "Over-ear", "bn": "ওভার-ইয়ার"}, "connectivity": "Bluetooth 5.3", "anc": {"en": "Yes", "bn": "আছে"}, "playtime": {"en": "Up to 40 hours", "bn": "সর্বোচ্চ 40 ঘণ্টা"}, "port": "USB-C"},
    colors: ["Midnight", "Pearl", "Teal"],
    sample: true,
  },
  {
    slug: "havit-true-wireless-earbuds",
    group: "audio",
    img: "earbuds",
    name: {"en": "Havit true wireless earbuds", "bn": "Havit ট্রু ওয়্যারলেস ইয়ারবাড"},
    short: {"en": "Pocket-size earbuds with a charging case.", "bn": "চার্জিং কেসসহ পকেট সাইজ ইয়ারবাড।"},
    specs: {"type": {"en": "Earbuds", "bn": "ইয়ারবাড"}, "connectivity": "Bluetooth 5.3", "anc": {"en": "No", "bn": "নেই"}, "playtime": {"en": "Up to 24 hours with case", "bn": "কেসসহ সর্বোচ্চ 24 ঘণ্টা"}, "port": "USB-C"},
    colors: ["Pearl", "Midnight"],
    sample: true,
  },
  {
    slug: "honor-noise-cancelling-earbuds",
    group: "audio",
    img: "earbuds-blue",
    name: {"en": "HONOR noise-cancelling earbuds", "bn": "HONOR নয়েজ-ক্যান্সেলিং ইয়ারবাড"},
    short: {"en": "Quieter calls on noisy roads.", "bn": "ব্যস্ত রাস্তাতেও শান্ত কল।"},
    specs: {"type": {"en": "Earbuds", "bn": "ইয়ারবাড"}, "connectivity": "Bluetooth 5.4", "anc": {"en": "Yes", "bn": "আছে"}, "playtime": {"en": "Up to 30 hours with case", "bn": "কেসসহ সর্বোচ্চ 30 ঘণ্টা"}, "port": "USB-C"},
    colors: ["Glacier", "Midnight"],
    sample: true,
  },
  {
    slug: "honor-round-smartwatch",
    group: "smartwatches",
    img: "watch-round",
    name: {"en": "HONOR round smartwatch", "bn": "HONOR রাউন্ড স্মার্টওয়াচ"},
    short: {"en": "A round AMOLED watch that takes calls.", "bn": "কল ধরা যায় এমন গোল AMOLED ঘড়ি।"},
    specs: {"display": "1.43″ AMOLED", "calling": {"en": "Yes", "bn": "আছে"}, "battery": {"en": "Up to 10 days", "bn": "সর্বোচ্চ 10 দিন"}, "compat": "Android, iOS"},
    colors: ["Midnight", "Teal"],
    sample: true,
  },
  {
    slug: "havit-square-fitness-watch",
    group: "smartwatches",
    img: "watch-square",
    name: {"en": "Havit square fitness watch", "bn": "Havit স্কয়ার ফিটনেস ওয়াচ"},
    short: {"en": "A light everyday watch for steps and sport.", "bn": "হাঁটা ও খেলাধুলার জন্য হালকা ঘড়ি।"},
    specs: {"display": "1.83″ TFT", "calling": {"en": "No", "bn": "নেই"}, "battery": {"en": "Up to 7 days", "bn": "সর্বোচ্চ 7 দিন"}, "compat": "Android, iOS"},
    colors: ["Midnight", "Pearl", "Sunbeam"],
    sample: true,
  },
  {
    slug: "65w-gan-fast-charger",
    group: "accessories",
    img: "charger",
    name: {"en": "65W GaN fast charger", "bn": "65W GaN ফাস্ট চার্জার"},
    short: {"en": "Charges a phone and a laptop from one plug.", "bn": "এক প্লাগেই ফোন ও ল্যাপটপ চার্জ।"},
    specs: {"type": {"en": "Charger", "bn": "চার্জার"}, "output": "65W max", "connector": "2× USB-C, 1× USB-A", "compat": {"en": "Phones, tablets, laptops", "bn": "ফোন, ট্যাব, ল্যাপটপ"}},
    colors: ["Pearl", "Midnight"],
    sample: true,
  },
  {
    slug: "20-000-mah-power-bank",
    group: "accessories",
    img: "powerbank",
    name: {"en": "20,000 mAh power bank", "bn": "20,000 mAh পাওয়ার ব্যাংক"},
    short: {"en": "Days of phone charging in one brick.", "bn": "এক চার্জে কয়েক দিনের ব্যাকআপ।"},
    specs: {"type": {"en": "Power bank", "bn": "পাওয়ার ব্যাংক"}, "output": "22.5W", "connector": "USB-C, USB-A", "compat": {"en": "Phones, earbuds, watches", "bn": "ফোন, ইয়ারবাড, ঘড়ি"}},
    colors: ["Midnight", "Glacier"],
    sample: true,
  },
  {
    slug: "braided-3-in-1-charging-cable",
    group: "accessories",
    img: "cable",
    name: {"en": "Braided 3-in-1 charging cable", "bn": "ব্রেইডেড ৩-ইন-১ চার্জিং ক্যাবল"},
    short: {"en": "One tough cable for three kinds of device.", "bn": "তিন ধরনের ডিভাইসের জন্য একটি মজবুত ক্যাবল।"},
    specs: {"type": {"en": "Cable", "bn": "ক্যাবল"}, "connector": "USB-A – USB-C, Lightning, Micro-USB", "material": {"en": "Braided nylon", "bn": "ব্রেইডেড নাইলন"}, "compat": {"en": "Phones, tablets, earbuds", "bn": "ফোন, ট্যাব, ইয়ারবাড"}},
    colors: ["Midnight", "Teal"],
    sample: true,
  },
  {
    slug: "shockproof-phone-case",
    group: "accessories",
    img: "case",
    name: {"en": "Shockproof phone case", "bn": "শকপ্রুফ ফোন কেস"},
    short: {"en": "Raised edges guard the camera and screen.", "bn": "উঁচু কিনারা ক্যামেরা ও স্ক্রিন রক্ষা করে।"},
    specs: {"type": {"en": "Case", "bn": "কেস"}, "compat": {"en": "Selected phone models", "bn": "নির্বাচিত ফোন মডেল"}},
    colors: ["Glacier", "Sunbeam", "Midnight"],
    sample: true,
  },
];

export const colors = {
  Midnight: { hex: "#16263a", name: { en: "Midnight", bn: "মিডনাইট" } },
  Glacier: { hex: "#8fc7e6", name: { en: "Glacier", bn: "গ্লেসিয়ার" } },
  Teal: { hex: "#1a9aa8", name: { en: "Teal", bn: "টিল" } },
  Pearl: { hex: "#e8edf2", name: { en: "Pearl", bn: "পার্ল" } },
  Sunbeam: { hex: "#f3c63a", name: { en: "Sunbeam", bn: "সানবিম" } },
};

export const goods = others.map((p) => ({
  ...p,
  to: `/products/${p.slug}`,
  cutout: picture("cutouts", p.img),
  photo: picture("photos", p.img),
  rows: Object.entries(p.specs).map(([key, value]) => [labels[p.group][key] ?? key, value, key]),
}));

/** Batteries first, then the rest, in one shape for lists, search and the query form. */
export const products = [
  ...batteries.map((p) => ({
    slug: p.slug,
    group: "batteries",
    pack: p,
    to: `/batteries/${p.slug}`,
    name: { en: `MyPower ${p.name} battery`, bn: `মাই পাওয়ার ${p.name} ব্যাটারি` },
    short: { en: `${p.kwh} kWh LiFePO₄ pack for ${p.volts}V easy-bikes.`, bn: `${p.volts}V ইজি বাইকের ${p.kwh} kWh LiFePO₄ ব্যাটারি।` },
  })),
  ...goods,
];
