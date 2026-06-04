const DEFAULT = 'button[aria-label="Send message"]';
const BASE_URL = "https://claude.ai/new?q=%s";

const input = document.getElementById("selector");
const status = document.getElementById("status");
const toast = document.getElementById("toast");
const themeBtn = document.getElementById("theme");
const requirePinCb = document.getElementById("require-pin");
const pinSection = document.getElementById("pin-section");
const pinDisplay = document.getElementById("pin-display");
const pinInput = document.getElementById("pin-input");
const setPinBtn = document.getElementById("set-pin");
const pinRow = document.querySelector(".pin-row");
const searchUrl = document.getElementById("search-url");

const SVG_SUN = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const SVG_MOON = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}

function flash(msg, copied) {
  status.textContent = msg;
  setTimeout(() => { status.textContent = ""; }, 1600);
  if (copied) showToast(`Copied: ${copied}`);
}

function applyTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  themeBtn.innerHTML = dark ? SVG_SUN : SVG_MOON;
}

function randomPin() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function setPin(pin) {
  pinDisplay.textContent = pin;
  searchUrl.value = `${BASE_URL}&pin=${pin}`;
}

function setPinVisible(visible) {
  pinSection.classList.toggle("visible", visible);
}

chrome.storage.sync.get({ selector: DEFAULT, dark: false, requirePin: false, pin: randomPin() }, (data) => {
  input.value = data.selector;
  applyTheme(data.dark);
  requirePinCb.checked = data.requirePin;
  setPin(data.pin);
  setPinVisible(data.requirePin);
  if (!data.pin) chrome.storage.sync.set({ pin: data.pin });
});

document.getElementById("save").addEventListener("click", () => {
  chrome.storage.sync.set({ selector: input.value.trim() }, () => flash("Saved"));
});

document.getElementById("reset").addEventListener("click", () => {
  input.value = DEFAULT;
  chrome.storage.sync.set({ selector: DEFAULT }, () => flash("Reset to default"));
});

themeBtn.addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("dark");
  applyTheme(dark);
  chrome.storage.sync.set({ dark });
});

requirePinCb.addEventListener("change", () => {
  const on = requirePinCb.checked;
  setPinVisible(on);
  chrome.storage.sync.set({ requirePin: on });
});

function enterPinEditMode() {
  pinInput.value = pinDisplay.textContent;
  pinRow.classList.add("editing");
  setPinBtn.textContent = "Save PIN";
  pinInput.focus();
  pinInput.select();
}

function exitPinEditMode(save) {
  if (save) {
    const val = pinInput.value;
    if (!/^\d{4}$/.test(val)) { flash("PIN must be 4 digits"); return; }
    setPin(val);
    chrome.storage.sync.set({ pin: val });
    showToast(`PIN changed to ${val}`);
  }
  pinRow.classList.remove("editing");
  setPinBtn.textContent = "Set PIN manually";
}

setPinBtn.addEventListener("click", () => {
  pinRow.classList.contains("editing") ? exitPinEditMode(true) : enterPinEditMode();
});

pinInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") exitPinEditMode(true);
  if (e.key === "Escape") exitPinEditMode(false);
});

document.getElementById("new-pin").addEventListener("click", () => {
  exitPinEditMode(false);
  const pin = randomPin();
  setPin(pin);
  chrome.storage.sync.set({ pin });
  showToast(`PIN changed to ${pin}`);
});

document.getElementById("copy-url").addEventListener("click", () => {
  navigator.clipboard.writeText(searchUrl.value).then(() => flash("Copied", searchUrl.value));
});

const openSettingsBtn = document.getElementById("open-settings");
if (navigator.userAgent.includes("Firefox")) {
  const FF_URL = "about:preferences#search";
  const wrapper = document.createElement("div");
  wrapper.className = "row";
  wrapper.style = "margin-top: 4px; align-items: center; flex-wrap: wrap; gap: 8px;";
  const note = Object.assign(document.createElement("span"), {
    className: "field-desc",
    style: "margin: 0;",
    textContent: "Go to about:preferences#search to manage search engines.",
  });
  const copyBtn = Object.assign(document.createElement("button"), { textContent: "Copy URL" });
  copyBtn.addEventListener("click", () =>
    navigator.clipboard.writeText(FF_URL).then(() => flash("Copied", FF_URL))
  );
  wrapper.append(note, copyBtn);
  openSettingsBtn.replaceWith(wrapper);
} else {
  openSettingsBtn.addEventListener("click", () => {
    chrome.tabs.create({ url: "chrome://settings/searchEngines" });
  });
}
