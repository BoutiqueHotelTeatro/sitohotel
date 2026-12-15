/* ============================================================
   Boutique Hotel Teatro — script principale
   Header allo scroll, menu laterale, animazioni, lightbox,
   banner promo, modulo contatti (demo).
   ============================================================ */
(() => {
  "use strict";

  const apriSelettore = (sel) => document.querySelector(sel);

  /* ---------- Header: diventa "solido" allo scroll ---------- */
  const header = apriSelettore(".site-header");
  const aggiornaHeader = () => {
    if (header) header.classList.toggle("solido", window.scrollY > 40);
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
  const carosello = apriSelettore(".hero-carousel");
  if (carosello) {
    const slide = Array.from(carosello.querySelectorAll(".hero-slide"));
    let attivo = 0;
    let indiceRichiesto = 0;
    let timer = null;
    let richiesta = 0;
    let focusDentro = false;

    if (slide.length) {
      const mostra = (indice) => {
        const idRichiesta = ++richiesta;
        indiceRichiesto = indice;
        const immagine = slide[indice];
        const attivaSlide = () => {
          if (idRichiesta !== richiesta) return;
          slide.forEach((elemento, i) => {
            const selezionata = i === indice;
            elemento.classList.toggle("attiva", selezionata);
            elemento.setAttribute("aria-hidden", String(!selezionata));
          });
          const temaHeader = immagine.dataset.headerTheme;
          if (temaHeader === "light" || temaHeader === "dark") document.body.dataset.heroTheme = temaHeader;
          // Il logo può avere un tema suo (es. foto luminosa ma facciata scura dietro il logo)
          const temaLogo = immagine.dataset.logoTheme || temaHeader;
          if (temaLogo === "light" || temaLogo === "dark") document.body.dataset.logoTheme = temaLogo;
          attivo = indice;
        };

        if (!immagine.getAttribute("src")) {
          const sorgente = immagine.dataset.src;
          if (!sorgente) {
            console.error("La foto del carosello non ha un percorso sorgente.");
            return;
          }
          immagine.addEventListener("load", attivaSlide, { once: true });
          immagine.addEventListener("error", () => console.error(`Impossibile caricare la foto del carosello: ${sorgente}`), { once: true });
          immagine.src = sorgente;
          return;
        }
        attivaSlide();
      };

      const ferma = () => {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
      };
      const avvia = () => {
        ferma();
        if (!riduciMovimento && !document.hidden && !focusDentro) {
          timer = window.setInterval(() => mostra((attivo + 1) % slide.length), 7000);
        }
      };
      const precedente = carosello.querySelector(".hero-indietro");
      const successiva = carosello.querySelector(".hero-avanti");
      if (precedente) {
        precedente.addEventListener("click", (e) => {
          mostra((indiceRichiesto - 1 + slide.length) % slide.length);
          if (e.detail > 0) e.currentTarget.blur();
        });
      }
      if (successiva) {
        successiva.addEventListener("click", (e) => {
          mostra((indiceRichiesto + 1) % slide.length);
          if (e.detail > 0) e.currentTarget.blur();
        });
      }
      carosello.addEventListener("focusin", () => {
        focusDentro = true;
        ferma();
      });
      carosello.addEventListener("focusout", (e) => {
        if (!carosello.contains(e.relatedTarget)) {
          focusDentro = false;
          avvia();
        }
      });
      document.addEventListener("visibilitychange", () => document.hidden ? ferma() : avvia());
      const temaIniziale = slide[attivo].dataset.headerTheme;
      if (temaIniziale === "light" || temaIniziale === "dark") document.body.dataset.heroTheme = temaIniziale;
      const logoIniziale = slide[attivo].dataset.logoTheme || temaIniziale;
      if (logoIniziale === "light" || logoIniziale === "dark") document.body.dataset.logoTheme = logoIniziale;
      avvia();
    } else {
      console.error("Il carosello deve contenere almeno una foto.");
    }
  }

  /* ---------- Tema header su pagine con hero statica ---------- */
  const heroStatico = apriSelettore(".hero-interna > .hero-img:not(.hero-slide)");
  if (heroStatico && !carosello) {
    const campionaTema = () => {
      try {
        const rect = heroStatico.getBoundingClientRect();
        const iw = heroStatico.naturalWidth;
        const ih = heroStatico.naturalHeight;
        if (!iw || !ih || !rect.width || !rect.height) return;
        const scala = Math.max(rect.width / iw, rect.height / ih);
        const contenutoL = rect.left + (rect.width - iw * scala) / 2;
        const contenutoT = rect.top + window.scrollY + (rect.height - ih * scala) / 2;
        const lato = 72;
        const cx = window.innerWidth / 2;
        const cy = 37;
        const sx = (cx - lato / 2 - contenutoL) / scala;
        const sy = (cy - lato / 2 - contenutoT) / scala;
        const sw = lato / scala;
        const sh = lato / scala;
        const tela = document.createElement("canvas");
        tela.width = 24;
        tela.height = 24;
        const ctx = tela.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(heroStatico, sx, sy, sw, sh, 0, 0, 24, 24);
        const dati = ctx.getImageData(0, 0, 24, 24).data;
        let somma = 0;
        for (let i = 0; i < dati.length; i += 4) {
          somma += 0.2126 * dati[i] + 0.7152 * dati[i + 1] + 0.0722 * dati[i + 2];
        }
        const media = somma / (dati.length / 4);
        document.body.dataset.heroTheme = media > 125 ? "light" : "dark";
      } catch (errore) {
        /* Canvas non leggibile (es. file://): resta il tema impostato nell'HTML. */
      }
    };
    if (heroStatico.complete && heroStatico.naturalWidth) campionaTema();
    else heroStatico.addEventListener("load", campionaTema, { once: true });
    window.addEventListener("resize", () => window.requestAnimationFrame(campionaTema), { passive: true });
  }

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
