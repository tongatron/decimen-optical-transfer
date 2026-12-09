const demo = document.querySelector<HTMLElement>("[data-transfer-demo]");

if (demo) {
  const replay = demo.querySelector<HTMLButtonElement>(".transfer-demo-replay")!;
  const status = demo.querySelector<HTMLElement>(".transfer-demo-status")!;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer: number | undefined;
  let observer: IntersectionObserver | undefined;

  function setReceived() {
    window.clearTimeout(timer);
    timer = undefined;
    demo!.dataset.phase = "received";
    status.textContent = "File received";
    replay.removeAttribute("aria-disabled");
  }

  function play() {
    if (reducedMotion.matches || timer !== undefined) return;
    observer?.disconnect();
    demo!.dataset.phase = "scanning";
    status.textContent = "Scanning…";
    replay.setAttribute("aria-disabled", "true");
    timer = window.setTimeout(setReceived, 4200);
  }

  replay.hidden = reducedMotion.matches;
  replay.addEventListener("click", play);
  reducedMotion.addEventListener("change", () => {
    observer?.disconnect();
    replay.hidden = reducedMotion.matches;
    setReceived();
  });

  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    demo.dataset.phase = "ready";
    status.textContent = "Ready to scan";
    observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) play();
    }, { threshold: 0.35 });
    observer.observe(demo);
  }
}
