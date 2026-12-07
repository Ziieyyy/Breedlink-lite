"use client";

const STEP = 0.25;
const MIN = 1;
const MAX = 3;

export function initCertificateViewer() {
  for (const root of document.querySelectorAll<HTMLElement>(".certificate-viewer")) {
    const image = root.querySelector<HTMLImageElement>("[data-certificate-image]");
    const zoomLabel = root.querySelector<HTMLElement>("[data-zoom-label]");
    const zoomIn = root.querySelector<HTMLButtonElement>('[data-action="zoom-in"]');
    const zoomOut = root.querySelector<HTMLButtonElement>('[data-action="zoom-out"]');
    if (!image || !zoomLabel || !zoomIn || !zoomOut) continue;

    let zoom = 1;
    const render = () => {
      image.style.transform = `scale(${zoom})`;
      zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    };

    zoomIn.addEventListener("click", () => {
      zoom = Math.min(MAX, zoom + STEP);
      render();
    });
    zoomOut.addEventListener("click", () => {
      zoom = Math.max(MIN, zoom - STEP);
      render();
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCertificateViewer);
  } else {
    initCertificateViewer();
  }
}
