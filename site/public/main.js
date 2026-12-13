(function () {
  "use strict";

  var I18N = {
    en: {
      metaTitle: "Nacho Althabe — Developing dreams since 2004",
      metaDescription: "Co-Founder & CTO at TechSed, software architect, and hands-on builder. 20+ years shipping ERPs, applied AI/MCP workflows, real-world asset tokenization, and distributed systems.",
      brandAria: "Nacho Althabe home",
      navAria: "Primary links",
      navTrack: "Track",
      navWork: "Work",
      navConnect: "Connect",
      langAria: "Language",
      themeAria: "Toggle color theme",
      themeTitle: "Toggle theme",
      heroAria: "Introduction",
      eyebrow: '<span class="live-dot" aria-hidden="true"></span>CTO &amp; CO-FOUNDER @ <a href="https://tech-sed.com" target="_blank" rel="noopener noreferrer">TECHSED</a> · ARGENTINA',
      lead1: "Hands-on CTO and software architect shipping production systems across Argentina, Singapore, Europe, and the US — from national GIS infrastructures and Real-World Asset tokenization to ERP ecosystems and applied AI workflows.",
      lead2: "Through infrastructure, data, security, APIs, and clients, I look for <strong>clarity, simplicity, and good diagrams</strong>. Still merging PRs every day.",
      ctaWriting: "Writing",
      blogUrl: "https://blog.tech-sed.com/en/",
      livechatUrl: "https://blog.tech-sed.com/en/livechat-odoo-apps-externas",
      constellationHint: "SELECT A HEX TO INSPECT",
      clusterAria: "Domains of expertise",
      secTrajectory: "TRAJECTORY",
      era1: "2023 — NOW",
      era1Title: '<a href="https://tech-sed.com" target="_blank" rel="noopener noreferrer">TechSed</a> <span class="role">Co-Founder &amp; CTO</span>',
      era1Body: "Enterprise ERP ecosystems (Odoo), custom operational platforms, and applied AI / MCP agents built for real-world businesses and supply chains.",
      era2Title: 'RWA Tokenization &amp; Web3 <span class="role">CTO &amp; Lead Architect</span>',
      era2Body: "Pioneered real-world asset and Web3 systems across ticketing &amp; community (<strong>BOMBO</strong>), construction (<strong>Criptoladrillo</strong>), agriculture (<strong>Agrotoken</strong>), real estate in Singapore (<strong>Fraxtor</strong>), fine art in Singapore (<strong>Maecenas</strong>), plus <strong>Peer Mountain</strong> and <strong>DXMarkets</strong>.",
      era3Title: 'GIS, Scale &amp; Community <span class="role">Architect, Educator &amp; Maker</span>',
      era3Body: "Built national Spatial Data Infrastructures at <strong>LIFIA / UNLP</strong> (ARSAT, Ministry of Infrastructure), led enterprise migrations at <strong>GlobalLogic</strong>, taught Blockchain Architecture at <strong>Go.Elevate</strong>, and volunteer since 2016 at <strong>SorboSolidario</strong>.",
      secWork: "ON-CHAIN & PUBLIC WORK",
      icebergNote: 'Most of my day-to-day work lives in private production repositories (1,390+ GitHub contributions in 2026) and across 150+ projects on <a href="https://gitlab.com/nachoalthabe" target="_blank" rel="noopener noreferrer">GitLab</a>. Selected verified mainnet contracts, public code, and writing:',
      verifiedTag: "VERIFIED",
      warholTitle: "Andy Warhol's <em>14 Small Electric Chairs</em> Auction",
      warholBody: "Smart contract behind the world's first blockchain fine-art Dutch auction on Maecenas — 31.5% of the US$5.6M canvas (US$1.76M) settled on-chain.",
      agroTitle: "Agrotoken — Commodity Tokens & PoGR",
      agroBody: "ERC-777 grain-backed tokens, meta-transaction architecture, and Proof of Grain Reserve manager signed <code>//althabe.eth</code> in the deployed Solidity source.",
      work1Kind: "WRITING · TECHSED BLOG",
      work1Title: "Odoo Live Chat in external apps",
      work1Body: "Connecting conversational support from external web apps directly into Odoo without external silos or invasive patches.",
      work2Kind: "CURRICULUM · GITLAB",
      work2Body: "Hands-on TypeScript walkthroughs and test suites for teaching Blockchain Architecture from cryptographic primitives up.",
      work3Body: "Upgradeable Solidity lending contract (<code>0xD9Aa…d43f</code>) for grain-collateralized loans.",
      work4Body: "Ruby client library for the Strix fleet & telemetry Integration API, with automatic OAuth token management and trail endpoints.",
      secConnect: "CONNECT",
      connectCopy: "Building something ambitious around ERPs, applied AI, or distributed architecture? Let's talk.",
      domains: [
        {
          id: "core",
          label: "2004",
          sub: "→ NOW",
          isCore: true,
          angle: null,
          tag: "2004 → NOW",
          era: "20+ YEARS",
          title: "Developing dreams since 2004",
          body: "Full-stack roots, systems architecture mindset, and 1,390+ GitHub contributions in the past year alone. Building durable software with clarity, simplicity, and good diagrams."
        },
        {
          id: "ai",
          label: "AI · MCP",
          angle: -90,
          tag: "APPLIED AI & AGENTS",
          era: "TECHSED · NOW",
          title: "Agents & MCP grounded in real data",
          body: "Designing operational AI agents, OAuth-protected MCP servers, and internal builders that integrate cleanly with production ERPs and real data governance."
        },
        {
          id: "erps",
          label: "ERPs",
          angle: -30,
          tag: "ENTERPRISE PLATFORMS",
          era: "TECHSED · NOW",
          title: "Odoo ecosystems & operational software",
          body: "Leading architecture at TechSed across Odoo modules, Ruby on Rails & TypeScript portals, invoicing, fleet control, and end-to-end business automation."
        },
        {
          id: "rwa",
          label: "RWA",
          angle: 30,
          tag: "REAL-WORLD ASSETS",
          era: "2016 — 2025",
          title: "Tokenizing physical value on mainnet",
          body: "Authored the Ethereum Dutch auction for Andy Warhol's 14 Small Electric Chairs (Maecenas, SG), real estate at Fraxtor (SG), Polygon grain tokens & PoGR at Agrotoken (//althabe.eth), and Criptoladrillo (AR)."
        },
        {
          id: "web3",
          label: "WEB3",
          angle: 90,
          tag: "BLOCKCHAIN ARCHITECTURE",
          era: "2016 — 2025",
          title: "Smart contracts, security & teaching",
          body: "Architected Web3 infrastructure and smart contracts across BOMBO, Peer Mountain, and DXMarkets, plus hands-on Blockchain Architecture courses for Go.Elevate and ArquitecturaBC."
        },
        {
          id: "gis",
          label: "GIS",
          angle: 150,
          tag: "CIVIC & SPATIAL SYSTEMS",
          era: "2010 — 2015",
          title: "National Spatial Data Infrastructures",
          body: "Built public GIS platforms at LIFIA (UNLP) for ARSAT and Argentina's Ministry of Infrastructure, and authored custom JS tooling (RiaQuest) before modern frameworks took over."
        },
        {
          id: "systems",
          label: "SYSTEMS",
          angle: 210,
          tag: "END-TO-END CRAFT",
          era: "ALWAYS",
          title: "From APIs & cloud to hardware & volunteering",
          body: "Ruby, Python, TypeScript, Solidity, Docker, and cloud ops — alongside interactive Arduino/LED art installations and 10+ years volunteering for SorboSolidario."
        }
      ]
    },
    es: {
      metaTitle: "Nacho Althabe — Developing dreams since 2004",
      metaDescription: "Cofundador y CTO en TechSed, arquitecto de software y builder hands-on. Más de 20 años llevando a producción ERPs, IA aplicada / MCP, tokenización de activos reales y sistemas distribuidos.",
      brandAria: "Inicio de Nacho Althabe",
      navAria: "Navegación principal",
      navTrack: "Trayectoria",
      navWork: "Proyectos",
      navConnect: "Contacto",
      langAria: "Idioma",
      themeAria: "Cambiar tema de color",
      themeTitle: "Cambiar tema",
      heroAria: "Introducción",
      eyebrow: '<span class="live-dot" aria-hidden="true"></span>CTO Y COFUNDADOR @ <a href="https://tech-sed.com" target="_blank" rel="noopener noreferrer">TECHSED</a> · ARGENTINA',
      lead1: "CTO hands-on y arquitecto de software llevando sistemas a producción en Argentina, Singapur, Europa y EE. UU. — desde infraestructuras GIS nacionales y tokenización de activos reales (RWA) hasta ecosistemas ERP y flujos de IA aplicada.",
      lead2: "A través de infraestructura, datos, seguridad, APIs y clientes, busco <strong>claridad, simplicidad y buenos diagramas</strong>. Sigo mergeando PRs todos los días.",
      ctaWriting: "Artículos",
      blogUrl: "https://blog.tech-sed.com/",
      livechatUrl: "https://blog.tech-sed.com/livechat-odoo-apps-externas",
      constellationHint: "SELECCIONÁ UN HEXÁGONO",
      clusterAria: "Dominios de especialidad",
      secTrajectory: "TRAYECTORIA",
      era1: "2023 — HOY",
      era1Title: '<a href="https://tech-sed.com" target="_blank" rel="noopener noreferrer">TechSed</a> <span class="role">Cofundador y CTO</span>',
      era1Body: "Ecosistemas ERP empresariales (Odoo), plataformas operativas a medida y agentes de IA aplicada / MCP construidos para negocios reales y cadenas de suministro.",
      era2Title: 'Tokenización RWA y Web3 <span class="role">CTO y Arquitecto Principal</span>',
      era2Body: "Sistemas pioneros de activos reales y Web3 en ticketing y comunidad (<strong>BOMBO</strong>), construcción (<strong>Criptoladrillo</strong>), agro (<strong>Agrotoken</strong>), real estate en Singapur (<strong>Fraxtor</strong>), arte en Singapur (<strong>Maecenas</strong>), además de <strong>Peer Mountain</strong> y <strong>DXMarkets</strong>.",
      era3Title: 'GIS, Escala y Comunidad <span class="role">Arquitecto, Docente y Maker</span>',
      era3Body: "Infraestructuras Nacionales de Datos Espaciales en <strong>LIFIA / UNLP</strong> (ARSAT, Ministerio de Infraestructura), migraciones enterprise en <strong>GlobalLogic</strong>, docencia en Arquitectura Blockchain en <strong>Go.Elevate</strong> y voluntariado desde 2016 en <strong>SorboSolidario</strong>.",
      secWork: "ON-CHAIN Y TRABAJO PÚBLICO",
      icebergNote: 'La mayor parte de mi trabajo diario vive en repositorios privados de producción (más de 1.390 contribuciones en GitHub en 2026) y en más de 150 proyectos en <a href="https://gitlab.com/nachoalthabe" target="_blank" rel="noopener noreferrer">GitLab</a>. Selección de contratos verificados en mainnet, código público y artículos:',
      verifiedTag: "VERIFICADO",
      warholTitle: "Subasta de <em>14 Small Electric Chairs</em> de Andy Warhol",
      warholBody: "Smart contract detrás de la primera subasta holandesa de arte en blockchain en Maecenas — el 31,5% de la obra valuada en US$5,6M (US$1,76M) liquidado on-chain.",
      agroTitle: "Agrotoken — Tokens de Commodities y PoGR",
      agroBody: "Tokens ERC-777 respaldados en granos, arquitectura de meta-transacciones y gestor de Proof of Grain Reserve firmados con <code>//althabe.eth</code> en el código Solidity desplegado.",
      work1Kind: "ARTÍCULO · BLOG TECHSED",
      work1Title: "Live Chat de Odoo en aplicaciones externas",
      work1Body: "Cómo conectar el soporte conversacional de aplicaciones web externas directamente con Odoo sin silos externos ni parches invasivos.",
      work2Kind: "PROGRAMA · GITLAB",
      work2Body: "Guías prácticas en TypeScript y suites de tests para enseñar Arquitectura Blockchain desde primitivas criptográficas.",
      work3Body: "Contrato Solidity actualizable (<code>0xD9Aa…d43f</code>) para préstamos colateralizados con granos.",
      work4Body: "Cliente Ruby para la API de integración de flotas y telemetría de Strix, con gestión automática de tokens OAuth y endpoints de recorridos.",
      secConnect: "CONTACTO",
      connectCopy: "¿Construyendo algo ambicioso alrededor de ERPs, IA aplicada o arquitectura distribuida? Hablemos.",
      domains: [
        {
          id: "core",
          label: "2004",
          sub: "→ HOY",
          isCore: true,
          angle: null,
          tag: "2004 → HOY",
          era: "20+ AÑOS",
          title: "Developing dreams since 2004",
          body: "Raíces full-stack, mentalidad de arquitectura de sistemas y más de 1.390 contribuciones en GitHub en el último año. Software durable con claridad, simplicidad y buenos diagramas."
        },
        {
          id: "ai",
          label: "IA · MCP",
          angle: -90,
          tag: "IA APLICADA Y AGENTES",
          era: "TECHSED · HOY",
          title: "Agentes y MCP sobre datos reales",
          body: "Diseño de agentes operativos de IA, servidores MCP protegidos con OAuth y herramientas internas integradas limpiamente con ERPs en producción y gobernanza real de datos."
        },
        {
          id: "erps",
          label: "ERPs",
          angle: -30,
          tag: "PLATAFORMAS EMPRESARIALES",
          era: "TECHSED · HOY",
          title: "Ecosistemas Odoo y software operativo",
          body: "Liderando arquitectura en TechSed sobre módulos Odoo, portales en Ruby on Rails y TypeScript, facturación, control de flotas y automatización operativa de punta a punta."
        },
        {
          id: "rwa",
          label: "RWA",
          angle: 30,
          tag: "ACTIVOS REALES (RWA)",
          era: "2016 — 2025",
          title: "Tokenizando valor físico en mainnet",
          body: "Autor de la subasta holandesa en Ethereum de las 14 Small Electric Chairs de Andy Warhol (Maecenas, SG), real estate en Fraxtor (SG), tokens de granos y PoGR en Polygon para Agrotoken (//althabe.eth) y Criptoladrillo (AR)."
        },
        {
          id: "web3",
          label: "WEB3",
          angle: 90,
          tag: "ARQUITECTURA BLOCKCHAIN",
          era: "2016 — 2025",
          title: "Smart contracts, seguridad y docencia",
          body: "Arquitectura Web3 y smart contracts en BOMBO, Peer Mountain y DXMarkets, además de cursos prácticos de Arquitectura Blockchain para Go.Elevate y ArquitecturaBC."
        },
        {
          id: "gis",
          label: "GIS",
          angle: 150,
          tag: "SISTEMAS ESPACIALES Y CÍVICOS",
          era: "2010 — 2015",
          title: "Infraestructuras Nacionales de Datos Espaciales",
          body: "Plataformas GIS públicas en LIFIA (UNLP) para ARSAT y el Ministerio de Infraestructura de Argentina, y tooling JS propio (RiaQuest) antes de los frameworks modernos."
        },
        {
          id: "systems",
          label: "SISTEMAS",
          angle: 210,
          tag: "INGENIERÍA DE PUNTA A PUNTA",
          era: "SIEMPRE",
          title: "De APIs y cloud a hardware y voluntariado",
          body: "Ruby, Python, TypeScript, Solidity, Docker y operaciones cloud — junto con instalaciones interactivas de arte con Arduino/LED y más de 10 años de voluntariado en SorboSolidario."
        }
      ]
    }
  };

  function detectLang() {
    if (window.__INITIAL_LANG__ && I18N[window.__INITIAL_LANG__]) {
      return window.__INITIAL_LANG__;
    }
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get("lang") || "").toLowerCase().slice(0, 2);
      if (I18N[q]) return q;
    } catch (e) {}
    try {
      var saved = (localStorage.getItem("lang") || "").toLowerCase().slice(0, 2);
      if (I18N[saved]) return saved;
    } catch (e) {}
    try {
      var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < list.length; i++) {
        var code = String(list[i] || "").toLowerCase().split("-")[0];
        if (I18N[code]) return code;
      }
    } catch (e) {}
    return "en";
  }

  var currentLang = detectLang();

  /* 1. Theme toggle */
  var toggleBtn = document.getElementById("theme-toggle");
  function getTheme() {
    return document.documentElement.getAttribute("data-theme") || "dark";
  }
  function syncThemeColor() {
    var theme = getTheme();
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#eef4fa" : "#02050a");
    }
  }
  syncThemeColor();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var next = getTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncThemeColor();
    });
  }

  /* 2. Interactive 7-cell flat-top hex constellation */
  var SVG_NS = "http://www.w3.org/2000/svg";
  var nodesContainer = document.getElementById("hex-nodes");
  var lensTag = document.getElementById("lens-tag");
  var lensEra = document.getElementById("lens-era");
  var lensTitle = document.getElementById("lens-title");
  var lensBody = document.getElementById("lens-body");

  function flatHexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var rad = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(rad)).toFixed(1) + "," + (cy + r * Math.sin(rad)).toFixed(1));
    }
    return pts.join(" ");
  }

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) {
      el.setAttribute(k, attrs[k]);
    }
    return el;
  }

  var activeId = "core";
  var nodeEls = {};
  var nodeTexts = {};

  function getDomains() {
    return I18N[currentLang].domains;
  }

  function selectDomain(id) {
    var domains = getDomains();
    var item = domains.find(function (d) { return d.id === id; });
    if (!item) return;
    activeId = id;
    Object.keys(nodeEls).forEach(function (key) {
      nodeEls[key].setAttribute("aria-selected", key === id ? "true" : "false");
    });
    lensTag.textContent = item.tag;
    lensEra.textContent = item.era;
    lensTitle.textContent = item.title;
    lensBody.textContent = item.body;
  }

  if (nodesContainer) {
    var CX = 170;
    var CY = 155;
    var R = 41;
    var DIST = 84;

    getDomains().forEach(function (d) {
      var x = CX;
      var y = CY;
      var r = d.isCore ? R + 2 : R;
      if (!d.isCore) {
        var rad = (Math.PI / 180) * d.angle;
        x = CX + DIST * Math.cos(rad);
        y = CY + DIST * Math.sin(rad);
      }

      var g = svgEl("g", {
        class: "hex-node" + (d.isCore ? " is-core" : ""),
        role: "tab",
        tabindex: "0",
        "aria-selected": d.id === activeId ? "true" : "false",
        "aria-controls": "hex-lens",
        "aria-label": d.title
      });

      g.appendChild(svgEl("polygon", { class: "hex-outer", points: flatHexPoints(x, y, r) }));
      g.appendChild(svgEl("polygon", { class: "hex-inner", points: flatHexPoints(x, y, r - 5.5) }));

      if (d.isCore) {
        var t1 = svgEl("text", { x: x.toFixed(1), y: (y - 2).toFixed(1), "text-anchor": "middle", class: "core-main" });
        t1.textContent = d.label;
        var t2 = svgEl("text", { x: x.toFixed(1), y: (y + 14).toFixed(1), "text-anchor": "middle", class: "core-sub" });
        t2.textContent = d.sub;
        g.appendChild(t1);
        g.appendChild(t2);
        nodeTexts[d.id] = { main: t1, sub: t2 };
      } else {
        var t = svgEl("text", { x: x.toFixed(1), y: (y + 3.6).toFixed(1), "text-anchor": "middle" });
        t.textContent = d.label;
        g.appendChild(t);
        nodeTexts[d.id] = { main: t };
      }

      g.addEventListener("click", function () { selectDomain(d.id); });
      g.addEventListener("mouseenter", function () { selectDomain(d.id); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectDomain(d.id);
        }
      });

      nodeEls[d.id] = g;
      nodesContainer.appendChild(g);
    });
  }

  /* 2b. Bilingual i18n controller (EN / ES) */
  var langButtons = document.querySelectorAll(".lang-btn[data-lang-choice]");

  function applyLang(lang, persist) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    var dict = I18N[lang];

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
    document.title = dict.metaTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-href]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-href");
      if (dict[key] !== undefined) el.setAttribute("href", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
    });

    langButtons.forEach(function (btn) {
      var choice = btn.getAttribute("data-lang-choice");
      btn.setAttribute("aria-pressed", choice === lang ? "true" : "false");
    });

    dict.domains.forEach(function (d) {
      if (nodeEls[d.id]) nodeEls[d.id].setAttribute("aria-label", d.title);
      if (nodeTexts[d.id]) {
        nodeTexts[d.id].main.textContent = d.label;
        if (nodeTexts[d.id].sub && d.sub) nodeTexts[d.id].sub.textContent = d.sub;
      }
    });
    selectDomain(activeId);

    document.documentElement.classList.remove("i18n-pending");

    if (persist) {
      try {
        localStorage.setItem("lang", lang);
      } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", lang);
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      } catch (e) {}
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var choice = btn.getAttribute("data-lang-choice");
      if (choice && choice !== currentLang) {
        applyLang(choice, true);
      }
    });
  });

  applyLang(currentLang, false);

  /* 3. 3D Hexagonal Aperture Field over Black Abyss with Volumetric Blue Light & Mist */
  var canvas = document.getElementById("hex-field");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Offscreen soft volumetric fog layer (low-res upscaled for velvety mist at 60fps)
  var fogCanvas = document.createElement("canvas");
  var fogCtx = fogCanvas.getContext("2d");
  var FOG_W = 280;
  var FOG_H = 180;
  fogCanvas.width = FOG_W;
  fogCanvas.height = FOG_H;

  // Precomputed drifting mist lobes — understated deep sapphire wisps over pitch black
  var fogPuffs = [
    { bx: 0.18, by: 0.24, rx: 0.28, sx: 0.12, sy: 0.09, px: 0.4, py: 1.1, col: [12, 74, 158], a: 0.19 },
    { bx: 0.74, by: 0.30, rx: 0.32, sx: 0.09, sy: 0.13, px: 2.2, py: 0.3, col: [23, 55, 148], a: 0.16 },
    { bx: 0.46, by: 0.72, rx: 0.30, sx: 0.11, sy: 0.09, px: 4.1, py: 2.5, col: [3, 105, 161], a: 0.15 },
    { bx: 0.82, by: 0.78, rx: 0.26, sx: 0.13, sy: 0.10, px: 1.3, py: 3.8, col: [14, 116, 194], a: 0.13 },
    { bx: 0.14, by: 0.80, rx: 0.28, sx: 0.10, sy: 0.11, px: 3.4, py: 5.0, col: [30, 64, 175], a: 0.14 },
    { bx: 0.56, by: 0.20, rx: 0.24, sx: 0.12, sy: 0.08, px: 5.2, py: 1.7, col: [13, 148, 136], a: 0.07 }
  ];

  // Unit flat-top hexagon vertices
  var UNIT_HEX = [];
  for (var vi = 0; vi < 6; vi++) {
    var ang = (Math.PI / 3) * vi;
    UNIT_HEX.push({ x: Math.cos(ang), y: Math.sin(ang) });
  }

  var HEX_R = 44;
  var DX = 1.5 * HEX_R;
  var DY = Math.sqrt(3) * HEX_R;
  var FOCAL = 680;
  var TILE_DEPTH = 9;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var cells = [];

  var pointer = { x: -9999, y: -9999, active: false };
  var light = { x: 0, y: 0, energy: 0 };

  function buildGrid() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!pointer.active) {
      light.x = width * 0.68;
      light.y = height * 0.38;
    }

    cells = [];
    var cols = Math.ceil(width / DX) + 3;
    var rows = Math.ceil(height / DY) + 3;
    for (var col = -1; col < cols; col++) {
      for (var row = -1; row < rows; row++) {
        cells.push({
          cx: col * DX,
          cy: row * DY + (col % 2 ? DY / 2 : 0),
          open: 0,
          vel: 0,
          tiltX: 0,
          tiltY: 0,
          seed: ((col * 73 + row * 137) & 255) / 255
        });
      }
    }
  }

  function renderAbyssAndFog(t, isLight) {
    // 1. Pitch-black abyss base so open gaps feel genuinely deep
    ctx.fillStyle = isLight ? "#02060d" : "#000206";
    ctx.fillRect(0, 0, width, height);

    // 2. Volumetric blue mist layer on offscreen canvas (drifting wisps with dark pockets)
    fogCtx.clearRect(0, 0, FOG_W, FOG_H);
    fogCtx.globalCompositeOperation = "lighter";

    for (var i = 0; i < fogPuffs.length; i++) {
      var p = fogPuffs[i];
      var fx = (p.bx + Math.sin(t * p.sx + p.px) * 0.16) * FOG_W;
      var fy = (p.by + Math.cos(t * p.sy + p.py) * 0.14) * FOG_H;
      var fr = p.rx * FOG_W;
      var g = fogCtx.createRadialGradient(fx, fy, 0, fx, fy, fr);
      var boost = isLight ? 1.05 : 0.95;
      g.addColorStop(0, "rgba(" + p.col[0] + "," + p.col[1] + "," + p.col[2] + "," + (p.a * boost).toFixed(3) + ")");
      g.addColorStop(0.5, "rgba(" + p.col[0] + "," + p.col[1] + "," + p.col[2] + "," + (p.a * 0.30 * boost).toFixed(3) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      fogCtx.fillStyle = g;
      fogCtx.fillRect(0, 0, FOG_W, FOG_H);
    }

    // Drifting mist wisps illuminated inside the deep-blue spotlight (whisper-quiet over pitch black)
    var lxFog = (light.x / Math.max(width, 1)) * FOG_W;
    var lyFog = (light.y / Math.max(height, 1)) * FOG_H;
    var corePower = 0.16 + light.energy * 0.84;

    var wisps = [
      { ox: 14, oy: -10, sx: 0.30, sy: 0.22, ph: 0.6, r: 0.14, col: "14, 165, 233", a: 0.19 },
      { ox: -18, oy: 12, sx: 0.22, sy: 0.28, ph: 2.8, r: 0.18, col: "29, 78, 216", a: 0.17 },
      { ox: 6, oy: 15, sx: 0.26, sy: 0.19, ph: 4.9, r: 0.12, col: "56, 189, 248", a: 0.12 }
    ];
    for (var w = 0; w < wisps.length; w++) {
      var ws = wisps[w];
      var wx = lxFog + ws.ox + Math.sin(t * ws.sx + ws.ph) * 14;
      var wy = lyFog + ws.oy + Math.cos(t * ws.sy + ws.ph * 0.7) * 11;
      var wr = ws.r * FOG_W;
      var wg = fogCtx.createRadialGradient(wx, wy, 0, wx, wy, wr);
      wg.addColorStop(0, "rgba(" + ws.col + "," + (ws.a * corePower).toFixed(3) + ")");
      wg.addColorStop(0.5, "rgba(" + ws.col + "," + (ws.a * 0.30 * corePower).toFixed(3) + ")");
      wg.addColorStop(1, "rgba(0,0,0,0)");
      fogCtx.fillStyle = wg;
      fogCtx.fillRect(0, 0, FOG_W, FOG_H);
    }

    // Subtle dark vortex occlusion pockets carved into the mist for smoky depth
    fogCtx.globalCompositeOperation = "destination-out";
    for (var d = 0; d < 2; d++) {
      var dxp = lxFog + Math.cos(t * (0.25 + d * 0.12) + d * 3.1) * 18;
      var dyp = lyFog + Math.sin(t * (0.22 + d * 0.14) + d * 1.4) * 14;
      var dg = fogCtx.createRadialGradient(dxp, dyp, 0, dxp, dyp, 0.10 * FOG_W);
      dg.addColorStop(0, "rgba(0,0,0,0.44)");
      dg.addColorStop(1, "rgba(0,0,0,0)");
      fogCtx.fillStyle = dg;
      fogCtx.fillRect(0, 0, FOG_W, FOG_H);
    }

    fogCtx.globalCompositeOperation = "source-over";
    ctx.drawImage(fogCanvas, 0, 0, width, height);

    // 3. Faint deep-sapphire under-glow rising from the black abyss
    var lampR = 175 + light.energy * 45;
    var lamp = ctx.createRadialGradient(light.x, light.y, 4, light.x, light.y, lampR);
    lamp.addColorStop(0, "rgba(56, 189, 248, " + (0.14 * corePower).toFixed(3) + ")");
    lamp.addColorStop(0.32, "rgba(14, 116, 214, " + (0.11 * corePower).toFixed(3) + ")");
    lamp.addColorStop(0.68, "rgba(15, 42, 115, " + (0.055 * corePower).toFixed(3) + ")");
    lamp.addColorStop(1, "rgba(0, 2, 6, 0)");
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, width, height);
  }

  function projectVertex(cx, cy, lx, ly, lz, cosX, sinX, cosY, sinY, depthDrop) {
    // Rotate around Y then X
    var x1 = lx * cosY + lz * sinY;
    var z1 = -lx * sinY + lz * cosY;
    var y2 = ly * cosX - z1 * sinX;
    var z2 = ly * sinX + z1 * cosX + depthDrop;

    var scale = FOCAL / (FOCAL + z2);
    return {
      x: cx + x1 * scale,
      y: cy + y2 * scale,
      z: z2
    };
  }

  function drawTile3D(cell, isLight) {
    var open = cell.open;
    var rScale = 1 - open * 0.155;
    var r = (HEX_R - 1.0) * rScale;

    // Barely perceptible radial breathing away from the cursor
    var shiftX = 0;
    var shiftY = 0;
    var dx = cell.cx - light.x;
    var dy = cell.cy - light.y;
    var dist = Math.hypot(dx, dy) || 1;
    if (open > 0.004) {
      var push = open * 2.6;
      shiftX = (dx / dist) * push;
      shiftY = (dy / dist) * push;
    }

    var cx = cell.cx + shiftX;
    var cy = cell.cy + shiftY;

    // Fast path for flat resting hexes (opaque plates sealing the abyss)
    if (open < 0.008) {
      ctx.beginPath();
      for (var i = 0; i < 6; i++) {
        var px = cx + UNIT_HEX[i].x * r;
        var py = cy + UNIT_HEX[i].y * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      if (isLight) {
        ctx.fillStyle = "#f4f8fc";
        ctx.strokeStyle = "rgba(148, 175, 200, 0.30)";
      } else {
        ctx.fillStyle = "#08101b";
        ctx.strokeStyle = "rgba(35, 58, 86, 0.35)";
      }
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.stroke();
      return;
    }

    // Subtle 3D perspective tilt & thin beveled edge revealing the misty abyss
    var rx = cell.tiltX;
    var ry = cell.tiltY;
    var cosX = Math.cos(rx), sinX = Math.sin(rx);
    var cosY = Math.cos(ry), sinY = Math.sin(ry);
    var depthDrop = open * 12;
    var thick = TILE_DEPTH * (0.55 + open * 0.45);

    var topPts = [];
    var botPts = [];
    for (var k = 0; k < 6; k++) {
      var ux = UNIT_HEX[k].x * r;
      var uy = UNIT_HEX[k].y * r;
      topPts.push(projectVertex(cx, cy, ux, uy, 0, cosX, sinX, cosY, sinY, depthDrop));
      botPts.push(projectVertex(cx, cy, ux, uy, thick, cosX, sinX, cosY, sinY, depthDrop));
    }

    // Soft shadow cast into the dark gap beneath the tilted plate
    var shadX = (dx / dist) * (open * 9);
    var shadY = (dy / dist) * (open * 9) + open * 3.5;
    ctx.beginPath();
    ctx.moveTo(botPts[0].x + shadX, botPts[0].y + shadY);
    for (var sh = 1; sh < 6; sh++) ctx.lineTo(botPts[sh].x + shadX, botPts[sh].y + shadY);
    ctx.closePath();
    ctx.fillStyle = "rgba(0, 2, 6, " + (0.50 * open).toFixed(3) + ")";
    ctx.fill();

    // Draw thin extruded bevel side walls
    var toLightX = -dx / dist;
    var toLightY = -dy / dist;

    for (var s = 0; s < 6; s++) {
      var n = (s + 1) % 6;
      var t0 = topPts[s], t1 = topPts[n];
      var b1 = botPts[n], b0 = botPts[s];

      var ex = (UNIT_HEX[s].x + UNIT_HEX[n].x) * 0.5;
      var ey = (UNIT_HEX[s].y + UNIT_HEX[n].y) * 0.5;
      var facingLight = Math.max(0, ex * toLightX + ey * toLightY);

      ctx.beginPath();
      ctx.moveTo(t0.x, t0.y);
      ctx.lineTo(t1.x, t1.y);
      ctx.lineTo(b1.x, b1.y);
      ctx.lineTo(b0.x, b0.y);
      ctx.closePath();

      var wallGlow = (0.14 + facingLight * 0.86) * open;
      if (isLight) {
        ctx.fillStyle = "rgba(" +
          Math.round(32 + wallGlow * 22) + "," +
          Math.round(82 + wallGlow * 78) + "," +
          Math.round(138 + wallGlow * 82) + ",0.88)";
      } else {
        ctx.fillStyle = "rgba(" +
          Math.round(9 + wallGlow * 18) + "," +
          Math.round(24 + wallGlow * 78) + "," +
          Math.round(48 + wallGlow * 126) + ",0.92)";
      }
      ctx.fill();
    }

    // Draw 3D top face with delicate directional sheen
    ctx.beginPath();
    ctx.moveTo(topPts[0].x, topPts[0].y);
    for (var m = 1; m < 6; m++) ctx.lineTo(topPts[m].x, topPts[m].y);
    ctx.closePath();

    var topGrad = ctx.createLinearGradient(
      cx + toLightX * r, cy + toLightY * r,
      cx - toLightX * r, cy - toLightY * r
    );
    if (isLight) {
      topGrad.addColorStop(0, "rgb(" +
        Math.round(235 - open * 14) + "," +
        Math.round(244 - open * 8) + "," +
        Math.round(252) + ")");
      topGrad.addColorStop(1, "rgb(" +
        Math.round(244 - open * 9) + "," +
        Math.round(248 - open * 6) + "," +
        Math.round(252) + ")");
    } else {
      topGrad.addColorStop(0, "rgb(" +
        Math.round(10 + open * 8) + "," +
        Math.round(19 + open * 18) + "," +
        Math.round(33 + open * 28) + ")");
      topGrad.addColorStop(1, "rgb(" +
        Math.round(8 + open * 2) + "," +
        Math.round(15 + open * 4) + "," +
        Math.round(26 + open * 8) + ")");
    }
    ctx.fillStyle = topGrad;
    ctx.fill();

    // Whisper-thin sapphire rim highlight along the tilted bevel
    ctx.lineWidth = 1 + open * 0.45;
    if (isLight) {
      ctx.strokeStyle = "rgba(2, 132, 199, " + (0.24 + open * 0.36).toFixed(3) + ")";
    } else {
      ctx.strokeStyle = "rgba(56, 189, 248, " + (0.18 + open * 0.38).toFixed(3) + ")";
    }
    ctx.stroke();
  }

  var startTime = performance.now();

  function frame(now) {
    var t = (now - startTime) * 0.001;
    var isLight = getTheme() === "light";

    // Calm, oil-damped cursor tracking; stays still when idle
    var targetX = pointer.active ? pointer.x : width * 0.68;
    var targetY = pointer.active ? pointer.y : height * 0.36;
    var targetEnergy = pointer.active ? 1 : 0.08;

    light.x += (targetX - light.x) * 0.06;
    light.y += (targetY - light.y) * 0.06;
    light.energy += (targetEnergy - light.energy) * 0.045;

    // 1. Render deep black abyss + restrained blue mist
    renderAbyssAndFog(t, isLight);

    // 2. Tight, whisper-subtle 3D aperture & tilt right around the pointer
    var radius = 165;
    var activeCells = [];

    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      var dx = c.cx - light.x;
      var dy = c.cy - light.y;
      var dist = Math.hypot(dx, dy);

      var targetOpen = 0;
      var targetTX = 0;
      var targetTY = 0;

      if (!reducedMotion && pointer.active && dist < radius) {
        var falloff = Math.pow(1 - dist / radius, 2.15);
        targetOpen = falloff;
        var inv = dist > 1 ? 1 / dist : 0;
        var maxTilt = 0.20; // ~11 deg restrained architectural bevel tilt
        targetTY = (dx * inv) * falloff * maxTilt;
        targetTX = -(dy * inv) * falloff * maxTilt;
      }

      // Slow, silky oil-damped settling
      var ease = targetOpen > c.open ? 0.07 : 0.038;
      c.open += (targetOpen - c.open) * ease;
      c.tiltX += (targetTX - c.tiltX) * 0.065;
      c.tiltY += (targetTY - c.tiltY) * 0.065;

      if (c.open < 0.002) {
        c.open = 0;
        c.tiltX = 0;
        c.tiltY = 0;
      }

      if (c.open < 0.008) {
        drawTile3D(c, isLight);
      } else {
        activeCells.push(c);
      }
    }

    // Painter's sort active 3D tiles deepest-first so closer tilted edges overlap cleanly
    activeCells.sort(function (a, b) { return b.open - a.open; });
    for (var j = 0; j < activeCells.length; j++) {
      drawTile3D(activeCells[j], isLight);
    }

    if (!reducedMotion) {
      window.requestAnimationFrame(frame);
    }
  }

  buildGrid();
  window.requestAnimationFrame(frame);

  window.addEventListener("resize", function () {
    buildGrid();
    if (reducedMotion) frame(performance.now());
  });

  if (!reducedMotion) {
    window.addEventListener("pointermove", function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener("pointerleave", function () {
      pointer.active = false;
    });

    window.addEventListener("blur", function () {
      pointer.active = false;
    });
  }

  new MutationObserver(function () {
    if (reducedMotion) frame(performance.now());
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });
})();
