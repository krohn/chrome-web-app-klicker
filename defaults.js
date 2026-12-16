// Vorgabewerte für die Einstellungen. Wird von content.js und options.js genutzt.
// Jede Regel verbindet genau eine Website mit genau einem Suchwort.
const DEFAULT_SETTINGS = {
  delayMs: 250,
  rules: [
    { domain: "microsoft.com", phrase: "Stattdessen die Web-App verwenden" },
    { domain: "microsoft.com", phrase: "Stattdessen die Webapp benutzen" },
    { domain: "microsoft.com", phrase: "Weiter in der Web-App" },
    { domain: "msac.com", phrase: "Stattdessen die Web-App verwenden" },
    { domain: "msac.com", phrase: "Stattdessen die Webapp benutzen" },
    { domain: "msac.com", phrase: "Weiter in der Web-App" },
  ],
};
