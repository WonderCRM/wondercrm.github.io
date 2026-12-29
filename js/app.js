import "./install-button.js";

const translations = {
  ru: {
    installApp: "Установить приложение",
    firmwareLabel: "УСТАНОВКА ПРОШИВКИ WiFi-CLOCK",
    boardTypeLabel: "ВЫБЕРИТЕ ПЛАТУ",
    currentVersion: "Версия",
    selectionHint: "Выберите плату, чтобы продолжить",
    selectedDevice: "ВЫБРАНО",
    guidePdf32: "Инструкция ESP32",
		guidePdf8266: "Инструкция ESP8266",
    driversTitle: "USB-драйверы",
    driversHint: "при необходимости",
    loading: "Загрузка…",
    versionUnavailable: "Нет данных",
    versionError: "Не удалось загрузить версию прошивки. Проверьте подключение и обновите страницу.",
    installReady: "Плата выбрана. Подключите её по USB и нажмите «Установить».",
    secureWarning: "Для прошивки откройте сайт по HTTPS. Web Serial работает только в защищённом контексте.",
    serialWarning: "Этот браузер не поддерживает Web Serial. Используйте актуальный Chrome или Edge на компьютере.",
    offlineWarning: "Нет подключения к интернету. Для загрузки прошивки может понадобиться сеть.",
    installed: "WiFi-CLOCK добавлен на устройство."
  },
  en: {
    installApp: "Install app",
    firmwareLabel: "FIRMWARE INSTALLER WiFi-CLOCK",
    boardTypeLabel: "SELECT YOUR BOARD",
    currentVersion: "Version",
    selectionHint: "Select a board to continue",
    selectedDevice: "SELECTED",
		guidePdf32: "User guide ESP32",
    guidePdf8266: "User guide ESP8266",
    driversTitle: "USB drivers",
    driversHint: "if needed",
    loading: "Loading…",
    versionUnavailable: "Unavailable",
    versionError: "Could not load the firmware version. Check your connection and refresh the page.",
    installReady: "Board selected. Connect it via USB and press Install.",
    secureWarning: "Open this website over HTTPS to flash firmware. Web Serial requires a secure context.",
    serialWarning: "This browser does not support Web Serial. Use the latest Chrome or Edge on a desktop computer.",
    offlineWarning: "You are offline. A network connection may be required to download firmware.",
    installed: "WiFi-CLOCK has been added to your device."
  }
};

