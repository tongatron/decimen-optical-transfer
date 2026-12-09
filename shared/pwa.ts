import { track } from "./analytics";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const installPanel = document.querySelector<HTMLElement>("[data-pwa-panel]");
const installButton = document.querySelector<HTMLButtonElement>("[data-install-pwa]");
const installHelp = document.querySelector<HTMLElement>("[data-install-help]");
let deferredPrompt: BeforeInstallPromptEvent | null = null;

const navigatorWithStandalone = navigator as Navigator & { standalone?: boolean };
const standalone =
  window.matchMedia("(display-mode: standalone), (display-mode: minimal-ui)").matches ||
  navigatorWithStandalone.standalone === true;
if (standalone) document.documentElement.classList.add("standalone");

if (!standalone && installPanel && installButton && installHelp) {
  installPanel.hidden = false;

  const ios =
    /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios) {
    installHelp.textContent =
      "In Safari, tap Share, choose “Add to Home Screen”, then turn on “Open as Web App” when offered.";
  }

  const showInstallHelp = (open: boolean) => {
    installHelp.hidden = !open;
    installButton.setAttribute("aria-expanded", String(open));
  };

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
  });

  installButton.addEventListener("click", async () => {
    const prompt = deferredPrompt;
    if (!prompt) {
      showInstallHelp(installHelp.hidden);
      return;
    }

    deferredPrompt = null;
    showInstallHelp(false);
    installButton.disabled = true;
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") installPanel.hidden = true;
    } catch {
      showInstallHelp(true);
    } finally {
      installButton.disabled = false;
    }
  });
}

window.addEventListener("appinstalled", () => {
  track("web_app_installed");
  deferredPrompt = null;
  if (installPanel) installPanel.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const manifest = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!manifest) return;
    const workerUrl = new URL("sw.js", manifest.href);
    void navigator.serviceWorker.register(workerUrl.href, {
      scope: new URL("./", workerUrl).pathname,
      updateViaCache: "none",
    });
  });
}
