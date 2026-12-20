// ============================================================
// 0. API BASE (Same-origin on Railway/local, Railway URL on Vercel/static)
// ============================================================
const RAILWAY_API_BASE = "https://web-production-204c4bda.up.railway.app";
const IS_BACKEND_HOST =
  window.location.hostname === "127.0.0.1" ||
  window.location.hostname === "localhost" ||
  window.location.hostname.endsWith(".railway.app");
const API_BASE = IS_BACKEND_HOST ? "" : RAILWAY_API_BASE;
const apiUrl = (path) => (path.startsWith("http") ? path : `${API_BASE}${path}`);

// ============================================================
// 1. PLAYFUL CHARACTER-BY-CHARACTER LOADING SEQUENCE
//    ("U" drops & looks -> "R" nudges -> "P", "A", "M" -> "PORTFOLIO")
// ============================================================
window.addEventListener("DOMContentLoaded", () => {
  const stage = document.getElementById("rupam-stage");
  const chR = document.getElementById("ch-r");
  const chU = document.getElementById("ch-u");
  const chP = document.getElementById("ch-p");
  const chA = document.getElementById("ch-a");
  const chM = document.getElementById("ch-m");
  const t2 = document.getElementById("loader-text-2");
  const bar = document.getElementById("loader-bar");
  const loader = document.getElementById("loader");

  if (!loader || !stage || !chR || !chU || !chP || !chA || !chM || !t2 || !bar) return;

  setTimeout(() => {
    chU.classList.add("anim-u");
    bar.style.width = "20%";
  }, 150);

  setTimeout(() => {
    chR.classList.add("anim-r");
    setTimeout(() => {
      chU.classList.remove("anim-u");
      void chU.offsetWidth;
      chU.classList.add("anim-u-nudge");
    }, 160);
    bar.style.width = "42%";
  }, 1250);

  setTimeout(() => {
    chP.classList.add("anim-p");
    bar.style.width = "58%";
  }, 1650);

  setTimeout(() => {
    chA.classList.add("anim-a");
    bar.style.width = "72%";
  }, 1920);

  setTimeout(() => {
    chM.classList.add("anim-m");
    bar.style.width = "86%";
  }, 2200);

  setTimeout(() => {
    stage.classList.add("exit");
    t2.classList.add("active");
    bar.style.width = "100%";
  }, 3050);

  setTimeout(() => {
    loader.style.transform = "translateY(-100%)";
    document.querySelectorAll("#home .reveal").forEach((el) => el.classList.add("visible"));
  }, 4150);

  setTimeout(() => {
    loader.style.display = "none";
  }, 5100);
});

// ============================================================
// 2. CUSTOM CURSOR FOLLOWER (DESKTOP)
// ============================================================
const dot = document.getElementById("cursor-dot");
const ring = document.getElementById("cursor-ring");
if (dot && ring) {
  window.addEventListener("mousemove", (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
  });
}

// ============================================================
// 3. NAVBAR SCROLL GLASS + MOBILE MENU
// ============================================================
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (!navbar) return;
  if (window.scrollY > 40) {
    navbar.classList.add("bg-[#050505]/85", "backdrop-blur-xl", "border-white/10");
    navbar.classList.remove("border-transparent");
  } else {
    navbar.classList.remove("bg-[#050505]/85", "backdrop-blur-xl", "border-white/10");
    navbar.classList.add("border-transparent");
  }
});

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

// ============================================================
// 4. SCROLL REVEALS
// ============================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ============================================================
// 5. TECHNOLOGIES GRID
// ============================================================
const technologies = [
  "Python", "SQL", "Data Analytics", "AI / ML",
  "MongoDB", "Node.js", "React", "Express.js",
  "FastAPI", "Pandas & NumPy", "Scikit-Learn", "Git & Vercel",
];
const techGrid = document.getElementById("tech-grid");
if (techGrid) {
  techGrid.innerHTML = technologies
    .map(
      (tech) => `
      <div class="group px-4 py-4 rounded-xl glass-border hover:border-white/40 hover:bg-white/[0.06] transition-all duration-300 flex items-center justify-between">
        <span class="font-grotesk text-sm text-zinc-200 group-hover:text-white transition">${tech}</span>
        <span class="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-white transition"></span>
      </div>`
    )
    .join("");
}