// The upstream firmware flow is retained. These pairs localize its Shadow DOM UI
// without changing the serial connection, manifest parsing, or flashing routines.
const installerTranslations = {
  en: [
    ["Ваш браузер не поддерживает установку прошивки WiFi-CLOCK. Используйте Google Chrome или Microsoft Edge.", "Your browser does not support WiFi-CLOCK firmware installation. Use Google Chrome or Microsoft Edge."],
    ["Установка прошивки WiFi-CLOCK через веб-установщик доступна только по протоколу HTTPS.", "The WiFi-CLOCK web installer is available only over HTTPS."],
    ["Установка WiFi-CLOCK через Web установщик, доступна только по протоколу HTTPS.", "The WiFi-CLOCK web installer is available only over HTTPS."],
    ["Введите учетные данные сети Wi-Fi, к которой вы хотите подключить свое устройство.", "Enter the Wi-Fi credentials for the network you want your device to connect to."],
    ["Введите учетные данные сети Wi-Fi, к которой вы хотите подключить устройство.", "Enter the Wi-Fi credentials for the network you want your device to connect to."],
    ["Введите данные сети Wi-Fi, к которой вы хотите подключить устройство.", "Enter the Wi-Fi credentials for the network you want your device to connect to."],
    ["Пожалуйста не закрывайте эту страницу!", "Please do not close this page!"],
    ["Пожалуйста, не закрывайте эту страницу!", "Please do not close this page!"],
    ["Все существующие данные будут удалены с вашего устройства.", "All existing data on your device will be erased."],
    ["Закройте любое другое приложение, использующее его, и повторите попытку.", "Close any other application using the port and try again."],
    ["Закройте другие приложения, использующие порт, и повторите попытку.", "Close any other application using the port and try again."],
    ["COM порт не готов.", "The serial port is not ready."],
    ["COM-порт не готов.", "The serial port is not ready."],
    ["Установка завершена!", "Installation complete!"],
    ["Устройство подключено к сети!", "Device connected to the network!"],
    ["Подготовка к установке", "Preparing installation"],
    ["Подключение", "Connecting"],
    ["Ошибка", "Error"],
    ["Далее", "Next"],
    ["Нет подключения", "No connection"],
    ["Удалить", "Erase"],
    ["Обновить", "Update"],
    ["Настройка Wi-Fi", "Configure Wi-Fi"],
    ["Подключить Wi-Fi", "Connect to Wi-Fi"],
    ["Изменить Wi-Fi", "Change Wi-Fi"],
    ["Подключение к сети", "Trying to connect"],
    ["Не удалось подключиться", "Unable to connect"],
    ["Подготовка", "Preparing"],
    ["Не удалось загрузить manifest", "Failed to download manifest"],
    ["Отключено", "Disconnected"],
    ["Панель управления", "Control panel"],
    ["Логи & Консоль", "Logs & Console"],
    ["Логи и консоль", "Logs & Console"],
    ["Сбросить данные", "Erase data"],
    ["Неизвестная ошибка", "Unknown error"],
    ["Подключить", "Connect"],
    ["Продолжить", "Continue"],
    ["Перезагрузить", "Restart"],
    ["Пропустить", "Skip"],
    ["Установить", "Install"],
    ["УСТАНОВИТЬ", "INSTALL"],
    ["Закрыть", "Close"],
    ["Назад", "Back"],
    ["Пароль", "Password"],
    ["Имя сети", "Network name"],
    ["Установка", "Installing"],
    ["Удаление", "Erasing"],
    ["Почти готово", "Almost done"],
    ["Это займет", "This will take"],
    ["около минуты", "about one minute"],
    ["несколько минут", "a few minutes"],
    ["Вы хотите перезагрузить устройство и стереть все существующие данные с вашего устройство?", "Do you want to restart the device and erase all existing data?"],
    ["Вы хотите", "Do you want to"],
    ["Ваше устройство работает", "Your device is running"],
    ["обновить до", "update to"],
    ["установить", "install"],
    ["версии", "version"],
    ["на", "on"],
    ["Добавить в Home Assistant", "Add to Home Assistant"],
    ["Открыть устройство", "Visit Device"],
    ["Пожалуйста, попробуйте ещё раз", "Please try again"],
    ["Ошибка:", "Error:"],
    ["COM-порт", "serial port"]
  ],
  ru: [
    ["Your browser does not support WiFi-CLOCK firmware installation. Use Google Chrome or Microsoft Edge.", "Ваш браузер не поддерживает установку прошивки WiFi-CLOCK. Используйте Google Chrome или Microsoft Edge."],
    ["The WiFi-CLOCK web installer is available only over HTTPS.", "Установка прошивки WiFi-CLOCK через веб-установщик доступна только по протоколу HTTPS."],
    ["Enter the Wi-Fi credentials for the network you want your device to connect to.", "Введите данные сети Wi-Fi, к которой вы хотите подключить устройство."],
    ["Please do not close this page!", "Пожалуйста, не закрывайте эту страницу!"],
    ["All existing data on your device will be erased.", "Все существующие данные будут удалены с вашего устройства."],
    ["Close any other application using the port and try again.", "Закройте другие приложения, использующие порт, и повторите попытку."],
    ["The serial port is not ready.", "COM-порт не готов."],
    ["Installation complete!", "Установка завершена!"],
    ["Device connected to the network!", "Устройство подключено к сети!"],
    ["Preparing installation", "Подготовка к установке"],
    ["Connecting", "Подключение"],
    ["Error", "Ошибка"],
    ["Next", "Далее"],
    ["No connection", "Нет подключения"],
    ["Erase", "Стереть"],
    ["Update", "Обновить"],
    ["Configure Wi-Fi", "Настройка Wi-Fi"],
    ["Connect to Wi-Fi", "Подключить Wi-Fi"],
    ["Change Wi-Fi", "Изменить Wi-Fi"],
    ["Trying to connect", "Подключение к сети"],
    ["Unable to connect", "Не удалось подключиться"],
    ["Preparing", "Подготовка"],
    ["Failed to download manifest", "Не удалось загрузить manifest"],
    ["Disconnected", "Соединение прервано"],
    ["Serial port is not readable/writable.", "COM-порт недоступен для чтения или записи."],
    ["Logs", "Логи"],
    ["Control panel", "Панель управления"],
    ["Logs & Console", "Логи и консоль"],
    ["Reset data", "Сбросить данные"],
    ["Erase data", "Сбросить данные"],
    ["Unknown error", "Неизвестная ошибка"],
    ["Connect to Wi-Fi", "Подключить Wi-Fi"],
    ["Change Wi-Fi", "Изменить Wi-Fi"],
    ["Configure Wi-Fi", "Настройка Wi-Fi"],
    ["Trying to connect", "Подключение к сети"],
    ["Unable to connect", "Не удалось подключиться"],
    ["Connect", "Подключить"],
    ["Continue", "Продолжить"],
    ["Restart", "Перезагрузить"],
    ["Skip", "Пропустить"],
    ["Install", "Установить"],
    ["INSTALL", "УСТАНОВИТЬ"],
    ["Close", "Закрыть"],
    ["Back", "Назад"],
    ["Password", "Пароль"],
    ["Network name", "Имя сети"],
    ["Installing", "Установка"],
    ["Erasing", "Удаление"],
    ["Almost done", "Почти готово"],
    ["This will take", "Это займёт"],
    ["about one minute", "около минуты"],
    ["a few minutes", "несколько минут"],
    ["Do you want to restart the device and erase all existing data?", "Вы хотите перезагрузить устройство и стереть все существующие данные?"],
    ["Do you want to", "Вы хотите"],
    ["Your device is running", "Ваше устройство работает"],
    ["update to", "обновить до"],
    ["install", "установить"],
    ["version", "версии"],
    ["on", "на"],
    ["Add to Home Assistant", "Добавить в Home Assistant"],
    ["Visit Device", "Открыть устройство"],
    ["Please try again", "Пожалуйста, попробуйте ещё раз"],
    ["Error:", "Ошибка:"],
    ["serial port", "COM-порт"]
  ]
};

