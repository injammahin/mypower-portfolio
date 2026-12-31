import { company, wa } from "@/data/site";

/**
 * There is no server behind this site yet, so a message goes out through the visitor's own WhatsApp or email.
 * When the backend is ready, post `body` to it here and every form follows.
 */
export function send(how, subject, body) {
  if (how === "mail") window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`MyPower: ${subject}`)}&body=${encodeURIComponent(body)}`;
  else window.open(wa(body), "_blank", "noopener");
}

/** Moves to the first field that has an error. Returns true when there is none. */
export function allRight(errors) {
  const first = Object.keys(errors)[0];
  if (first) document.querySelector(`[name="${first}"]`)?.focus();
  return !first;
}