// ============================================================
// 6. EXPERIENCE & LEADERSHIP GRID (REAL PROFILE DATA)
// ============================================================
const fallbackExperience = [
  {
    role: "Data Analyst",
    organization: "Bluestock™",
    duration: "Dec 2026 - Present",
    description: "Working as a Data Analyst turning datasets into clear product and business insights.",
  },
  {
    role: "Data Analyst (Intern)",
    organization: "Axiom Energy",
    duration: "Oct 2026 - Present",
    description: "Gaining hands-on industry exposure in analytics, reporting, and problem-solving.",
  },
  {
    role: "Mentor",
    organization: "Open Links Foundation",
    duration: "Nov 2026 - Present",
    description: "Contributing to learning and community growth through student mentorship.",
  },
  {
    role: "Coordinator",
    organization: "Innovation Cell, NIT Raipur",
    duration: "Nov 2025 - Present",
    description: "Progressed from Volunteer to Coordinator driving campus innovation initiatives.",
  },
  {
    role: "Executive",
    organization: "Entrepreneurship Cell, NIT Raipur",
    duration: "Nov 2025 - Present",
    description: "Active member supporting entrepreneurship events and team operations.",
  },
  {
    role: "Executive & Campus Ambassador",
    organization: "TEAM METSO & PhysicsWallah",
    duration: "2025 - Present",
    description: "Executive at NIT Raipur's Metallurgical Society and PW Campus Ambassador.",
  },
];

function renderExperience(items) {
  const container = document.getElementById("experience-list");
  if (!container) return;
  container.innerHTML = items
    .map(
      (item, idx) => `
      <div class="p-6 rounded-2xl glass-border hover:border-white/30 transition flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-[11px] font-grotesk uppercase tracking-[0.18em] text-zinc-500">0${idx + 1} / ${escapeHtml(item.duration)}</p>
            <h3 class="mt-2 font-display font-bold text-xl text-white">${escapeHtml(item.role)}</h3>
            <p class="mt-1 text-sm font-grotesk text-zinc-300">${escapeHtml(item.organization)}</p>
          </div>
          <span class="w-2 h-2 rounded-full bg-white/70 mt-2 flex-shrink-0"></span>
        </div>
        <p class="text-sm text-zinc-400 leading-relaxed">${escapeHtml(item.description)}</p>
      </div>`
    )
    .join("");
}
renderExperience(fallbackExperience);

// ============================================================
// 7. SERVICES ACCORDION
// ============================================================
const services = [
  {
    num: "01",
    title: "Data Analytics & BI Dashboards",
    desc: "Interactive analytics dashboards and SQL-backed reporting workflows that surface KPIs, trends, and executive-ready insights clearly.",
  },
  {
    num: "02",
    title: "Machine Learning & AI Systems",
    desc: "End-to-end predictive modeling, LLM-powered personal assistants, and practical AI/ML prototypes built with Python and FastAPI.",
  },
  {
    num: "03",
    title: "MERN Stack Web Applications",
    desc: "Full-stack web apps using MongoDB, Express, React, and Node.js — clean UI, fast APIs, and responsive user experiences.",
  },
  {
    num: "04",
    title: "Automation & Rapid Prototyping",
    desc: "Turning hackathon and case-study ideas into live, deployed products quickly — including Telegram bots, AI agents, and utility tools.",
  },
];
const servicesList = document.getElementById("services-list");
if (servicesList) {
  servicesList.innerHTML = services
    .map(
      (s, idx) => `
      <div class="service-row border-b border-white/10 py-7 cursor-pointer group" data-idx="${idx}">
        <div class="flex items-center justify-between gap-6">
          <div class="flex items-baseline gap-6 sm:gap-10">
            <span class="font-grotesk text-xs sm:text-sm text-zinc-500">${s.num}</span>
            <h3 class="font-display font-bold text-xl sm:text-3xl text-zinc-200 group-hover:text-white transition">${s.title}</h3>
          </div>
          <span class="service-arrow text-2xl font-light text-zinc-400 group-hover:text-white transition-transform duration-300">+</span>
        </div>
        <div class="service-body">
          <p class="pt-4 pl-10 sm:pl-16 max-w-2xl text-zinc-400 text-sm sm:text-base leading-relaxed">${s.desc}</p>
        </div>
      </div>`
    )
    .join("");
  document.querySelectorAll(".service-row").forEach((row) => {
    row.addEventListener("click", () => row.classList.toggle("open"));
  });
}

