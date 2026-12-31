import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const b = (en, bn) => ({ en, bn });

/** The company's contact details. Change them here and the whole site follows. */
export const company = {
  phone: "01711-355143",
  email: "info@mypowerbd.com",
  address: b("House 117, Road 9/A, Dhanmondi, Dhaka, Bangladesh", "হাউস ১১৭, রোড ৯/এ, ধানমন্ডি, ঢাকা, বাংলাদেশ"),
  map: "https://www.google.com/maps/search/?api=1&query=House+117+Road+9%2FA+Dhanmondi+Dhaka",
};
export const wa = (text = "") => `https://wa.me/88${company.phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const whatsappIcon = faWhatsapp;

export const menu = [
  ["/products", b("Products", "পণ্য")],
  ["/batteries", b("Batteries", "ব্যাটারি")],
  ["/technology", b("Technology", "প্রযুক্তি")],
  ["/about", b("About us", "আমাদের কথা")],
  ["/support", b("Support", "সাপোর্ট")],
  ["/contact", b("Contact", "যোগাযোগ")],
];

export const faqs = [
  [
    b("Which battery fits my easy-bike?", "আমার ইজি বাইকে কোন ব্যাটারি লাগবে?"),
    b(
      "Match the voltage first. A 51.2V pack and a 64V pack are not interchangeable, so check the rating on your motor controller. After that, a higher Ah stores more energy. Measure the battery bay too: the packs are 700, 840 and 955 mm long.",
      "প্রথমে ভোল্টেজ মিলিয়ে নিন। 51.2V আর 64V ব্যাটারি একটির বদলে আরেকটি ব্যবহার করা যায় না, তাই কন্ট্রোলারের রেটিং দেখে নিন। এরপর Ah যত বেশি, শক্তি তত বেশি জমা থাকে। ব্যাটারি রাখার জায়গাটিও মাপুন: দৈর্ঘ্য 700, 840 ও 955 মিমি।",
    ),
  ],
  [
    b("How long does charging take?", "চার্জ হতে কত সময় লাগে?"),
    b("On a 30A charger, the 178Ah packs take about 6–7 hours and the 206Ah pack takes about 7–8 hours.", "30A চার্জারে 178Ah ব্যাটারিতে প্রায় ৬–৭ ঘণ্টা এবং 206Ah ব্যাটারিতে প্রায় ৭–৮ ঘণ্টা লাগে।"),
  ],
  [
    b("What guarantee do MyPower batteries carry?", "মাই পাওয়ার ব্যাটারিতে কত দিনের গ্যারান্টি?"),
    b("30 months guarantee plus 20 months warranty. The written terms explain what each part covers.", "৩০ মাস গ্যারান্টি এবং ২০ মাস ওয়ারেন্টি। কোনটিতে কী কী পাওয়া যাবে তা লিখিত শর্তে থাকবে।"),
  ],
  [
    b("Can I pay by EMI?", "কিস্তিতে কেনা যাবে?"),
    b(
      "Yes, you can ask for EMI on a battery. Mention it in your query and we call you. A request is not an approval; the bank or financing partner decides.",
      "হ্যাঁ, ব্যাটারির জন্য কিস্তির অনুরোধ করতে পারেন। কোয়েরিতে লিখে দিন, আমরা কল করব। অনুরোধ মানেই অনুমোদন নয়; সিদ্ধান্ত ব্যাংক বা ফাইন্যান্সিং পার্টনারের।",
    ),
  ],
  [
    b("Do you sell anything besides batteries?", "ব্যাটারি ছাড়া আর কী পাওয়া যায়?"),
    b("Yes. Batteries are our main work, and we also supply mobile phones, headphones and earbuds, smartwatches and mobile accessories.", "হ্যাঁ। ব্যাটারি আমাদের মূল পণ্য, পাশাপাশি আছে মোবাইল ফোন, হেডফোন ও ইয়ারবাড, স্মার্টওয়াচ এবং মোবাইল এক্সেসরিজ।"),
  ],
  [
    b("How is a battery delivered?", "ব্যাটারি কীভাবে ডেলিভারি হয়?"),
    b("The packs weigh 72 to 102 kg, so our team confirms the delivery method and charge with you by phone.", "ব্যাটারির ওজন 72 থেকে 102 কেজি, তাই ডেলিভারির পদ্ধতি ও চার্জ আমাদের টিম ফোনে নিশ্চিত করে।"),
  ],
];
