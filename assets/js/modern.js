(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Project Case Study Data (sourced from Litesh Dheer's live portfolio)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "careerwill",
      title: "Careerwill",
      category: "Web Platforms",
      filter: "web",
      url: "https://careerwill.com/",
      domain: "careerwill.com",
      image: "assets/img/optimized/careerwill.webp",
      role: "Frontend Developer (Angular)",
      company: "AKS Interactive Pvt Ltd",
      stack: ["Angular", "TypeScript", "RxJS", "HTML5", "CSS3", "REST APIs"],
      summary:
        "Large-scale Indian EdTech platform connecting students with live classes, test series, and exam preparation across SSC, UPSC, Defence, Railway, and Banking.",
      highlights: [
        "Built modular Angular features and reusable UI components for course discovery and exam category navigation.",
        "Implemented responsive layouts across desktop, tablet, and mobile viewports for high student traffic.",
        "Integrated REST APIs for dynamic listings while keeping page interactions fast and reliable.",
        "Converted Figma/PSD designs into clean, maintainable, cross-browser HTML5 and CSS3 templates."
      ]
    },
    {
      id: "gluedin",
      title: "GluedIn Console",
      category: "SaaS Apps",
      filter: "saas",
      url: "https://console.gluedin.io/login",
      domain: "console.gluedin.io",
      image: "assets/img/optimized/gluedin.webp",
      role: "Frontend Developer (React & Angular)",
      company: "Plus Saw India Pvt Ltd",
      stack: ["React", "Angular", "TypeScript", "Context API", "REST APIs"],
      summary:
        "Enterprise SaaS console powering shoppable short-video feeds, engagement widgets, and creator management for digital commerce brands.",
      highlights: [
        "Engineered reusable React and Angular UI modules powering the GluedIn console experience.",
        "Managed application state cleanly using React Hooks, Context API, and structured Angular services.",
        "Improved authentication and interactive workflow polish across browsers and screen sizes.",
        "Collaborated closely through Git/Bitbucket pull requests and peer code reviews."
      ]
    },
    {
      id: "happilytrade",
      title: "Happily Trade",
      category: "Web Platforms",
      filter: "web",
      url: "https://www.happilytrade.com/",
      domain: "happilytrade.com",
      image: "assets/img/optimized/happilytrade.webp",
      role: "Frontend Developer",
      company: "Web Platform Delivery",
      stack: ["React", "JavaScript (ES6+)", "REST APIs", "Bootstrap", "CSS3"],
      summary:
        "B2B global export-import intelligence platform enabling businesses to search verified shipment records, HS codes, and trade partner trends.",
      highlights: [
        "Delivered a crisp, conversion-focused search experience supporting HS code, product, and company lookup.",
        "Structured responsive data presentation and client trust sections for 12,000+ B2B visitors.",
        "Optimized front-end assets and interactive form flows to minimize bounce on landing pages.",
        "Ensured accessible contrast, clear hierarchy, and seamless mobile inquiry actions."
      ]
    },
    {
      id: "ugnacab",
      title: "Ugna Cab",
      category: "Web Platforms",
      filter: "web",
      url: "https://www.ugnacab.com/",
      domain: "ugnacab.com",
      image: "assets/img/optimized/ugnacab.webp",
      role: "Frontend Developer",
      company: "Web Platform Delivery",
      stack: ["React", "HTML5", "CSS3", "Responsive UI", "Performance"],
      summary:
        "Point-to-point cab booking and youth travel web platform focused on fast mobile-first ride requests and transparent service discovery.",
      highlights: [
        "Designed an intuitive hero ride-request workflow with prominent phone entry and instant call-to-action.",
        "Built modular service cards highlighting point-to-point rides, vehicle options, and pricing.",
        "Tuned layout responsiveness and load performance for commuters on mobile networks.",
        "Delivered cross-browser UI polish with clean navigation and cookie consent handling."
      ]
    },
    {
      id: "zariiwalaa",
      title: "Zariiwalaa",
      category: "E-Commerce",
      filter: "ecommerce",
      url: "https://www.zariiwalaa.com/",
      domain: "zariiwalaa.com",
      image: "assets/img/optimized/zariiwalaa.webp",
      role: "Frontend & Shopify Developer",
      company: "AKS Interactive Pvt Ltd",
      stack: ["Shopify", "React", "JavaScript", "Liquid", "CSS3"],
      summary:
        "Festive and devotional e-commerce storefront specializing in Poshak, Shringar, and pooja essentials with promotional merchandising and fast catalog browsing.",
      highlights: [
        "Delivered custom Shopify storefront sections backed by React-based theme components.",
        "Built multi-category mega-navigation, announcement ticker bars, search, and wishlist/cart flows.",
        "Crafted vibrant seasonal campaign banners that remain crisp across desktop and mobile screens.",
        "Optimized storefront images and scripts to maintain smooth browsing across large product collections."
      ]
    },
    {
      id: "otrmobile",
      title: "OTR Mobile",
      category: "E-Commerce",
      filter: "ecommerce",
      url: "https://www.otrmobile.com/",
      domain: "otrmobile.com",
      image: "assets/img/optimized/otrmobile.webp",
      role: "Frontend Developer",
      company: "Web Storefront Delivery",
      stack: ["React", "Shopify", "JavaScript (ES6+)", "CSS3", "UX Optimization"],
      summary:
        "Mobile WiFi and on-the-go connectivity storefront tailored for RV travelers, van lifers, and truckers across North America.",
      highlights: [
        "Crafted high-impact editorial hero storytelling with clear primary shopping CTA and live support access.",
        "Structured clean header navigation covering Shop, Account, Support, and Cart flows.",
        "Ensured responsive media framing and legible typography over full-bleed lifestyle photography.",
        "Focused on fast page transitions and frictionless mobile checkout entry points."
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Experience & Education Data
     ------------------------------------------------------------------------ */
  const EXPERIENCES = [
    {
      id: "techmahindra",
      company: "Tech Mahindra Limited",
      meta: "Jan 2026 – Present",
      role: "Senior Software Engineer — Frontend Development",
      period: "Jan 2026 – Present · Noida, India",
      type: "work",
      highlights: [
        "Developing an interconnected suite of enterprise agricultural web applications for client McCain Foods Limited.",
        "Farm Link: Capturing and visualizing regional averages, landscape metrics, field analytics, and operational farm data.",
        "Regen Ag Survey (PWA): Progressive Web App supporting online and offline grower surveys with multi-language localization (i18n) and structured multi-tab data-capture workflows.",
        "EIQ & STIR Calculator: Standalone web calculator supporting Environmental Impact Quotient (EIQ) and Soil Tillage Intensity Rating (STIR) assessments.",
        "Grower Portal: Executive reporting dashboard presenting aggregated grower metrics and regional trends to directors and leadership stakeholders.",
        "AI-Assisted Engineering: Using Cursor, GitHub Copilot, and Claude Code to accelerate feature development, refactoring, debugging, and test scaffolding while maintaining clean production architecture."
      ],
      tags: ["Angular", "React", "TypeScript", "PWA", "Offline-First", "i18n", "Cursor", "GitHub Copilot", "Claude Code"]
    },
    {
      id: "sutherland",
      company: "Sutherland Global Services",
      meta: "Dec 2023 – Oct 2025",
      role: "Frontend Developer — Angular & React",
      period: "Dec 2023 – Oct 2025 · 1 yr 11 mos",
      type: "work",
      highlights: [
        "Developed and maintained enterprise-scale Angular and ReactJS applications for e-commerce and client-facing platforms with modular architecture.",
        "Improved application load time by 30% using lazy loading, code splitting, bundling, and smart caching techniques.",
        "Implemented unit and end-to-end testing with Jest, Cypress, Jasmine, and Karma, achieving 95% test coverage across browsers.",
        "Integrated RESTful APIs and GraphQL services while managing predictable state with Redux, RxJS, and NgRx.",
        "Refactored legacy components into modern functional components in Agile sprints and mentored junior developers on best practices."
      ],
      tags: ["Angular", "React", "TypeScript", "Redux / NgRx", "GraphQL", "Jest / Cypress"]
    },
    {
      id: "plussaw",
      company: "Plus Saw India Pvt Ltd",
      meta: "Apr 2023 – Oct 2023",
      role: "Frontend Developer — React & Angular UI Components",
      period: "Apr 2023 – Oct 2023 · 7 mos",
      type: "work",
      highlights: [
        "Built mobile-first, reusable ReactJS and Angular UI modules for live SaaS products including console.gluedin.io, reducing UI-related issues by ~20%.",
        "Implemented predictable state management with Redux, React Hooks, and Context API, lowering state-related defects by ~20%.",
        "Integrated third-party libraries and backend APIs into Angular dashboards while resolving cross-browser compatibility issues.",
        "Collaborated through sprint planning, retrospectives, Git/Bitbucket workflows, and peer code reviews."
      ],
      tags: ["React Hooks", "Redux", "Context API", "Angular", "CSS3", "Bitbucket"]
    },
    {
      id: "aks",
      company: "AKS Interactive Pvt Ltd",
      meta: "Aug 2021 – Mar 2023",
      role: "Frontend Developer — Angular, React & Shopify",
      period: "Aug 2021 – Mar 2023 · 1 yr 8 mos",
      type: "work",
      highlights: [
        "Built Angular features and component-driven prototypes for high-traffic platforms including careerwill.com, reducing initial dev time by ~20%.",
        "Delivered responsive ReactJS and Shopify storefronts (zariiwalaa.com, happinesswithin.ca) using custom React-based theme components.",
        "Translated Figma and PSD designs into clean, responsive HTML5, CSS3, and Bootstrap code with API integration and performance tuning.",
        "Managed version control and CI workflows using Git and GitLab."
      ],
      tags: ["Angular", "React", "Shopify", "WordPress", "Bootstrap", "GitLab"]
    },
    {
      id: "ncr",
      company: "NCR Services",
      meta: "Feb 2020 – Jul 2021",
      role: "Web Developer",
      period: "Feb 2020 – Jul 2021 · 1 yr 6 mos",
      type: "work",
      highlights: [
        "Built interactive, responsive landing pages for multiple client businesses using HTML5, CSS3, JavaScript, and Bootstrap.",
        "Maintained cross-browser consistency and followed frontend best practices during peer code reviews.",
        "Applied modern web design patterns to improve layout usability and visual clarity across client sites."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive UI"]
    },
    {
      id: "education",
      company: "Education",
      meta: "MBA & B.Com",
      role: "Academic Background",
      period: "2010 – 2017",
      type: "edu",
      items: [
        {
          degree: "Master of Business Administration (MBA)",
          school: "Sikkim Manipal University · 2014 – 2017",
          note: "Combines business strategy, product thinking, and stakeholder communication with hands-on frontend engineering."
        },
        {
          degree: "Bachelor of Commerce (B.Com)",
          school: "Delhi University · 2010 – 2014",
          note: "Strong analytical foundation supporting structured problem solving, e-commerce workflows, and SaaS product logic."
        }
      ],
      tags: ["Product Thinking", "Business Strategy", "Agile Collaboration"]
    }
  ];

  /* ------------------------------------------------------------------------
     Interactive Hero Code Snippets
     ------------------------------------------------------------------------ */
  const CODE_SNIPPETS = {
    react: {
      lang: "TSX · React 18",
      html: `<span class="tok-kw">export function</span> <span class="tok-fn">useProjectFilter</span>(items: <span class="tok-type">Project[]</span>) {
  <span class="tok-kw">const</span> [tab, setTab] = <span class="tok-fn">useState</span>(<span class="tok-str">'all'</span>);
  <span class="tok-kw">const</span> visible = <span class="tok-fn">useMemo</span>(
    () =&gt; tab === <span class="tok-str">'all'</span> ? items : items.<span class="tok-fn">filter</span>(p =&gt; p.type === tab),
    [items, tab]
  );
  <span class="tok-kw">return</span> { tab, setTab, visible };
}`
    },
    angular: {
      lang: "TS · Angular + RxJS",
      html: `<span class="tok-kw">@Component</span>({ selector: <span class="tok-str">'app-portfolio'</span>, standalone: <span class="tok-kw">true</span> })
<span class="tok-kw">export class</span> <span class="tok-type">PortfolioComponent</span> {
  readonly filter = <span class="tok-fn">signal</span>(<span class="tok-str">'all'</span>);
  readonly projects$ = <span class="tok-fn">toObservable</span>(<span class="tok-kw">this</span>.filter).<span class="tok-fn">pipe</span>(
    <span class="tok-fn">switchMap</span>(key =&gt; <span class="tok-kw">this</span>.api.<span class="tok-fn">listProjects</span>(key)),
    <span class="tok-fn">shareReplay</span>(1)
  );
}`
    }
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  let toastTimer;
  const showToast = (msg) => {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`${label} copied to clipboard`);
      } catch {
        showToast(`Copy manually: ${text}`);
      }
      document.body.removeChild(ta);
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (Light Editorial Default + Smooth Dark Mode)
     ------------------------------------------------------------------------ */
  const initTheme = () => {
    const saved = localStorage.getItem("ld-theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    const toggle = $("#themeToggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("ld-theme", next);
      showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
    });
  };

  /* ------------------------------------------------------------------------
     Scroll Progress, Header Elevation & Active Nav Tracking
     ------------------------------------------------------------------------ */
  const initScrollChrome = () => {
    const header = $("#siteHeader");
    const progress = $("#scrollProgress");
    const navLinks = $$('.nav-links a[href^="#"], .mobile-nav a[href^="#"]');
    const sections = $$("main section[id]");

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        progress.style.width = `${pct}%`;
      }

      let currentId = "";
      for (const sec of sections) {
        if (y + 180 >= sec.offsetTop) currentId = sec.id;
      }
      for (const link of navLinks) {
        const match = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", match);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const initMobileNav = () => {
    const toggle = $("#menuToggle");
    const drawer = $("#mobileNav");
    if (!toggle || !drawer) return;

    const close = () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", drawer).forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  };

  /* ------------------------------------------------------------------------
     Live IST Clock (New Delhi)
     ------------------------------------------------------------------------ */
  const initClock = () => {
    const el = $("#istClock");
    if (!el) return;
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        });
        el.textContent = `DEL · ${fmt.format(new Date()).toUpperCase()} IST`;
      } catch {
        el.textContent = "New Delhi, IN";
      }
    };
    update();
    setInterval(update, 30000);
  };

  /* ------------------------------------------------------------------------
     Hero Code Preview Switcher
     ------------------------------------------------------------------------ */
  const initCodePeek = () => {
    const tabs = $$(".code-tab");
    const pre = $("#codePeekContent");
    const lang = $("#codePeekLang");
    if (!tabs.length || !pre || !lang) return;

    const render = (key) => {
      const snippet = CODE_SNIPPETS[key];
      if (!snippet) return;
      pre.innerHTML = snippet.html;
      lang.textContent = snippet.lang;
      tabs.forEach((t) => {
        const active = t.dataset.lang === key;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
    };

    tabs.forEach((t) => t.addEventListener("click", () => render(t.dataset.lang)));
    render("react");
  };

  /* ------------------------------------------------------------------------
     Impact Counter Animation
     ------------------------------------------------------------------------ */
  const initCounters = () => {
    const items = $$("[data-count]");
    if (!items.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || "";
      if (reduced) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 900;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(eased * target)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    items.forEach((el) => obs.observe(el));
  };

  /* ------------------------------------------------------------------------
     Portfolio Filtering & Case Study Modal
     ------------------------------------------------------------------------ */
  let activeProjectIndex = 0;

  const openModal = (projectId) => {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    activeProjectIndex = idx;
    renderModal(PROJECTS[idx]);
    const backdrop = $("#caseStudyModal");
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalClose")?.focus();
  };

  const closeModal = () => {
    const backdrop = $("#caseStudyModal");
    if (!backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const renderModal = (p) => {
    $("#modalImage").src = p.image;
    $("#modalImage").alt = `${p.title} web application preview`;
    $("#modalCategory").textContent = p.category;
    $("#modalTitle").textContent = p.title;
    $("#modalDesc").textContent = p.summary;
    $("#modalRole").textContent = p.role;
    $("#modalCompany").textContent = p.company;
    $("#modalDomain").textContent = p.domain;
    $("#modalLiveLink").href = p.url;
    $("#modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    $("#modalTags").innerHTML = p.stack.map((t) => `<span class="tag">${t}</span>`).join("");
    $("#modalCounter").textContent = `${activeProjectIndex + 1} / ${PROJECTS.length}`;
    const dialog = $(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;
  };

  const initPortfolio = () => {
    const filterBtns = $$("#portfolioFilters .filter-btn");
    const cards = $$(".project-card");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        cards.forEach((card) => {
          const show = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });

    $$("[data-open-project]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(el.dataset.openProject);
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(el.dataset.openProject);
        }
      });
    });

    $("#modalClose")?.addEventListener("click", closeModal);
    $("#caseStudyModal")?.addEventListener("click", (e) => {
      if (e.target.id === "caseStudyModal") closeModal();
    });

    $("#modalPrev")?.addEventListener("click", () => {
      activeProjectIndex = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      renderModal(PROJECTS[activeProjectIndex]);
    });
    $("#modalNext")?.addEventListener("click", () => {
      activeProjectIndex = (activeProjectIndex + 1) % PROJECTS.length;
      renderModal(PROJECTS[activeProjectIndex]);
    });

    document.addEventListener("keydown", (e) => {
      const open = $("#caseStudyModal")?.classList.contains("open");
      if (!open) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") {
        activeProjectIndex = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
        renderModal(PROJECTS[activeProjectIndex]);
      }
      if (e.key === "ArrowRight") {
        activeProjectIndex = (activeProjectIndex + 1) % PROJECTS.length;
        renderModal(PROJECTS[activeProjectIndex]);
      }
    });
  };

  /* ------------------------------------------------------------------------
     Interactive Experience Explorer
     ------------------------------------------------------------------------ */
  const initExperience = () => {
    const tabsWrap = $("#expTabs");
    const panel = $("#expPanel");
    if (!tabsWrap || !panel) return;

    const renderPanel = (id) => {
      const exp = EXPERIENCES.find((e) => e.id === id);
      if (!exp) return;

      $$(".exp-tab", tabsWrap).forEach((t) => {
        const active = t.dataset.exp === id;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      const bodyHtml =
        exp.type === "edu"
          ? exp.items
              .map(
                (item) => `
              <div class="exp-edu-card">
                <h4>${item.degree}</h4>
                <p><strong>${item.school}</strong></p>
                <p style="margin-top:6px;">${item.note}</p>
              </div>`
              )
              .join("")
          : `<ul class="exp-highlights">
              ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>`;

      panel.innerHTML = `
        <div class="exp-panel-inner">
          <div class="exp-panel-head">
            <div>
              <h3 class="exp-role">${exp.role}</h3>
              <div class="exp-company">${exp.company}</div>
            </div>
            <span class="exp-period">${exp.period}</span>
          </div>
          ${bodyHtml}
          <div class="tag-list" style="margin-bottom:0; margin-top:20px;">
            ${exp.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      `;
    };

    tabsWrap.innerHTML = EXPERIENCES.map(
      (e, i) => `
        <button class="exp-tab${i === 0 ? " active" : ""}" role="tab" aria-selected="${i === 0}" data-exp="${e.id}" type="button">
          <div class="exp-tab-company">${e.company}</div>
          <div class="exp-tab-meta">${e.meta}</div>
        </button>`
    ).join("");

    $$(".exp-tab", tabsWrap).forEach((btn) => {
      btn.addEventListener("click", () => renderPanel(btn.dataset.exp));
    });

    renderPanel(EXPERIENCES[0].id);
  };

  /* ------------------------------------------------------------------------
     Skills Filter, Bar Animations & React vs Angular Switcher
     ------------------------------------------------------------------------ */
  const initSkills = () => {
    const filterBtns = $$("#skillFilters .filter-btn");
    const cards = $$(".skill-card");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        cards.forEach((card) => {
          const show = filter === "all" || card.dataset.group === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });

    const fills = $$(".skill-fill");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.width = `${el.dataset.level}%`;
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );
    fills.forEach((f) => obs.observe(f));

    // Architecture focus switcher
    const archBtns = $$("#archToggle .filter-btn");
    const reactCol = $("#archReact");
    const angularCol = $("#archAngular");
    archBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.arch;
        archBtns.forEach((b) => b.classList.toggle("active", b === btn));
        reactCol?.classList.toggle("focused", mode === "react");
        angularCol?.classList.toggle("focused", mode === "angular");
      });
    });
  };

  /* ------------------------------------------------------------------------
     Service Inquiry Pre-fill
     ------------------------------------------------------------------------ */
  const initServiceLinks = () => {
    $$("[data-service-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subjectInput = $("#contactSubject");
        if (subjectInput) {
          subjectInput.value = btn.dataset.serviceSubject;
        }
        $("#contact")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => $("#contactMessage")?.focus(), 600);
      });
    });
  };

  /* ------------------------------------------------------------------------
     Copy Buttons & Static-Friendly Contact Form
     ------------------------------------------------------------------------ */
  const initContact = () => {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy, btn.dataset.copyLabel || "Text");
      });
    });

    const form = $("#contactForm");
    const status = $("#formStatus");
    const copyMsgBtn = $("#copyMessageBtn");
    if (!form || !status) return;

    const buildBody = () => {
      const name = $("#contactName").value.trim();
      const email = $("#contactEmail").value.trim();
      const subject = $("#contactSubject").value.trim();
      const message = $("#contactMessage").value.trim();
      return {
        name,
        email,
        subject: subject || "Portfolio Inquiry",
        message,
        formatted: `Hi Litesh,\n\n${message}\n\n— ${name}\nReply to: ${email}`
      };
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = buildBody();
      const mailto = `mailto:vinny.litesh@gmail.com?subject=${encodeURIComponent(
        data.subject
      )}&body=${encodeURIComponent(data.formatted)}`;
      window.location.href = mailto;
      status.className = "form-status visible success";
      status.textContent =
        "Opening your email client with your message ready to send to vinny.litesh@gmail.com. No email app? Use 'Copy Message' below.";
      showToast("Email draft ready!");
    });

    copyMsgBtn?.addEventListener("click", () => {
      const data = buildBody();
      if (!data.message && !data.name) {
        showToast("Please write a short message first");
        return;
      }
      copyText(
        `To: vinny.litesh@gmail.com\nSubject: ${data.subject}\n\n${data.formatted}`,
        "Inquiry message"
      );
    });
  };

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const initReveal = () => {
    const els = $$(".reveal");
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  };

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initScrollChrome();
    initMobileNav();
    initClock();
    initCodePeek();
    initCounters();
    initPortfolio();
    initExperience();
    initSkills();
    initServiceLinks();
    initContact();
    initReveal();

    $("#backToTop")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const yearEl = $("#currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();