// ============================================================
// 8. FEATURED PROJECTS (REAL GITHUB/LIVE + DATA/AI)
// ============================================================
const projects = [
  {
    num: "01",
    title: "KrishiDrishti AI",
    tags: ["AI / ML", "Geospatial", "AgriTech"],
    gradient: "from-zinc-800 via-zinc-900 to-black",
    image: "/static/assets/project-ai.jpg",
    problem: "Geospatial AgriTech and water analytics platform designed to surface actionable agricultural insights.",
    approach: "Combined clean data storytelling with responsive web architecture and deployed seamlessly on Vercel.",
    impact: "Live deployed platform turning complex agricultural & water metrics into intuitive visuals.",
    github: "https://github.com/rupammajumdar/KrishiDristi-1.0",
    live: "https://krishi-dristi-1-0.vercel.app/",
  },
  {
    num: "02",
    title: "CampusKart Marketplace",
    tags: ["MERN Stack", "Full-Stack", "Vercel"],
    gradient: "from-zinc-900 via-neutral-800 to-black",
    image: "/static/assets/project-dashboard.jpg",
    problem: "College students needed a trusted, simple peer-to-peer marketplace to buy and sell campus essentials.",
    approach: "Built a full-stack marketplace experience tailored for campus communities with clean browsing and listings.",
    impact: "Live deployed student marketplace streamlining campus peer-to-peer exchanges.",
    github: "https://github.com/rupammajumdar/CampusKart",
    live: "https://campus-kart-nine.vercel.app/",
  },
  {
    num: "03",
    title: "Ask Rupam — Personal AI Agent",
    tags: ["Gemini API", "FastAPI", "Telegram"],
    gradient: "from-neutral-900 via-zinc-800 to-black",
    image: "/static/assets/project-cardgen.jpg",
    problem: "Static portfolios can't answer dynamic questions about a developer's background or capture leads naturally.",
    approach: "Engineered a digital twin AI agent powered by Gemini with strict profile grounding, function calling, and Telegram forwarding.",
    impact: "Integrated directly right into this portfolio — try clicking 'Ask Rupam AI' in the corner!",
    github: "https://github.com/rupammajumdar",
    openChat: true,
  },
  {
    num: "04",
    title: "CodeUtsava 10.0 Web Experience",
    tags: ["Frontend", "Interactive UI", "Event"],
    gradient: "from-zinc-800 via-black to-zinc-950",
    image: "/static/assets/project-crypto.jpg",
    problem: "Creating an engaging, themed digital presence for CodeUtsava 10.0 — Enter the Spider-Verse.",
    approach: "Designed high-impact visual sections and smooth web interactions tailored to the hackathon theme.",
    impact: "Open-sourced event web experience showcasing creative frontend engineering.",
    github: "https://github.com/rupammajumdar/CodeUtsava-10.0",
  },
];

const projectsGrid = document.getElementById("projects-grid");
if (projectsGrid) {
  projectsGrid.innerHTML = projects
    .map(
      (p, idx) => `
      <article class="project-card cursor-pointer rounded-3xl glass-border overflow-hidden flex flex-col justify-between group" data-project="${idx}">
        <div class="relative h-52 sm:h-60 overflow-hidden bg-gradient-to-br ${p.gradient} p-6 flex flex-col justify-between">
          ${p.image ? `<img src="${p.image}" alt="${escapeHtml(p.title)}" class="project-visual absolute inset-0 w-full h-full object-cover object-center opacity-55 transition-transform duration-700" loading="lazy" />` : ""}
          <div class="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/45 to-[#050505]/55"></div>
          <div class="relative flex items-center justify-between text-xs font-grotesk uppercase tracking-[0.2em] text-zinc-300">
            <span>Project ${p.num}</span>
            <span class="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition">&nearr;</span>
          </div>
          <div class="relative flex flex-wrap gap-2">
            ${p.tags.map((t) => `<span class="px-3 py-1 rounded-full bg-black/50 border border-white/15 text-[11px] font-grotesk tracking-wider text-zinc-200">${t}</span>`).join("")}
          </div>
        </div>
        <div class="p-6 sm:p-8">
          <h3 class="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-zinc-200 transition">${p.title}</h3>
          <p class="mt-2 text-sm text-zinc-400">${p.problem}</p>
        </div>
      </article>`
    )
    .join("");
}

