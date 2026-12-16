(async () => {
  const settings = await chrome.storage.sync.get(DEFAULT_SETTINGS);

  const host = window.location.hostname;
  const phrases = settings.rules
    .filter(({ domain }) => host === domain || host.endsWith("." + domain))
    .map(({ phrase }) => phrase);
  if (phrases.length === 0) return;

  const normalize = (text) => (text || "").replace(/\s+/g, " ").trim();

  const isMatch = (element) => {
    const text = normalize(element.textContent);
    return phrases.some((phrase) => text.includes(phrase));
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
    timer = setTimeout(clickMatchingButtons, settings.delayMs);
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
