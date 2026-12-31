import { batteries } from "@/data/batteries";
import { goods, groups, products } from "@/data/products";
import { company, faqs } from "@/data/site";

/**
 * The site assistant. It runs in the browser, follows rules instead of an AI model, and only answers from the site's own data,
 * so it cannot invent a price or a promise.
 *
 * To connect a real AI model, replace the body of `askAssistant` with a request to your own server and return the same shape:
 * { text, products?, links?, chips? }. Keep the model's API key on the server, never in this file.
 */
export async function askAssistant(message, lang, memory) {
  await new Promise((r) => setTimeout(r, 450));
  return reply(message, lang, memory);
}

const digits = (s) => s.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
const banglish = /\b(dam|daam|koto|kemon|ache|achhe|chai|lagbe|kinbo|kinte|kisti|kivabe|kibhabe|korbo|dekhan|dekhao|bhalo|valo|somoy|apnader|amar|konta|taka|hobe)\b/i;
/** Latin words must match whole words. Bangla words match anywhere, because endings attach to them. */
const has = (s, latin, bangla) => new RegExp(`\\b(${latin})\\b`, "i").test(s) || (bangla && new RegExp(bangla).test(s));

const groupWords = [
  ["audio", "head ?phones?|ear ?(buds?|phones?)|audio|music", "হেডফোন|ইয়ারবাড|ইয়ারফোন|অডিও"],
  ["smartwatches", "(smart ?)?watch(es)?|ghori", "ঘড়ি|ওয়াচ"],
  ["accessories", "accessor(y|ies)|chargers?|power ?banks?|cables?|cases?|covers?", "এক্সেসরিজ|চার্জার|পাওয়ার ?ব্যাংক|ক্যাবল|কেস|কভার"],
  ["mobile-phones", "(smart|mobile )?phones?|mobiles?|android", "ফোন|মোবাইল"],
  ["batteries", "batter(y|ies)|lithium|lifepo4|easy.?bikes?|auto|rickshaw", "ব্যাটারি|লিথিয়াম|ইজি ?বাইক|অটো|রিকশা"],
];