// Modal handlers
const modal = document.getElementById("project-modal");
const closeModal = () => {
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => {
    const p = projects[Number(card.dataset.project)];
    if (!p || !modal) return;
    document.getElementById("modal-index").textContent = `Project ${p.num}`;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-tags").innerHTML = p.tags
      .map(
        (t) =>
          `<span class="px-3 py-1 rounded-full border border-white/15 text-[11px] font-grotesk uppercase tracking-wider text-zinc-300">${escapeHtml(t)}</span>`
      )
      .join("");
    document.getElementById("modal-problem").textContent = p.problem;
    document.getElementById("modal-approach").textContent = p.approach;
    document.getElementById("modal-impact").textContent = p.impact;

    const linksEl = document.getElementById("modal-links");
    const linkBtns = [];
    if (p.live) {
      linkBtns.push(
        `<a href="${p.live}" target="_blank" rel="noreferrer" class="px-5 py-2.5 rounded-full bg-white text-black font-grotesk font-semibold text-xs uppercase tracking-[0.16em] hover:bg-zinc-200 transition">Live Demo &nearr;</a>`
      );
    }
    if (p.github) {
      linkBtns.push(
        `<a href="${p.github}" target="_blank" rel="noreferrer" class="px-5 py-2.5 rounded-full border border-white/20 text-white font-grotesk text-xs uppercase tracking-[0.16em] hover:bg-white hover:text-black transition">GitHub &nearr;</a>`
      );
    }
    if (p.openChat) {
      linkBtns.push(
        `<button type="button" id="modal-open-chat" class="px-5 py-2.5 rounded-full bg-white text-black font-grotesk font-semibold text-xs uppercase tracking-[0.16em] hover:bg-zinc-200 transition">Open AI Chat &rarr;</button>`
      );
    }
    linksEl.innerHTML = linkBtns.join("");
    const modalChatBtn = document.getElementById("modal-open-chat");
    if (modalChatBtn) {
      modalChatBtn.addEventListener("click", () => {
        closeModal();
        openChat();
      });
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
});

const closeModalBtn = document.getElementById("close-modal");
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

// ============================================================
// 9. INTERACTIVE PLAY SECTION (NEURAL NODES + SIMULATOR)
// ============================================================
const tabNeural = document.getElementById("tab-neural");
const tabSim = document.getElementById("tab-simulator");
const panelNeural = document.getElementById("panel-neural");
const panelSim = document.getElementById("panel-simulator");

if (tabNeural && tabSim && panelNeural && panelSim) {
  tabNeural.addEventListener("click", () => {
    panelNeural.classList.remove("hidden");
    panelSim.classList.add("hidden");
    tabNeural.classList.add("bg-white", "text-black");
    tabNeural.classList.remove("text-zinc-400");
    tabSim.classList.remove("bg-white", "text-black");
    tabSim.classList.add("text-zinc-400");
  });

  tabSim.addEventListener("click", () => {
    panelSim.classList.remove("hidden");
    panelNeural.classList.add("hidden");
    tabSim.classList.add("bg-white", "text-black");
    tabSim.classList.remove("text-zinc-400");
    tabNeural.classList.remove("bg-white", "text-black");
    tabNeural.classList.add("text-zinc-400");
    resizeSimCanvas();
    drawSimulator();
  });
}

// Neural Nodes Canvas
const nCanvas = document.getElementById("neural-canvas");
const nCtx = nCanvas ? nCanvas.getContext("2d") : null;
let nodes = [];
const mouse = { x: null, y: null, radius: 140 };

function resizeNeuralCanvas() {
  if (!nCanvas) return;
  const rect = nCanvas.parentElement.getBoundingClientRect();
  nCanvas.width = rect.width || 800;
  nCanvas.height = rect.height || 400;
  nodes = Array.from({ length: 55 }, () => ({
    x: Math.random() * nCanvas.width,
    y: Math.random() * nCanvas.height,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7,
    r: Math.random() * 2 + 1.2,
  }));
}

if (nCanvas) {
  nCanvas.addEventListener("mousemove", (e) => {
    const rect = nCanvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  nCanvas.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });
  nCanvas.addEventListener(
    "touchmove",
    (e) => {
      const rect = nCanvas.getBoundingClientRect();
      mouse.x = e.touches[0].clientX - rect.left;
      mouse.y = e.touches[0].clientY - rect.top;
    },
    { passive: true }
  );
}

function animateNeural() {
  if (!nCanvas || !nCtx) return;
  nCtx.clearRect(0, 0, nCanvas.width, nCanvas.height);
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;
    if (a.x < 0 || a.x > nCanvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > nCanvas.height) a.vy *= -1;

    nCtx.beginPath();
    nCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
    nCtx.fillStyle = "rgba(255,255,255,0.85)";
    nCtx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 110) {
        nCtx.beginPath();
        nCtx.moveTo(a.x, a.y);
        nCtx.lineTo(b.x, b.y);
        nCtx.strokeStyle = `rgba(255,255,255,${(1 - dist / 110) * 0.25})`;
        nCtx.lineWidth = 1;
        nCtx.stroke();
      }
    }

    if (mouse.x !== null && mouse.y !== null) {
      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mDist < mouse.radius) {
        nCtx.beginPath();
        nCtx.moveTo(a.x, a.y);
        nCtx.lineTo(mouse.x, mouse.y);
        nCtx.strokeStyle = `rgba(255,255,255,${(1 - mDist / mouse.radius) * 0.65})`;
        nCtx.lineWidth = 1.2;
        nCtx.stroke();
      }
    }
  }
  requestAnimationFrame(animateNeural);
}

