import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => twMerge(clsx(inputs));
export const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const lerp = (a, b, k) => a + (b - a) * k;
/** How far `n` has come between `a` and `b`, eased at both ends. */
export const between = (n, a, b) => {
  const k = clamp((n - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/** Turns +8801…, 8801… or 01… into 01XXXXXXXXX, or returns null. */
export function normalizeMobile(value = "") {
  const bn = "০১২৩৪৫৬৭৮৯";
  const digits = value
    .replace(/[০-৯]/g, (d) => bn.indexOf(d))
    .replace(/\D/g, "")
    .replace(/^(00)?88/, "");
  return /^01[3-9]\d{8}$/.test(digits) ? digits : null;
}
