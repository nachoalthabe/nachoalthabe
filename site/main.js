(function () {
  "use strict";

  var DOMAINS = [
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
  ];

  /* 1. Theme toggle */
  var toggleBtn = document.getElementById("theme-toggle");
  function syncThemeColor() {
    var theme = document.documentElement.getAttribute("data-theme") || "dark";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#f6f9fc" : "#080f18");
    }
  }
  syncThemeColor();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "dark";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncThemeColor();
    });
  }

  /* 2. Build interactive 7-cell flat-top hex constellation */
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

  function selectDomain(id) {
    var item = DOMAINS.find(function (d) { return d.id === id; });
    if (!item) return;
    activeId = id;
    Object.keys(nodeEls).forEach(function (key) {
      var selected = key === id;
      nodeEls[key].setAttribute("aria-selected", selected ? "true" : "false");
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

    DOMAINS.forEach(function (d) {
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
      } else {
        var t = svgEl("text", { x: x.toFixed(1), y: (y + 3.6).toFixed(1), "text-anchor": "middle" });
        t.textContent = d.label;
        g.appendChild(t);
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

  /* 3. Subtle interactive hexagonal honeycomb background canvas */
  var canvas = document.getElementById("hex-field");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var hexR = 34;
  var dx = 1.5 * hexR;
  var dy = Math.sqrt(3) * hexR;
  var pointer = { x: -9999, y: -9999, active: false };
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var cells = [];

  function buildGrid() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cells = [];
    var cols = Math.ceil(width / dx) + 2;
    var rows = Math.ceil(height / dy) + 2;
    for (var col = -1; col < cols; col++) {
      for (var row = -1; row < rows; row++) {
        cells.push({
          x: col * dx,
          y: row * dy + (col % 2 ? dy / 2 : 0),
          glow: 0
        });
      }
    }
  }

  function traceHex(cx, cy, r) {
    ctx.beginPath();
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI / 3) * i;
      var px = cx + r * Math.cos(a);
      var py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function getVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    var baseStroke = getVar("--hex-canvas-stroke");
    var hoverStroke = getVar("--hex-canvas-hover");
    var hoverFill = getVar("--hex-canvas-fill");

    var radius = 175;
    var needsMore = false;

    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
      var target = 0;
      if (pointer.active && !reducedMotion) {
        var dist = Math.hypot(cell.x - pointer.x, cell.y - pointer.y);
        if (dist < radius) {
          target = Math.pow(1 - dist / radius, 1.8);
        }
      }
      cell.glow += (target - cell.glow) * 0.14;
      if (cell.glow < 0.005) cell.glow = 0;
      else if (Math.abs(target - cell.glow) > 0.004) needsMore = true;

      traceHex(cell.x, cell.y, hexR - 1);
      ctx.strokeStyle = baseStroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (cell.glow > 0.01) {
        ctx.save();
        ctx.globalAlpha = cell.glow;
        ctx.fillStyle = hoverFill;
        ctx.fill();
        ctx.strokeStyle = hoverStroke;
        ctx.lineWidth = 1.15;
        ctx.stroke();
        ctx.restore();
      }
    }

    if (needsMore) {
      rafId = window.requestAnimationFrame(draw);
    } else {
      rafId = null;
    }
  }

  var rafId = null;
  function scheduleDraw() {
    if (!rafId) rafId = window.requestAnimationFrame(draw);
  }

  buildGrid();
  draw();

  window.addEventListener("resize", function () {
    buildGrid();
    scheduleDraw();
  });

  if (!reducedMotion) {
    window.addEventListener("pointermove", function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      scheduleDraw();
    }, { passive: true });

    window.addEventListener("pointerleave", function () {
      pointer.active = false;
      scheduleDraw();
    });
  }

  // Redraw immediately on theme switch
  new MutationObserver(scheduleDraw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });
})();