// Insight Simulator Canvas
const sCanvas = document.getElementById("sim-canvas");
const sCtx = sCanvas ? sCanvas.getContext("2d") : null;
const sliderC = document.getElementById("slider-complexity");
const sliderD = document.getElementById("slider-cleanliness");

function resizeSimCanvas() {
  if (!sCanvas) return;
  const rect = sCanvas.parentElement.getBoundingClientRect();
  sCanvas.width = rect.width - 32 || 500;
  sCanvas.height = rect.height - 32 || 240;
}

function drawSimulator() {
  if (!sCanvas || !sCtx || !sliderC || !sliderD) return;
  const comp = Number(sliderC.value);
  const clean = Number(sliderD.value);
  document.getElementById("val-complexity").textContent = `${comp}%`;
  document.getElementById("val-cleanliness").textContent = `${clean}%`;

  const overfitPenalty = Math.max(0, (comp - 70) * 0.004);
  const f1 = Math.min(
    0.98,
    Math.max(0.45, 0.45 + (clean / 100) * 0.36 + (Math.min(comp, 70) / 70) * 0.16 - overfitPenalty)
  );
  document.getElementById("projected-score").textContent = f1.toFixed(2);
  document.getElementById("projected-note").textContent =
    comp > 80
      ? "Warning: slight overfitting risk detected."
      : clean < 45
      ? "Garbage in, garbage out — clean the pipeline first."
      : "Balanced bias-variance tradeoff.";

  sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
  const w = sCanvas.width;
  const h = sCanvas.height;

  sCtx.strokeStyle = "rgba(255,255,255,0.08)";
  for (let i = 1; i <= 4; i++) {
    const y = (h / 5) * i;
    sCtx.beginPath();
    sCtx.moveTo(0, y);
    sCtx.lineTo(w, y);
    sCtx.stroke();
  }

  sCtx.beginPath();
  for (let x = 0; x <= w; x += 6) {
    const t = x / w;
    const base = 1 - Math.exp(-t * (2.5 + comp / 45));
    const noise = Math.sin(t * 16 + comp) * (1 - clean / 100) * 0.12;
    const yVal = Math.min(0.96, Math.max(0.08, base * f1 + noise));
    const y = h - yVal * (h - 24) - 12;
    if (x === 0) sCtx.moveTo(x, y);
    else sCtx.lineTo(x, y);
  }
  sCtx.strokeStyle = "#ffffff";
  sCtx.lineWidth = 2.5;
  sCtx.stroke();
}

