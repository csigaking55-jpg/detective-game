// Háttérvideó: magától indul, rejtett fülön és mozgáscsökkentésnél áll
(function () {
  const video = document.querySelector(".hangulat-video");
  if (!video) return;

  const kevesebbMozgas = window.matchMedia("(prefers-reduced-motion: reduce)");

  function frissites() {
    if (kevesebbMozgas.matches || document.hidden) {
      video.pause();
    } else {
      const lejatszas = video.play();
      // ha a böngésző mégsem engedi, marad az állókép
      if (lejatszas) lejatszas.catch(function () {});
    }
  }

  document.addEventListener("visibilitychange", frissites);
  kevesebbMozgas.addEventListener("change", frissites);
  frissites();
})();