const installerTheme = `
  :host {
    color-scheme: dark;
    font-family: var(--wifi-clock-font, system-ui, sans-serif) !important;
    font-size: 14px !important;
    color: var(--wifi-clock-text, #eff7e6);
    --mdc-theme-primary: #c7f36b;
    --mdc-theme-on-primary: #17200b;
    --mdc-theme-secondary: #c7f36b;
    --mdc-theme-on-secondary: #17200b;
    --mdc-theme-surface: #11190c;
    --mdc-theme-on-surface: #eff7e6;
    --mdc-theme-text-primary-on-background: #eff7e6;
    --mdc-theme-text-secondary-on-background: #bdcbaa;
    --mdc-dialog-heading-ink-color: #f0f7e6;
    --mdc-dialog-content-ink-color: #cfdbc1;
    --mdc-dialog-scrim-color: rgba(3, 7, 2, .78);
    --mdc-dialog-max-width: 440px;
    --mdc-dialog-box-shadow: 0 25px 90px rgba(0,0,0,.58), 0 0 42px rgba(164,210,75,.12);
    --mdc-text-field-ink-color: #eff7e6;
    --mdc-text-field-label-ink-color: #aebf9a;
    --mdc-text-field-idle-line-color: rgba(190,224,132,.35);
    --mdc-text-field-hover-line-color: #b7e65f;
    --mdc-text-field-focused-label-color: #c7f36b;
    --mdc-text-field-fill-color: rgba(24,35,15,.8);
    --mdc-text-field-outlined-idle-border-color: rgba(190,224,132,.35);
    --mdc-text-field-outlined-hover-border-color: rgba(205,245,140,.7);
    --mdc-text-field-outlined-focused-border-color: #c7f36b;
    --mdc-typography-font-family: var(--wifi-clock-font, system-ui, sans-serif);
    --mdc-typography-button-font-family: var(--wifi-clock-font, system-ui, sans-serif);
  }
  *, *::before, *::after { box-sizing: border-box; }
  button, input, textarea { font-family: var(--wifi-clock-font, system-ui, sans-serif) !important; font-size: 14px !important; }
  small, .mdc-typography--caption, .mdc-typography--overline { font-size: 12px !important; }
  button:focus-visible, input:focus-visible { outline: 2px solid #c7f36b !important; outline-offset: 2px; }
  .mdc-dialog__surface { border: 1px solid rgba(198,235,142,.28); border-radius: 20px !important; background: #10180b !important; overflow: hidden; }
  .mdc-dialog__title { padding: 18px 22px 10px !important; color: #f0f7e6 !important; font-family: var(--wifi-clock-font, system-ui, sans-serif) !important; font-size: 19px !important; font-weight: 750 !important; }
  .mdc-dialog__content { padding: 8px 22px 20px !important; color: #cfdbc1 !important; font-family: var(--wifi-clock-font, system-ui, sans-serif) !important; font-size: 14px !important; line-height: 1.55 !important; }
  .mdc-dialog__actions { padding: 5px 16px 16px !important; border-top-color: rgba(190,224,132,.12) !important; }
  .mdc-dialog__scrim { background: rgba(3,7,2,.8) !important; backdrop-filter: blur(7px); }
  .mdc-dialog__surface table { color: #dce8d1 !important; font-size: 13px !important; }
  .mdc-dialog__surface table td { padding: 5px 3px; }
  .center { color: #e8f2de; font-size: 14px; line-height: 1.5; }
  .progress-pct { color: #d7f79d; font: 800 14px/1.2 ui-monospace, monospace; margin-top: 8px; }
  .error { color: #ff9a8d !important; }
  .danger { --mdc-theme-primary: #cf7868 !important; --mdc-theme-on-primary: #fff !important; }
  ewt-console {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    color-scheme: dark;
    overflow-x: hidden !important;
  }
  /* Keep the log panel at the component's natural/default width. Long serial
     lines wrap instead of widening the panel or creating a horizontal bar. */
  ewt-console *, ewt-console *::before, ewt-console *::after { box-sizing: border-box; max-width: 100%; }
  ewt-console pre, ewt-console code, ewt-console [class*=log], ewt-console [class*=console],
  ewt-console [class*=output], ewt-console [part*=log], ewt-console [part*=console] {
    white-space: pre-wrap !important;
    overflow-wrap: anywhere !important;
    word-break: break-word !important;
    max-width: 100% !important;
  }
  ewt-console [class*=scroll], ewt-console [part*=scroll] { overflow-x: hidden !important; }
  @media (max-width: 600px) {
    :host { width: 100% !important; max-width: 100vw !important; }
    .mdc-dialog__surface { width: calc(100vw - 24px) !important; max-width: calc(100vw - 24px) !important; }
    ewt-console { width: 100% !important; }
  }
`;