if (sliderC && sliderD) {
  sliderC.addEventListener("input", drawSimulator);
  sliderD.addEventListener("input", drawSimulator);
}

window.addEventListener("load", () => {
  resizeNeuralCanvas();
  animateNeural();
});
window.addEventListener("resize", () => {
  resizeNeuralCanvas();
  if (panelSim && !panelSim.classList.contains("hidden")) {
    resizeSimCanvas();
    drawSimulator();
  }
});

// ============================================================
// 10. COPY EMAIL & CONTACT FORM (WIRED TO /api/contact)
// ============================================================
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = document.getElementById("direct-email")?.textContent?.trim() || "majumdarrupam82@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("input");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    const badge = document.getElementById("copy-badge");
    if (badge) {
      badge.textContent = "Copied!";
      setTimeout(() => (badge.textContent = "Copy"), 2000);
    }
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("contact-submit-btn");
    const statusEl = document.getElementById("form-status");
    const name = document.getElementById("contact-name").value.trim();
    const contactInfo = document.getElementById("contact-info").value.trim();
    const topic = document.getElementById("contact-topic").value.trim() || "Portfolio Contact Form";
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !contactInfo || !message) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.classList.remove("hidden", "text-red-400", "text-emerald-400", "text-amber-300");
    statusEl.textContent = "Forwarding message to Rupam...";

    try {
      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitor_name: name,
          contact_info: contactInfo,
          topic,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        statusEl.classList.add("text-red-400");
        statusEl.textContent = data.detail || "Could not send message right now.";
      } else if (data.telegram_sent) {
        statusEl.classList.add("text-emerald-400");
        statusEl.textContent = "✓ Sent directly to Rupam on Telegram!";
        contactForm.reset();
      } else {
        statusEl.classList.add("text-amber-300");
        statusEl.textContent = "✓ Message saved for Rupam (Telegram pending setup).";
        contactForm.reset();
      }
    } catch {
      statusEl.classList.add("text-red-400");
      statusEl.textContent = "Could not connect to server. Is FastAPI running?";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message →";
    }
  });
}

// ============================================================
// 11. INTEGRATED "ASK RUPAM AI" CHATBOT WIDGET
// ============================================================
const chatLauncher = document.getElementById("chat-launcher");
const chatWidget = document.getElementById("chat-widget");
const closeChatBtn = document.getElementById("close-chat-btn");
const chatBody = document.getElementById("chat-body");
const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const resetBtn = document.getElementById("reset-btn");
const welcomeCard = document.getElementById("welcome-card");
const statusPill = document.getElementById("status-pill");
const statusText = document.getElementById("status-text");
const profileName = document.getElementById("profile-name");
const profileTagline = document.getElementById("profile-tagline");
const avatarInitials = document.getElementById("avatar-initials");

function openChat() {
  if (!chatWidget || !chatLauncher) return;
  chatWidget.classList.add("open");
  chatWidget.setAttribute("aria-hidden", "false");
  chatLauncher.classList.add("hidden-launcher");
  setTimeout(() => messageInput?.focus(), 200);
}

function closeChat() {
  if (!chatWidget || !chatLauncher) return;
  chatWidget.classList.remove("open");
  chatWidget.setAttribute("aria-hidden", "true");
  chatLauncher.classList.remove("hidden-launcher");
}

chatLauncher?.addEventListener("click", openChat);
closeChatBtn?.addEventListener("click", closeChat);
document.querySelectorAll("[data-open-chat]").forEach((btn) => {
  btn.addEventListener("click", openChat);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeChat();
    closeModal();
  }
});

function getSessionId() {
  let id = localStorage.getItem("rupam_agent_session_id");
  if (!id) {
    id = "sess_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("rupam_agent_session_id", id);
  }
  return id;
}

let sessionId = getSessionId();
let isSending = false;

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

