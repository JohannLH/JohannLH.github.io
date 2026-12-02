// Johann Lee Hsu, portfolio: language switch, contact details, copy, print, active section.
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- Language ---------- */

  const STORE_KEY = "jlh-lang";
  const PAGE_META = {
    proyectos: {
      es: {
        title: "Proyectos · Johann Lee Hsu",
        description:
          "Proyectos web de Johann Lee Hsu: el catálogo en línea de HTL vision, un sistema web para un taller y una tienda en línea de demostración.",
      },
      en: {
        title: "Projects · Johann Lee Hsu",
        description:
          "Web projects by Johann Lee Hsu: the HTL vision online catalog, a web system for a repair shop and a demo online store.",
      },
    },
    htl: {
      es: {
        title: "HTL vision · Johann Lee Hsu",
        description:
          "Catálogo en línea de HTL vision, una tienda de equipos de seguridad en Santo Domingo. Proyecto de Johann Lee Hsu.",
      },
      en: {
        title: "HTL vision · Johann Lee Hsu",
        description:
          "The online catalog of HTL vision, a security equipment store in Santo Domingo. A project by Johann Lee Hsu.",
      },
    },
    taller: {
      es: {
        title: "Sistema para un taller · Johann Lee Hsu",
        description: "Sistema web para gestionar un taller de desabolladura y pintura. Proyecto de Johann Lee Hsu.",
      },
      en: {
        title: "Repair shop system · Johann Lee Hsu",
        description: "A web system to run an auto body and paint shop. A project by Johann Lee Hsu.",
      },
    },
    ferreteria: {
      es: {
        title: "Ferretería Central · Johann Lee Hsu",
        description:
          "Tienda en línea de demostración para una ferretería ficticia de Santo Domingo, con su gestión. Proyecto de Johann Lee Hsu.",
      },
      en: {
        title: "Ferretería Central · Johann Lee Hsu",
        description:
          "A demo online store for a fictional hardware store in Santo Domingo, with its back office. A project by Johann Lee Hsu.",
      },
    },
  };
  const HOME_META = {
    es: {
      title: "Johann Lee Hsu · Redes, soporte de TI y desarrollo web",
      description:
        "Busco un puesto en redes: routing, switching y VLAN en Cisco Packet Tracer (temario CCNA). Estudiante de Sistemas en UNPHU, Santo Domingo; creé el catálogo web de HTL vision.",
    },
    en: {
      title: "Johann Lee Hsu · Networking, IT support and web development",
      description:
        "Looking for a networking role: routing, switching and VLANs in Cisco Packet Tracer (CCNA syllabus). Systems engineering student at UNPHU, Santo Domingo; built the HTL vision web catalog.",
    },
  };
  const META = PAGE_META[document.body.dataset.page] || HOME_META;

  // Links to the other page carry ?lang=en, so the language holds even where it can't be stored.
  function updatePageLinks(lang) {
    document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      if (!a.dataset.baseHref) a.dataset.baseHref = a.getAttribute("href");
      const [path, hash] = a.dataset.baseHref.split("#");
      a.setAttribute("href", (lang === "en" ? `${path}?lang=en` : path) + (hash ? `#${hash}` : ""));
    });
  }

  const metaDescription = document.querySelector('meta[name="description"]');

  function applyAttributes(lang) {
    document.querySelectorAll("[data-i18n-attrs]").forEach((el) => {
      el.dataset.i18nAttrs.split(/\s+/).forEach((attr) => {
        const value = el.getAttribute(`data-${lang}-${attr}`);
        if (value !== null) el.setAttribute(attr, value);
      });
    });
  }

  function setLang(lang, persist) {
    if (!META[lang]) lang = "es";
    root.dataset.lang = lang;
    root.lang = lang;
    document.title = META[lang].title;
    if (metaDescription) metaDescription.setAttribute("content", META[lang].description);
    applyAttributes(lang);
    updatePageLinks(lang);
    document.querySelectorAll("[data-set-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });
    if (persist) {
      try {
        localStorage.setItem(STORE_KEY, lang);
      } catch (_) {
        /* private mode: the choice just isn't remembered */
      }
      const url = new URL(window.location.href);
      if (lang === "es") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    placeIndicator();
  }

  let stored = null;
  try {
    stored = localStorage.getItem(STORE_KEY);
  } catch (_) {
    stored = null;
  }
  const requested = new URLSearchParams(window.location.search).get("lang");

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.setLang, true));
  });

  /* ---------- Contact details (assembled here so they are not plain text in the HTML) ---------- */

  const mail = ["johannlee2005", "gmail.com"].join("@");
  const phoneParts = ["849", "637", "6868"];
  const phoneText = phoneParts.join("-");
  const phoneHref = "tel:+1" + phoneParts.join("");

  document.querySelectorAll("[data-mail]").forEach((a) => a.setAttribute("href", "mailto:" + mail));
  document.querySelectorAll("[data-mail-text]").forEach((el) => {
    el.textContent = mail;
  });
  document.querySelectorAll("[data-tel]").forEach((a) => a.setAttribute("href", phoneHref));
  document.querySelectorAll("[data-tel-text]").forEach((el) => {
    el.textContent = phoneText;
  });

  /* ---------- Copy email ---------- */

  const live = document.querySelector("[data-live]");
  const COPY_TEXT = {
    idle: '<span lang="es">Copiar</span><span lang="en">Copy</span>',
    done: '<span lang="es">Copiado</span><span lang="en">Copied</span>',
  };

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (_) {
        /* permission refused: try the older method below */
      }
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy failed");
  }

  document.querySelectorAll("[data-copy-mail]").forEach((button) => {
    const label = button.querySelector("[data-copy-label]");
    let timer;
    button.addEventListener("click", async () => {
      try {
        await copyText(mail);
        button.classList.add("is-done");
        if (label) label.innerHTML = COPY_TEXT.done;
        if (live) live.textContent = root.dataset.lang === "en" ? "Email copied" : "Correo copiado";
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove("is-done");
          if (label) label.innerHTML = COPY_TEXT.idle;
        }, 2000);
      } catch (_) {
        // Could not reach the clipboard: select the address so it can be copied by hand.
        const shown = document.querySelector("[data-mail-text]");
        if (shown && window.getSelection) window.getSelection().selectAllChildren(shown);
        if (live) live.textContent = root.dataset.lang === "en" ? "Could not copy. The address is " + mail : "No se pudo copiar. El correo es " + mail;
      }
    });
  });

  /* ---------- Print ---------- */

  document.querySelectorAll("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  /* ---------- Year ---------- */

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Header border once the page scrolls ---------- */

  const header = document.querySelector("[data-header]");
  let ticking = false;
  function updateHeader() {
    ticking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 4);
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateHeader);
      }
    },
    { passive: true },
  );
  updateHeader();

  /* ---------- Active section in the navigation ---------- */

  // In-page links follow the scroll; a link marked aria-current="page" (the page you're on) stays lit.
  const navLinks = Array.from(document.querySelectorAll('[data-nav][href^="#"]'));
  const pageLink = document.querySelector('[data-nav][aria-current="page"]');
  const indicator = document.querySelector("[data-nav-indicator]");
  const nav = indicator ? indicator.parentElement : null;
  let activeLink = pageLink;

  function placeIndicator() {
    if (!indicator || !nav) return;
    if (!activeLink || nav.offsetParent === null) {
      indicator.classList.remove("is-visible");
      return;
    }
    const navBox = nav.getBoundingClientRect();
    const box = activeLink.getBoundingClientRect();
    const inset = 12;
    indicator.style.setProperty("--x", `${box.left - navBox.left + inset}px`);
    indicator.style.setProperty("--w", `${Math.max(0, box.width - inset * 2)}px`);
    indicator.classList.add("is-visible");
  }

  function setActive(id) {
    const next = navLinks.find((link) => link.getAttribute("href") === `#${id}`) || null;
    if (next === activeLink) return;
    navLinks.forEach((link) => link.removeAttribute("aria-current"));
    activeLink = next;
    if (activeLink) activeLink.setAttribute("aria-current", "true");
    placeIndicator();
  }

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const current = sections.find((section) => visible.get(section.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
  }

  window.addEventListener("resize", placeIndicator, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeIndicator);

  /* ---------- Start ---------- */

  setLang(requested || stored || "es", Boolean(requested));
})();
