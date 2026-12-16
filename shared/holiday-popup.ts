// Christmas "Buy me a coffee" popup, home page only (never over the QR stream or the camera).
// The script lives on tongatron.org and expires on 25 December 2026. It is requested only on the
// official *.tongatron.org deployment, so self-hosted and CLI copies make no external request.
// To try it locally: localStorage.setItem("xmas-preview", "1")
const official = location.hostname.endsWith(".tongatron.org");

if (official || localStorage.getItem("xmas-preview")) {
  const script = document.createElement("script");
  script.src = "https://tongatron.org/xmas-popup.js?v=3";
  script.dataset.message = "If you like this site and want to give me a little gift:";
  document.head.append(script);
}