async function loadMeta() {
  try {
    const [profileRes, healthRes] = await Promise.all([
      fetch(apiUrl("/api/profile")),
      fetch(apiUrl("/api/health")),
    ]);
    if (profileRes.ok) {
      const p = await profileRes.json();
      const name = p.full_name || "Rupam";
      if (profileName) profileName.textContent = `${name.split(" ")[0]}'s AI`;
      if (profileTagline) profileTagline.textContent = p.tagline || `Ask me anything about ${name}`;
      if (avatarInitials && !avatarInitials.querySelector("img")) {
        avatarInitials.textContent = name.charAt(0).toUpperCase();
      }
    }
    if (healthRes.ok && statusPill && statusText) {
      const h = await healthRes.json();
      if (!h.gemini_configured) {
        statusPill.className = "status-pill error";
        statusText.textContent = "Add Key";
      } else if (!h.telegram_configured) {
        statusPill.className = "status-pill warn";
        statusText.textContent = "TG Pending";
      } else {
        statusPill.className = "status-pill ready";
        statusText.textContent = "Online";
      }
    }
  } catch {
    if (statusPill && statusText) {
      statusPill.className = "status-pill error";
      statusText.textContent = "Offline";
    }
  }
}

function formatBotText(raw) {
  let safe = escapeHtml(raw);
  // Highlight **bold** segments (larger, bold, red)
  safe = safe.replace(/\*\*([\s\S]+?)\*\*/g, '<strong class="ai-highlight">$1</strong>');
  // Convert markdown bullet lines starting with "* " to clean bullets
  safe = safe.replace(/(^|\n)\s*\*\s+/g, "$1• ");
  return safe;
}

function appendMessage(role, text, options = {}) {
  if (welcomeCard && welcomeCard.parentElement) {
    welcomeCard.style.display = "none";
  }

  const row = document.createElement("div");
  row.className = `msg-row ${role}${options.isError ? " error" : ""}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  if (role === "bot" && !options.isError) {
    bubble.innerHTML = formatBotText(text);
  } else {
    bubble.textContent = text;
  }
  row.appendChild(bubble);

  if (options.messageEvent) {
    const ev = options.messageEvent;
    const card = document.createElement("div");
    card.className = ev.telegram_sent ? "delivery-card" : "delivery-card local";
    const title = ev.telegram_sent
      ? "✓ Sent directly to Rupam on Telegram"
      : "✓ Message saved for Rupam (Telegram not configured yet)";
    card.innerHTML = `<strong>${escapeHtml(title)}</strong><span>From: ${escapeHtml(ev.visitor_name)} • ${escapeHtml(ev.contact_info)}</span>`;
    row.appendChild(card);
  }

  if (Array.isArray(options.documentEvents) && options.documentEvents.length > 0) {
    options.documentEvents.forEach((doc) => {
      const card = document.createElement("div");
      card.className = "doc-card";
      if (doc.type === "resume") {
        card.innerHTML = `
          <div class="doc-card-title">📄 ${escapeHtml(doc.title || "Rupam's Resume")}</div>
          <div class="doc-card-actions">
            <a class="doc-btn primary" href="${escapeHtml(apiUrl(doc.view_url))}" target="_blank" rel="noreferrer">View Resume ↗</a>
            <a class="doc-btn" href="${escapeHtml(apiUrl(doc.download_url))}" download>Download PNG ↓</a>
            <a class="doc-btn" href="${escapeHtml(apiUrl(doc.pdf_url))}" download>PDF Version ↓</a>
          </div>`;
      } else if (doc.type === "pdf") {
        card.innerHTML = `
          <div class="doc-card-title">📑 ${escapeHtml(doc.title || "Profile PDF")}</div>
          <div class="doc-card-actions">
            <a class="doc-btn primary" href="${escapeHtml(apiUrl(doc.download_url))}" download>Download PDF ↓</a>
          </div>`;
      }
      row.appendChild(card);
    });
  }

  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
  return row;
}

function appendTyping() {
  const row = document.createElement("div");
  row.className = "msg-row bot";
  row.innerHTML = `<div class="bubble typing"><span></span><span></span><span></span></div>`;
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
  return row;
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || isSending) return;

  isSending = true;
  sendBtn.disabled = true;
  messageInput.value = "";
  messageInput.style.height = "auto";

  appendMessage("user", clean);
  const typingRow = appendTyping();

  try {
    const res = await fetch(apiUrl("/api/chat"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId, message: clean }),
    });
    const data = await res.json();
    typingRow.remove();

    if (!res.ok) {
      appendMessage("bot", data.detail || "Something went wrong.", { isError: true });
    } else {
      appendMessage("bot", data.reply, {
        messageEvent: data.message_event,
        documentEvents: data.document_events,
      });
    }
  } catch {
    typingRow.remove();
    appendMessage("bot", "Could not connect to the server. Is it running?", { isError: true });
  } finally {
    isSending = false;
    sendBtn.disabled = false;
    messageInput.focus();
  }
}

chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage(messageInput.value);
});

messageInput?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage(messageInput.value);
  }
});

messageInput?.addEventListener("input", () => {
  messageInput.style.height = "auto";
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 110)}px`;
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    sendMessage(chip.dataset.prompt || chip.textContent);
  });
});