const outerInstallerTheme = `
  :host { display: block !important; width: 100% !important; font-family: var(--wifi-clock-font, system-ui, sans-serif) !important; }
  button {
    display: block !important; width: 100% !important; min-height: 52px !important; margin: 0 !important;
    padding: 13px 18px !important; border: 1px solid rgba(222,255,170,.62) !important; border-radius: 13px !important;
    color: #17200b !important; background: linear-gradient(135deg, #d8ff91 0%, #b7e65f 100%) !important;
    font: 850 14px/1.2 var(--wifi-clock-font, system-ui, sans-serif) !important; letter-spacing: .07em !important;
    box-shadow: 0 7px 22px rgba(164,210,75,.17), inset 0 1px rgba(255,255,255,.62) !important;
    transition: transform .24s ease, box-shadow .24s ease, filter .24s ease !important;
  }
  button:hover { transform: translateY(-2px); filter: brightness(1.035); box-shadow: 0 11px 28px rgba(164,210,75,.24), inset 0 1px rgba(255,255,255,.7) !important; }
  button:active { transform: translateY(0) scale(.99); }
  button:focus-visible { outline: 3px solid rgba(204,244,134,.8) !important; outline-offset: 3px; }
  :host([active]) button { color: #aab79d !important; background: #28321d !important; border-color: rgba(190,224,132,.2) !important; box-shadow: none !important; }
`;

