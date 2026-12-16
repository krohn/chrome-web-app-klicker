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

const showStatus = (text) => {
  $("status").textContent = text;
  setTimeout(() => ($("status").textContent = ""), 2000);
};

$("add").addEventListener("click", () => addRow());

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