resetBtn?.addEventListener("click", async () => {
  try {
    await fetch(apiUrl("/api/reset"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId }),
    });
  } catch {}
  sessionId = "sess_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  localStorage.setItem("rupam_agent_session_id", sessionId);
  chatBody.querySelectorAll(".msg-row").forEach((el) => el.remove());
  if (welcomeCard) {
    welcomeCard.style.display = "";
  }
});

loadMeta();

// ============================================================
// 12. SCROLL ENGINE: PARALLAX, HUD, MARQUEE, COUNTERS, 3D TILT
// ============================================================
const progressBar = document.getElementById("scroll-progress");
const hudSection = document.getElementById("hud-section");
const hudPercent = document.getElementById("hud-percent");
const heroLeft = document.getElementById("hero-split-left");
const heroRight = document.getElementById("hero-split-right");
const heroFig = document.getElementById("hero-fig-col");
const marqueeTrack = document.getElementById("marquee-track");
const marqueeSkew = document.getElementById("marquee-skew");

const sectionIds = ["home", "about", "experience", "services", "projects", "play", "contact"];
let lastScrollY = window.scrollY;
let marqueeX = 0;
let marqueeSpeed = 0.65;

function updateScrollEffects() {
  const y = window.scrollY;
  const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (y / docHeight) * 100));

  if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;
  if (hudPercent) hudPercent.textContent = `${Math.round(pct)}%`;

  let activeIdx = 0;
  sectionIds.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
      activeIdx = i;
    }
  });
  if (hudSection) hudSection.textContent = `0${activeIdx + 1} / 0${sectionIds.length}`;

  const heroProgress = Math.min(1, Math.max(0, y / window.innerHeight));
  if (heroLeft && heroRight) {
    const splitX = heroProgress * 120;
    const scale = 1 + heroProgress * 0.08;
    heroLeft.style.transform = `translate3d(${-splitX}px, ${y * 0.08}px, 0) scale(${scale})`;
    heroRight.style.transform = `translate3d(${splitX}px, ${y * 0.08}px, 0) scale(${scale})`;
  }
  if (heroFig) {
    const figScale = 1 - heroProgress * 0.06;
    const figOpacity = Math.max(0.22, 1 - heroProgress * 0.8);
    heroFig.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(${figScale}) rotate(${heroProgress * -2}deg)`;
    heroFig.style.opacity = figOpacity;
  }

  const delta = y - lastScrollY;
  lastScrollY = y;
  const clampedSkew = Math.max(-6, Math.min(6, delta * 0.14));
  if (marqueeSkew) {
    marqueeSkew.style.transform = `skewX(${clampedSkew}deg)`;
  }
  marqueeSpeed = Math.min(6, Math.max(0.65, 0.65 + Math.abs(delta) * 0.12));
}

function animateMarquee() {
  if (marqueeTrack) {
    marqueeX -= marqueeSpeed;
    const halfWidth = marqueeTrack.scrollWidth / 2;
    if (halfWidth > 0 && Math.abs(marqueeX) >= halfWidth) {
      marqueeX = 0;
    }
    marqueeTrack.style.transform = `translate3d(${marqueeX}px, 0, 0)`;
    marqueeSpeed += (0.65 - marqueeSpeed) * 0.06;
  }
  requestAnimationFrame(animateMarquee);
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();
animateMarquee();

// Animated Number Counters on Scroll
const counterObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      const duration = 1200;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  },
  { threshold: 0.45 }
);
document.querySelectorAll(".stat-counter").forEach((el) => counterObserver.observe(el));

// 3D Magnetic Tilt + Cursor Spotlight on Project Cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    const rx = (y / rect.height - 0.5) * -8;
    const ry = (x / rect.width - 0.5) * 8;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});