const versionFields = { "32": "version32", "8266": "version8266" };
const manifestCache = Object.create(null);
const observedRoots = new WeakSet();
const styledRoots = new WeakSet();
let activeLanguage = "ru";
let selectedBoard = null;
let installPromptEvent = null;
let toastTimer = 0;

const installButton = document.getElementById("installButton");
const installArea = document.getElementById("installArea");
const selectionHint = document.getElementById("selectionHint");
const browserWarning = document.getElementById("browserWarning");
const browserWarningText = document.getElementById("browserWarningText");
const toast = document.getElementById("toast");

function safeStorageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function safeStorageSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage can be disabled. */ }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function updateClock() {
  const now = new Date();
  document.getElementById("clockHours").textContent = String(now.getHours()).padStart(2, "0");
  document.getElementById("clockMinutes").textContent = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("clockSeconds").textContent = String(now.getSeconds()).padStart(2, "0");
  const locale = activeLanguage === "en" ? "en-GB" : "ru-RU";
  document.getElementById("clockDate").textContent = new Intl.DateTimeFormat(locale, {
    weekday: "long", day: "numeric", month: "long"
  }).format(now);
}

function translateValue(value) {
  let result = value;
  const pairs = installerTranslations[activeLanguage].slice().sort((a, b) => b[0].length - a[0].length);
  for (const [source, target] of pairs) {
    if (result === source) return target;
  }
  for (const [source, target] of pairs) {
    if (source.length >= 4 && result.includes(source)) result = result.split(source).join(target);
  }
  return result;
}

function translateRoot(root) {
  if (!root || !root.querySelectorAll) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const translated = translateValue(node.nodeValue);
    if (translated !== node.nodeValue) node.nodeValue = translated;
  }
  root.querySelectorAll("[label], [placeholder], [title], [aria-label]").forEach((element) => {
    for (const attribute of ["label", "placeholder", "title", "aria-label"]) {
      if (!element.hasAttribute(attribute)) continue;
      const current = element.getAttribute(attribute);
      const translated = translateValue(current);
      if (translated !== current) element.setAttribute(attribute, translated);
    }
  });
}

function setInstallerVariables(host) {
  if (!host?.style) return;
  const variables = {
    "--wifi-clock-font": "Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    "--wifi-clock-text": "#eff7e6",
    "--improv-primary-color": "#c7f36b",
    "--improv-on-primary-color": "#17200b",
    "--mdc-theme-primary": "#c7f36b",
    "--mdc-theme-on-primary": "#17200b",
    "--mdc-theme-secondary": "#c7f36b",
    "--mdc-theme-on-secondary": "#17200b",
    "--mdc-theme-surface": "#10180b",
    "--mdc-theme-on-surface": "#eff7e6",
    "--mdc-dialog-heading-ink-color": "#f0f7e6",
    "--mdc-dialog-content-ink-color": "#cfdbc1",
    "--mdc-dialog-scrim-color": "rgba(3,7,2,.8)",
    "--mdc-dialog-max-width": "440px",
    "--mdc-dialog-box-shadow": "0 25px 90px rgba(0,0,0,.58), 0 0 42px rgba(164,210,75,.12)",
    "--mdc-text-field-ink-color": "#eff7e6",
    "--mdc-text-field-label-ink-color": "#aebf9a",
    "--mdc-text-field-focused-label-color": "#c7f36b",
    "--mdc-text-field-fill-color": "rgba(24,35,15,.8)",
    "--mdc-text-field-outlined-focused-border-color": "#c7f36b",
    "--mdc-typography-font-family": "Inter, system-ui, sans-serif"
  };
  for (const [name, value] of Object.entries(variables)) host.style.setProperty(name, value);
}

