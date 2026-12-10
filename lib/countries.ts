import type { Locale } from "@/lib/translations";

export type CountryOption = { code: string; name: string };

export function getCountryOptions(locale: Locale): CountryOption[] {
  const displayNames = new Intl.DisplayNames([locale], { type: "region" });
  const countries: CountryOption[] = [];

  for (let first = 65; first <= 90; first += 1) {
    for (let second = 65; second <= 90; second += 1) {
      const code = String.fromCharCode(first, second);
      const name = displayNames.of(code);
      if (name && name !== code && !name.toLowerCase().startsWith("unknown")) {
        countries.push({ code, name });
      }
    }
  }

  return countries.sort((a, b) => a.name.localeCompare(b.name, locale));
}

export const worldMapPoints: Record<string, [number, number]> = {
  US: [19, 34], CA: [20, 20], MX: [22, 43], BR: [34, 68], AR: [36, 82],
  GB: [47, 25], FR: [49, 29], DE: [52, 26], ES: [48, 34], IT: [52, 32],
  NO: [53, 14], TR: [57, 34], UA: [59, 27], RU: [69, 19], EG: [55, 43],
  NG: [50, 51], ZA: [55, 74], KE: [59, 57], SA: [59, 43], AE: [62, 44],
  IR: [63, 38], AF: [66, 38], PK: [69, 40], IN: [71, 47], BD: [75, 43],
  CN: [78, 35], JP: [88, 35], TH: [78, 49], ID: [82, 58], AU: [85, 72]
};
