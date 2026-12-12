/* ============================================================
   Palazzo Cartaceo — script principale
   Header allo scroll, menu laterale, animazioni, lightbox,
   banner promo, modulo contatti (demo).
   ============================================================ */
(() => {
  "use strict";

  const apriSelettore = (sel) => document.querySelector(sel);

  /* ---------- Header: diventa "solido" allo scroll ---------- */
  const header = apriSelettore(".site-header");
  const topbar = apriSelettore(".topbar");
  const aggiornaHeader = () => {
    if (header) header.classList.toggle("solido", window.scrollY > 40);
    if (topbar) topbar.classList.toggle("solido", window.scrollY > 40);
  };
  aggiornaHeader();
  window.addEventListener("scroll", aggiornaHeader, { passive: true });

  /* ---------- Menu laterale ---------- */
  const hamburger = apriSelettore(".hamburger");
  const menu = apriSelettore(".menu-laterale");
  const overlay = apriSelettore(".menu-overlay");
  const bottoneChiudi = apriSelettore(".menu-chiudi");

  const impostaMenu = (aperto) => {
    if (!menu || !overlay || !hamburger) return;
    menu.classList.toggle("aperto", aperto);
    overlay.classList.toggle("visibile", aperto);
    document.body.classList.toggle("blocco-scroll", aperto);
    hamburger.setAttribute("aria-expanded", String(aperto));
  };

  if (hamburger) hamburger.addEventListener("click", () => impostaMenu(true));
  if (bottoneChiudi) bottoneChiudi.addEventListener("click", () => impostaMenu(false));
  if (overlay) overlay.addEventListener("click", () => impostaMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") impostaMenu(false);
  });

  /* ---------- Animazioni in entrata allo scroll ---------- */
  const riduciMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elementiAnimati = document.querySelectorAll(".animato");
  if (riduciMovimento) {
    elementiAnimati.forEach((el) => el.classList.add("visibile"));
  } else {
    const osservatore = new IntersectionObserver(
      (voci) => {
        voci.forEach((voce) => {
          if (voce.isIntersecting) {
            voce.target.classList.add("visibile");
            osservatore.unobserve(voce.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    elementiAnimati.forEach((el) => osservatore.observe(el));
  }

  /* ---------- Banner promo (dismissible, solo home) ---------- */
  const promo = apriSelettore(".promo");
  if (promo) {
    if (sessionStorage.getItem("promoChiusa")) {
      promo.remove();
    } else {
      setTimeout(() => promo.classList.add("visibile"), 1200);
      const chiudiPromo = promo.querySelector(".promo-chiudi");
      if (chiudiPromo) {
        chiudiPromo.addEventListener("click", () => {
          sessionStorage.setItem("promoChiusa", "1");
          promo.classList.remove("visibile");
          setTimeout(() => promo.remove(), 400);
        });
      }
    }
  }

  /* ---------- Lightbox galleria ---------- */
  const lightbox = apriSelettore(".lightbox");
  if (lightbox) {
    const immagine = lightbox.querySelector("img");
    const didascalia = lightbox.querySelector("figcaption");
    const bottoneChiudiLb = lightbox.querySelector(".lightbox-chiudi");

    const apriLightbox = (figura) => {
      const imgFigura = figura.querySelector("img");
      const didascaliaFigura = figura.querySelector("figcaption");
      if (immagine && imgFigura) {
        immagine.src = imgFigura.src;
        immagine.alt = imgFigura.alt;
      }
      if (didascalia) {
        didascalia.textContent = didascaliaFigura ? didascaliaFigura.textContent : "";
      }
      lightbox.classList.add("aperto");
      document.body.classList.add("blocco-scroll");
      if (bottoneChiudiLb) bottoneChiudiLb.focus();
    };

    const chiudiLightbox = () => {
      lightbox.classList.remove("aperto");
      document.body.classList.remove("blocco-scroll");
    };

    document.querySelectorAll(".galleria-item").forEach((figura) => {
      figura.addEventListener("click", () => apriLightbox(figura));
      figura.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          apriLightbox(figura);
        }
      });
    });

    if (bottoneChiudiLb) bottoneChiudiLb.addEventListener("click", chiudiLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) chiudiLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") chiudiLightbox();
    });
  }

  /* ---------- Modulo contatti (demo: nessun invio reale) ---------- */
  const modulo = apriSelettore(".modulo");
  if (modulo) {
    modulo.addEventListener("submit", (e) => {
      e.preventDefault();
      const conferma = modulo.querySelector(".modulo-ok");
      if (conferma) conferma.hidden = false;
      modulo.reset();
      conferma && conferma.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ---------- Anno corrente nel footer ---------- */
  const anno = apriSelettore("#anno");
  if (anno) anno.textContent = String(new Date().getFullYear());
})();