function styleShadowRoot(shadowRoot) {
  if (!shadowRoot || styledRoots.has(shadowRoot)) return;
  const hostName = shadowRoot.host?.localName || "";
  const style = document.createElement("style");
  style.dataset.wifiClockTheme = "true";
  style.textContent = hostName === "esp-web-install-button" ? outerInstallerTheme : installerTheme;
  shadowRoot.append(style);
  styledRoots.add(shadowRoot);
}

function processElement(element) {
  if (!(element instanceof Element)) return;
  if (element.matches("esp-web-install-button, ewt-install-dialog, ewt-dialog, ewt-button, ewt-textfield, ewt-console, ewt-icon-button, ewt-circular-progress")) {
    setInstallerVariables(element);
  }
  if (element.shadowRoot) observeShadowRoot(element.shadowRoot);
  element.querySelectorAll?.("*").forEach((child) => {
    if (child.shadowRoot) observeShadowRoot(child.shadowRoot);
  });
}

function scanShadowTree(shadowRoot) {
  shadowRoot.querySelectorAll("*").forEach((element) => {
    if (element.matches("esp-web-install-button, ewt-install-dialog, ewt-dialog, ewt-button, ewt-textfield, ewt-console, ewt-icon-button, ewt-circular-progress")) setInstallerVariables(element);
    if (element.shadowRoot) observeShadowRoot(element.shadowRoot);
  });
}

function observeShadowRoot(shadowRoot) {
  if (!shadowRoot) return;
  styleShadowRoot(shadowRoot);
  setInstallerVariables(shadowRoot.host);
  translateRoot(shadowRoot);
  if (observedRoots.has(shadowRoot)) return;
  observedRoots.add(shadowRoot);
  scanShadowTree(shadowRoot);
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) processElement(node);
      });
    }
    translateRoot(shadowRoot);
  });
  observer.observe(shadowRoot, { childList: true, subtree: true, characterData: true });
}

function translateTree(root) {
  if (!root) return;
  translateRoot(root);
  root.querySelectorAll?.("*").forEach((element) => {
    if (element.shadowRoot) translateTree(element.shadowRoot);
  });
}

function localizeInstaller() {
  if (installButton) {
    setInstallerVariables(installButton);
    if (installButton.shadowRoot) { observeShadowRoot(installButton.shadowRoot); translateTree(installButton.shadowRoot); }
  }
  document.querySelectorAll("ewt-install-dialog").forEach((dialog) => {
    setInstallerVariables(dialog);
    if (dialog.shadowRoot) { observeShadowRoot(dialog.shadowRoot); translateTree(dialog.shadowRoot); }
  });
  document.querySelectorAll("ewt-dialog, ewt-button, ewt-textfield, ewt-console, ewt-icon-button, ewt-circular-progress").forEach((element) => {
    setInstallerVariables(element);
    if (element.shadowRoot) { observeShadowRoot(element.shadowRoot); translateTree(element.shadowRoot); }
  });
  if (installButton?.shadowRoot) {
    const innerButton = installButton.shadowRoot.querySelector("button");
    if (innerButton) {
      innerButton.style.width = "100%";
      innerButton.style.margin = "0";
    }
    translateRoot(installButton.shadowRoot);
  }
  document.querySelectorAll("ewt-install-dialog").forEach((dialog) => {
    if (dialog.shadowRoot) translateRoot(dialog.shadowRoot);
  });
}

