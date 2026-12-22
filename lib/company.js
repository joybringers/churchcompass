// Single source of truth for who owns the ELMORIL brand and where it is registered.
// To show another country, add one entry to `registrations` and every footer updates.
// Do NOT add tax IDs (TIN/VAT) here - this file feeds public pages.

export const COMPANY = {
  name: "ELMORIL Limited",
  brand: "ELMORIL™",
  // Countries where the ELMORIL trademark is REGISTERED (certificate issued). Keep ™ not ® in headings:
  // the UK application is still pending, so ® would be wrong for UK visitors.
  trademarkRegisteredIn: ["Nigeria"],
  registrations: [
    { country: "United Kingdom", place: "the United Kingdom", detail: "England & Wales", label: "Company No.", number: "16945201" },
    { country: "Nigeria", detail: "CAC", label: "RC", number: "10052884" },
  ],
};

// "United Kingdom (England & Wales, Company No. 16945201) and Nigeria (CAC, RC 10052884)"
export function registeredInText(c = COMPANY) {
  const parts = c.registrations.map(
    (r) => `${r.place || r.country} (${[r.detail, `${r.label} ${r.number}`].filter(Boolean).join(", ")})`
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0] || "";
}

export const TRADEMARK_LINE =
  `${COMPANY.brand} is a trademark of ${COMPANY.name}` +
  (COMPANY.trademarkRegisteredIn.length ? `, registered in ${COMPANY.trademarkRegisteredIn.join(" and ")}` : "") +
  ".";
export const REGISTERED_LINE = `${COMPANY.name} is a company registered in ${registeredInText()}.`;
export const LEGAL_LINE = `${TRADEMARK_LINE} ${REGISTERED_LINE}`;
