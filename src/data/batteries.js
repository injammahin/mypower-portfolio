const files = import.meta.glob("@/assets/b*.webp", { eager: true, import: "default" });
const file = (name) => Object.entries(files).find(([path]) => path.endsWith(`/${name}.webp`))[1];
const photo = (n) => ({ src: file(n), srcSet: `${file(`${n}-sm`)} 640w, ${file(n)} 1600w`, label: file(`${n}-label`) });

/** The numbers printed on the leaflets. `hours` is a full charge on a 30A charger. Lengths are in mm. */
const pack = (slug, img, volts, ah, wh, cells, len, kg, hours, full, cutoff) => ({
  slug, volts, ah, wh, cells, len, wide: 435, high: 255, kg, hours, full, cutoff, photo: photo(img),
  name: `${volts}V ${ah}Ah`,
  kwh: (wh / 1000).toFixed(1),
  size: `${len} × 435 × 255 mm`,
});

export const batteries = [
  pack("mypower-51-2v-178ah", "b51", 51.2, 178, 9114, 16, 700, 72, [6, 7], 58.4, 40),
  pack("mypower-64v-178ah", "b64s", 64, 178, 11392, 20, 840, 89, [6, 7], 73, 50),
  pack("mypower-64v-206ah", "b64l", 64, 206, 13184, 20, 955, 102, [7, 8], 73, 50),
];
export const longest = 955;