function setLanguage(language) {
  activeLanguage = translations[language] ? language : "ru";
  document.documentElement.lang = activeLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[activeLanguage][element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const isActive = button.dataset.lang === activeLanguage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  safeStorageSet("wifi-clock-language", activeLanguage);
  updateClock();
  localizeInstaller();
  updateBrowserWarning();
  if (selectedBoard) updateSelectedBoard(selectedBoard, false);
}

async function loadManifest(board) {
  const response = await fetch(`./manifest_${board}.json`, { cache: "no-cache" });
  if (!response.ok) throw new Error(`manifest_${board}.json: HTTP ${response.status}`);
  const manifest = await response.json();
  if (!manifest || typeof manifest.version !== "string" || !Array.isArray(manifest.builds) || !manifest.builds.length) {
    throw new Error(`manifest_${board}.json has an invalid structure`);
  }
  manifestCache[board] = manifest;
  document.getElementById(versionFields[board]).textContent = manifest.version;
  return manifest;
}

async function loadAllManifests() {
  for (const board of ["32", "8266"]) {
    document.getElementById(versionFields[board]).textContent = translations[activeLanguage].loading;
  }
  const results = await Promise.allSettled([loadManifest("32"), loadManifest("8266")]);
  results.forEach((result, index) => {
    if (result.status !== "rejected") return;
    const board = index === 0 ? "32" : "8266";
    document.getElementById(versionFields[board]).textContent = translations[activeLanguage].versionUnavailable;
    console.warn(`Could not load ESP${board} manifest`, result.reason);
  });
  if (selectedBoard && manifestCache[selectedBoard]) updateSelectedBoard(selectedBoard, false);
}

function selectBoard(board) {
  selectedBoard = board;
  document.querySelector(".stage")?.classList.add("has-selection");
  document.querySelectorAll("[data-board-card]").forEach((card) => {
    const active = card.dataset.boardCard === board;
    card.classList.toggle("selected", active);
    const radio = card.querySelector('input[type="radio"]');
    if (radio) radio.checked = active;
  });
  updateSelectedBoard(board, true);
}

function updateSelectedBoard(board, showMessage) {
  const manifest = manifestCache[board];
  if (!manifest) {
    installArea.hidden = true;
    selectionHint.hidden = false;
    if (showMessage) showToast(translations[activeLanguage].versionError);
    return;
  }
  document.getElementById("selectedBoardName").textContent = board === "32" ? "ESP32" : "ESP8266";
  document.getElementById("selectedVersion").textContent = `v${manifest.version}`;
  if (installButton) {
    installButton.manifest = `./manifest_${board}.json`;
    installButton.setAttribute("manifest", `./manifest_${board}.json`);
  }
  installArea.hidden = false;
  selectionHint.hidden = true;
  localizeInstaller();
  if (showMessage) showToast(translations[activeLanguage].installReady);
}

function updateBrowserWarning() {
  let message = "";
  if (!window.isSecureContext) message = translations[activeLanguage].secureWarning;
  else if (!("serial" in navigator)) message = translations[activeLanguage].serialWarning;
  else if (!navigator.onLine) message = translations[activeLanguage].offlineWarning;
  browserWarning.hidden = !message;
  browserWarningText.textContent = message;
}

function setupPwaInstall() {
  const installApp = document.getElementById("pwaInstall");
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPromptEvent = event;
    installApp.hidden = false;
  });
  installApp.addEventListener("click", async () => {
    if (!installPromptEvent) return;
    installPromptEvent.prompt();
    await installPromptEvent.userChoice;
    installPromptEvent = null;
    installApp.hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    installApp.hidden = true;
    showToast(translations[activeLanguage].installed);
  });
}

function setupServiceWorker() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./js/sw.js", { scope: "./" }).catch((error) => {
      console.warn("Service worker registration failed", error);
    });
  }, { once: true });
}

function setupEvents() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  document.querySelectorAll('input[name="board"]').forEach((radio) => {
    radio.addEventListener("change", () => selectBoard(radio.value));
  });
  window.addEventListener("online", updateBrowserWarning);
  window.addEventListener("offline", updateBrowserWarning);
  const drivers = document.querySelector(".drivers-card");
  drivers?.addEventListener("toggle", () => {
    const icon = drivers.querySelector(".expand-icon");
    if (icon) icon.textContent = drivers.open ? "−" : "+";
  });
}

function observeDocumentForInstaller() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) processElement(node);
      });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

function init() {
  const storedLanguage = safeStorageGet("wifi-clock-language");
  setLanguage(storedLanguage === "en" ? "en" : "ru");
  setupEvents();
  setupPwaInstall();
  setupServiceWorker();
  observeDocumentForInstaller();
  updateClock();
  updateBrowserWarning();
  window.setInterval(updateClock, 1000);
  loadAllManifests();
}

init();
