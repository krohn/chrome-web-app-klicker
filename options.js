const $ = (id) => document.getElementById(id);

const addRow = ({ domain = "", phrase = "" } = {}) => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input class="domain" placeholder="microsoft.com"></td>
    <td><input class="phrase" placeholder="Weiter in der Web-App"></td>
    <td><button class="remove" title="Regel löschen">✕</button></td>`;
  row.querySelector(".domain").value = domain;
  row.querySelector(".phrase").value = phrase;
  row.querySelector(".remove").addEventListener("click", () => row.remove());
  $("rules").append(row);
};

const render = (settings) => {
  $("delayMs").value = settings.delayMs;
  $("rules").replaceChildren();
  settings.rules.forEach(addRow);
};

const readRules = () =>
  [...$("rules").rows]
    .map((row) => ({
      domain: row.querySelector(".domain").value.trim().toLowerCase(),
      phrase: row.querySelector(".phrase").value.trim(),
    }))
    .filter(({ domain, phrase }) => domain && phrase);

const showStatus = (text, isError = false) => {
  $("status").textContent = text;
  $("status").classList.toggle("error", isError);
  setTimeout(() => ($("status").textContent = ""), isError ? 5000 : 2000);
};

// Prüft den Inhalt einer Import-Datei. Erwartet: { "rules": [{ "domain": "…", "phrase": "…" }] }
const parseRules = (json) => {
  const rules = JSON.parse(json)?.rules;
  if (!Array.isArray(rules)) throw new Error("Feld \"rules\" fehlt oder ist keine Liste.");
  return rules.map((rule, index) => {
    const domain = typeof rule?.domain === "string" ? rule.domain.trim().toLowerCase() : "";
    const phrase = typeof rule?.phrase === "string" ? rule.phrase.trim() : "";
    if (!domain || !phrase) throw new Error(`Regel ${index + 1}: "domain" oder "phrase" fehlt.`);
    return { domain, phrase };
  });
};

$("add").addEventListener("click", () => addRow());

$("export").addEventListener("click", () => {
  const json = JSON.stringify({ rules: readRules() }, null, 2);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  link.download = "teams-in-webapp-regeln.json";
  link.click();
  URL.revokeObjectURL(link.href);
});

$("import").addEventListener("click", () => $("importFile").click());

$("importFile").addEventListener("change", async () => {
  const file = $("importFile").files[0];
  $("importFile").value = "";
  if (!file) return;
  try {
    const rules = parseRules(await file.text());
    await chrome.storage.sync.set({ rules });
    $("rules").replaceChildren();
    rules.forEach(addRow);
    showStatus(`${rules.length} Regeln importiert und gespeichert.`);
  } catch (error) {
    showStatus(`Import fehlgeschlagen: ${error.message}`, true);
  }
});

$("save").addEventListener("click", async () => {
  const delayMs = Number.parseInt($("delayMs").value, 10);
  const settings = {
    delayMs: Number.isFinite(delayMs) && delayMs >= 0 ? delayMs : DEFAULT_SETTINGS.delayMs,
    rules: readRules(),
  };
  await chrome.storage.sync.set(settings);
  render(settings);
  showStatus("Gespeichert.");
});

$("reset").addEventListener("click", async () => {
  await chrome.storage.sync.set(DEFAULT_SETTINGS);
  render(DEFAULT_SETTINGS);
  showStatus("Vorgaben wiederhergestellt.");
});

chrome.storage.sync.get(DEFAULT_SETTINGS).then(render);