export function reply(raw, lang, memory = {}) {
  const s = digits(raw).trim();
  const bn = /[\u0980-\u09FF]/.test(raw) || banglish.test(s) || (lang === "bn" && !/[a-z]{3,}/i.test(s));
  const t = (en, b) => (bn ? b : en);
  const pick = (v) => (v && typeof v === "object" ? v[bn ? "bn" : "en"] : v);
  const chips = {
    battery: t("Help me choose a battery", "ব্যাটারি বাছতে সাহায্য করুন"),
    compare: t("Compare the batteries", "ব্যাটারিগুলোর তুলনা করুন"),
    warranty: t("What is the warranty?", "ওয়ারেন্টি কত দিনের?"),
    charge: t("How long does charging take?", "চার্জ হতে কত সময় লাগে?"),
    other: t("What else do you sell?", "আর কী কী পাওয়া যায়?"),
    price: t("What is the price?", "দাম কত?"),
  };
  const person = [
    [t(`Call ${company.phone}`, `কল করুন ${company.phone}`), `tel:${company.phone}`],
    ["WhatsApp", "whatsapp"],
  ];
  const query = (slug) => [t("Send a query", "কোয়েরি পাঠান"), slug ? `/query?product=${slug}` : "/query"];

  const volts = +(s.match(/(\d+(?:\.\d+)?)\s*(?:v|volts?|ভোল্ট)(?![a-z])/i)?.[1] ?? 0);
  const amps = +(s.match(/(\d+)\s*(?:ah|অ্যাম্পিয়ার)/i)?.[1] ?? 0);
  const bay = +(s.match(/(\d{3,4})\s*(?:mm|মিমি|মিলিমিটার)/i)?.[1] ?? 0);
  const group = groupWords.find(([, l, b]) => has(s, l, b))?.[0];
  const known = volts || memory.volts;
  const exact = batteries.filter((p) => (!volts || Math.floor(p.volts) === Math.floor(volts)) && (!amps || p.ah === amps));

  if (s.length < 30 && has(s, "hi|hello|hey|salam|assalamu.*", "হ্যালো|হাই|সালাম|আসসালামু"))
    return {
      text: t("Hello! I can help you choose a battery, find another product, or explain charging and warranty. What do you need?", "আসসালামু আলাইকুম! ব্যাটারি বাছাই, অন্য পণ্য খোঁজা, চার্জিং বা ওয়ারেন্টি নিয়ে সাহায্য করতে পারি। কী জানতে চান?"),
      chips: [chips.battery, chips.other, chips.warranty],
    };
  if (s.length < 40 && has(s, "thanks?|thank you|thx|dhonnobad", "ধন্যবাদ")) return { text: t("You are welcome. Anything else?", "আপনাকেও ধন্যবাদ। আর কিছু জানতে চান?"), chips: [chips.battery, chips.other] };
  if (has(s, "human|person|agent|call|contact|number|whatsapp|address|location|branch(es)?|office|showroom|email|kothay|thikana", "মানুষ|যোগাযোগ|কল |ঠিকানা|শাখা|অফিস|শোরুম|হোয়াটসঅ্যাপ|ফোন নম্বর|ইমেইল"))
    return { text: t(`Our team is on ${company.phone}. The head office is at ${company.address.en}.`, `আমাদের টিমের নম্বর ${company.phone}। হেড অফিস: ${company.address.bn}।`), links: [...person, [t("Contact page", "যোগাযোগ পেজ"), "/contact"]] };
  if (has(s, "emi|instal?lments?|monthly|kisti", "কিস্তি|ইএমআই|মাসিক"))
    return { text: pick(faqs[3][1]), links: [[t("Ask about EMI", "কিস্তির জন্য জানান"), "/query?topic=emi"], ...person] };
  if (has(s, "warranty|guarantee|garanti|waranti|claim|repair|broken|damaged?|problem", "ওয়ারেন্টি|গ্যারান্টি|নষ্ট|মেরামত|সমস্যা"))
    return {
      text: t("MyPower batteries carry a 30-month guarantee and then a 20-month warranty. For other products it depends on the item.", "মাই পাওয়ার ব্যাটারিতে ৩০ মাস গ্যারান্টি, তারপর ২০ মাস ওয়ারেন্টি। অন্য পণ্যে তা পণ্যভেদে আলাদা।"),
      links: [[t("Check your dates", "মেয়াদ দেখুন"), "/support#warranty"], [t("Report a problem", "সমস্যা জানান"), "/query?topic=warranty"]],
    };
  if (has(s, "deliver(y|ed)?|shipping|courier|ship", "ডেলিভারি|কুরিয়ার|পাঠা")) return { text: pick(faqs.at(-1)[1]), links: [query(), ...person] };
  if (has(s, "price|cost|how much|discount|offer|dam|daam|taka", "দাম|মূল্য|ছাড়|অফার|টাকা")) {
    const one = (volts || amps) && exact.length === 1 ? exact[0].slug : memory.products?.length === 1 ? memory.products[0] : null;
    return { text: t("Prices are not listed on this site. Send a query with the product and quantity, and our team will tell you the current price.", "এই সাইটে দাম দেওয়া নেই। পণ্য ও পরিমাণ লিখে কোয়েরি পাঠান, আমাদের টিম বর্তমান দাম জানাবে।"), links: [query(one), ...person] };
  }
  if (has(s, "range|mileage|how far|km|kilomet(er|re)s?|cycles?|water ?proof|life ?(span|time)", "কত কিলো|কিলোমিটার|মাইলেজ|সাইকেল|ওয়াটারপ্রুফ|কত দূর"))
    return { text: t("I do not have a confirmed figure for that, so I will not guess. Our team can answer for your easy-bike.", "এ বিষয়ে নিশ্চিত তথ্য আমার কাছে নেই, তাই অনুমান করছি না। আপনার ইজি বাইকের জন্য আমাদের টিম সঠিক উত্তর দিতে পারবে।"), links: person };
  if (has(s, "charg(e|es|ing)|full charge", "চার্জ") && !has(s, "chargers?|power ?banks?", "চার্জার|পাওয়ার ?ব্যাংক") && (!group || group === "batteries"))
    return { text: t("On a 30A charger:", "30A চার্জারে:") + batteries.map((p) => `\n${p.name}: ${t(`about ${p.hours.join("–")} hours`, `প্রায় ${p.hours.join("–")} ঘণ্টা`)}`).join(""), chips: [chips.battery, chips.warranty] };
  if (has(s, "compare|difference|versus|vs", "তুলনা|পার্থক্য") && (!group || group === "batteries"))
    return {
      text: t("The three batteries side by side:", "তিনটি ব্যাটারি পাশাপাশি:") + batteries.map((p) => `\n${p.name}: ${p.kwh} kWh, ${p.kg} kg, ${p.len} mm`).join("") + t("\nMatch the voltage to your motor controller first.", "\nপ্রথমে কন্ট্রোলারের ভোল্টেজ মিলিয়ে নিন।"),
      products: batteries.map((p) => p.slug),
      chips: ["51.2V", "64V", chips.charge],
    };
  if (bay) {
    const list = batteries.filter((p) => p.len <= bay && (!known || Math.floor(p.volts) === Math.floor(known)));
    return list.length
      ? { text: t(`These fit a bay ${bay} mm long. It also needs 435 mm of width and 255 mm of height.`, `${bay} মিমি লম্বা জায়গায় এগুলো বসবে। প্রস্থ 435 ও উচ্চতা 255 মিমি লাগবে।`), products: list.map((p) => p.slug), chips: [chips.charge, chips.price] }
      : { text: t(`None of our packs fits in ${bay} mm. Send us a photo and we will look at it with you.`, `${bay} মিমি জায়গায় আমাদের কোনো ব্যাটারি বসবে না। একটি ছবি পাঠান, আমরা দেখে জানাব।`), links: person };
  }
  if (volts && !batteries.some((p) => Math.floor(p.volts) === Math.floor(volts)))
    return { text: t(`We do not list a ${volts}V battery. Ours are 51.2V and 64V, and voltages are not interchangeable. Please check with our team first.`, `${volts}V ব্যাটারি আমাদের তালিকায় নেই। আমাদের আছে 51.2V ও 64V, এবং এক ভোল্টেজের বদলে অন্যটি ব্যবহার করা যায় না। আগে আমাদের টিমের সঙ্গে কথা বলুন।`), links: person };
  if ((volts || amps) && exact.length)
    return {
      volts: exact[0].volts,
      text:
        exact.length === 1
          ? t(`The ${exact[0].name} stores ${exact[0].kwh} kWh, weighs ${exact[0].kg} kg and is ${exact[0].len} mm long. Check that your battery bay is long enough.`, `${exact[0].name}: শক্তি ${exact[0].kwh} kWh, ওজন ${exact[0].kg} kg, দৈর্ঘ্য ${exact[0].len} মিমি। ব্যাটারি রাখার জায়গা যথেষ্ট কি না দেখে নিন।`)
          : t(`There are ${exact.length} choices. The larger one stores more energy but is ${exact.at(-1).len} mm long. How long is your battery bay, in mm?`, `${exact.length}টি ব্যাটারি আছে। বড়টিতে শক্তি বেশি, তবে দৈর্ঘ্য ${exact.at(-1).len} মিমি। আপনার ব্যাটারি রাখার জায়গা কত মিমি লম্বা?`),
      products: exact.map((p) => p.slug),
      chips: exact.length === 1 ? [chips.charge, chips.warranty, chips.price] : [...new Set(["900 mm", "1000 mm"]), chips.charge],
    };
  if (has(s, "not sure|don'?t know|do not know|jani ?na", "নিশ্চিত নই|জানি না"))
    return { text: t("No problem. The voltage is printed on the motor controller or on the old battery. You can also send us a photo on WhatsApp.", "সমস্যা নেই। কন্ট্রোলার বা পুরোনো ব্যাটারির গায়ে ভোল্টেজ লেখা থাকে। চাইলে হোয়াটসঅ্যাপে ছবি পাঠান।"), links: person };
  if (has(s, "what else|other products?|all products|what do you (sell|have)|everything|besides", "আর কী|অন্য পণ্য|সব পণ্য|কী কী"))
    return { text: `${t("Batteries are our main work. We also supply:", "ব্যাটারি আমাদের মূল পণ্য। আরও আছে:")}\n${groups.slice(1).map((g) => pick(g.name)).join("\n")}`, links: [[t("See all products", "সব পণ্য দেখুন"), "/products"]], chips: groups.slice(1, 4).map((g) => pick(g.name)) };
  if (group === "batteries") return { text: t("Start with the voltage on your easy-bike's motor controller. Which one is it?", "প্রথমে আপনার ইজি বাইকের কন্ট্রোলারে লেখা ভোল্টেজ দেখুন। সেটি কত?"), chips: ["51.2V", "64V", t("I am not sure", "নিশ্চিত নই"), chips.compare] };

  const words = s.toLowerCase().match(/[\p{L}\p{M}\p{N}]{3,}/gu) ?? [];
  const rate = (x) => words.filter((w) => x.toLowerCase().includes(w)).length;
  if (group) {
    const list = goods.filter((p) => p.group === group).sort((a, b) => rate(`${b.name.en} ${b.name.bn} ${b.slug}`) - rate(`${a.name.en} ${a.name.bn} ${a.slug}`));
    return { text: t("Here is what we have in that group:", "এই ধরনের যা আছে:"), products: list.slice(0, 3).map((p) => p.slug), links: [[t("See all", "সব দেখুন"), `/products?group=${group}`]], sample: list.some((p) => p.sample) };
  }
  const best = faqs.map((f) => ({ f, n: rate(f[0].en) || rate(f[0].bn) })).filter((x) => x.n >= 2).sort((a, b) => b.n - a.n)[0];
  if (best) return { text: pick(best.f[1]), links: [[t("More questions", "আরও প্রশ্ন"), "/support#faq"]] };
  const found = products.filter((p) => rate(`${p.name.en} ${p.name.bn}`) > 0).slice(0, 3);
  if (found.length) return { text: t("Is this what you are looking for?", "এগুলোর কোনোটি খুঁজছেন?"), products: found.map((p) => p.slug), sample: found.some((p) => p.sample) };
  return {
    text: t("I do not know that one. I can help with batteries, other products, charging and warranty, or you can ask our team.", "এটির উত্তর আমার জানা নেই। ব্যাটারি, অন্য পণ্য, চার্জিং ও ওয়ারেন্টি নিয়ে সাহায্য করতে পারি, অথবা আমাদের টিমকে জিজ্ঞেস করুন।"),
    links: person,
    chips: [chips.battery, chips.other],
  };
}
