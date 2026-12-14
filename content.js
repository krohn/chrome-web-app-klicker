(() => {
  const ALLOWED_DOMAINS = ["microsoft.com", "msac.com"];

  const host = window.location.hostname;
  const isAllowed = ALLOWED_DOMAINS.some(
    (domain) => host === domain || host.endsWith("." + domain)
  );
  if (!isAllowed) return;

  const TARGET_PHRASES = [
    "Stattdessen die Web-App verwenden",
    "Stattdessen die Webapp benutzen",
    "Weiter in der Web-App",
  ];

  const normalize = (text) => (text || "").replace(/\s+/g, " ").trim();

  const isMatch = (element) => {
    const text = normalize(element.textContent);
    return TARGET_PHRASES.some((phrase) => text.includes(phrase));
  };

  const clicked = new WeakSet();

  const clickMatchingButtons = () => {
    const elements = document.querySelectorAll('button, a, [role="button"]');
    for (const element of elements) {
      if (clicked.has(element)) continue;
      if (!isMatch(element)) continue;
      clicked.add(element);
      try {
        element.click();
        console.info("Teams-in-WebApp: Button geklickt:", normalize(element.textContent));
      } catch (error) {
        console.warn("Teams-in-WebApp: Klick fehlgeschlagen", error);
      }
    }
  };

  let timer = null;
  const scheduleClick = () => {
    clearTimeout(timer);
    timer = setTimeout(clickMatchingButtons, 250);
  };

  const start = () => {
    scheduleClick();

    // Später (z. B. per SPA-Navigation) erscheinenende Buttons erfassen.
    const observer = new MutationObserver(scheduleClick);
    observer.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
