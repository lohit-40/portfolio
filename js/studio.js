(function () {
  "use strict";

  const hasGSAP = typeof gsap !== "undefined";
  if (hasGSAP) {
    const plugins = [
      typeof SplitText !== "undefined" ? SplitText : null,
      typeof ScrollTrigger !== "undefined" ? ScrollTrigger : null,
      typeof DrawSVGPlugin !== "undefined" ? DrawSVGPlugin : null,
      typeof CustomEase !== "undefined" ? CustomEase : null,
    ].filter(Boolean);
    if (plugins.length) gsap.registerPlugin(...plugins);
  }

  const isCasePage = () => document.body.classList.contains("case-page-body");
  const getScroller = () => (isCasePage() ? window : document.querySelector(".page") || window);

  window.onTwo26Ready = function (cb) {
    if (typeof cb !== "function") return;
    if (window.__two26LoaderDone) cb();
    else document.addEventListener("two26:loaderComplete", cb, { once: true });
  };

  function notifyLoaderComplete() {
    if (window.__two26LoaderDone) return;
    window.__two26LoaderDone = true;
    document.body.setAttribute("data-two26-loader-done", "true");
    document.dispatchEvent(new CustomEvent("two26:loaderComplete"));
  }

  function showToast(msg) {
    let toast = document.querySelector(".copy-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "copy-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  /* 1. FULL-PAGE SVG RIBBON LOADER */
  function initLoader() {
    const loader = document.querySelector(".loader");
    if (!loader) {
      notifyLoaderComplete();
      return;
    }

    // Track internal navigation so switching pages skips the intro loader
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (
        href &&
        !href.startsWith("#") &&
        !href.startsWith("mailto:") &&
        link.target !== "_blank" &&
        link.origin === window.location.origin
      ) {
        sessionStorage.setItem("two26_navigated", "true");
      }
    });

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navEntry = performance.getEntriesByType("navigation")[0];
    const isReload = navEntry && navEntry.type === "reload";
    const wasNavigated = sessionStorage.getItem("two26_navigated") === "true";

    if (!hasGSAP || prefersReduced || (wasNavigated && !isReload)) {
      sessionStorage.removeItem("two26_navigated");
      loader.style.display = "none";
      loader.style.pointerEvents = "none";
      notifyLoaderComplete();
      return;
    }

    sessionStorage.removeItem("two26_navigated");
    const hasDraw = typeof DrawSVGPlugin !== "undefined";
    const bgPaths = Array.from(loader.querySelectorAll(".svg-bg-stroke path"));
    const pathOrangeBg = bgPaths[0] || null;
    const pathPinkBg = bgPaths[1] || null;
    const logoSvg = loader.querySelector(".two26-logo-svg");

    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    bgPaths.forEach((p) => {
      p.style.strokeLinecap = "round";
      if (hasDraw) {
        gsap.set(p, { x: 0, y: 0, drawSVG: "0% 100%", strokeWidth: 3000 });
      } else {
        const len = p.getTotalLength ? p.getTotalLength() : 3000;
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = 0;
        gsap.set(p, { x: 0, y: 0, strokeWidth: 3000 });
      }
    });

    const master = gsap.timeline({
      onComplete: () => {
        loader.style.display = "none";
        loader.style.pointerEvents = "none";
        document.body.style.overflow = origOverflow;
        notifyLoaderComplete();
      },
    });

    if (logoSvg) {
      const ribbon = logoSvg.querySelector(".loader-ribbon");
      const glyphs = Array.from(logoSvg.querySelectorAll("[data-loader-glyph]"));
      if (ribbon) {
        ribbon.style.strokeLinecap = "round";
        ribbon.style.strokeLinejoin = "round";
        if (hasDraw) gsap.set(ribbon, { drawSVG: "0% 0%", strokeWidth: 0 });
        else {
          const len = ribbon.getTotalLength ? ribbon.getTotalLength() : 2400;
          ribbon.style.strokeDasharray = `${len * 0.14} ${len}`;
          ribbon.style.strokeDashoffset = len;
          gsap.set(ribbon, { strokeWidth: 0 });
        }
      }
      glyphs.forEach((g) => {
        const bbox = g.getBBox();
        gsap.set(g, {
          scale: 0,
          rotation: gsap.utils.random(-20, 20),
          svgOrigin: `${bbox.x + bbox.width / 2} ${bbox.y + bbox.height / 2}`,
        });
      });

      logoSvg.style.visibility = "visible";
      const logoContainer = loader.querySelector(".logo-animation");
      if (logoContainer) logoContainer.style.visibility = "visible";

      if (ribbon) {
        master.to(ribbon, { strokeWidth: 18, duration: 0.45, ease: "power2.in" }, 0.1);
        if (hasDraw) {
          master
            .to(ribbon, { drawSVG: "0% 18%", duration: 0.5, ease: "power2.inOut" }, 0.1)
            .to(ribbon, { drawSVG: "82% 100%", duration: 0.65, ease: "none" }, 0.6)
            .to(ribbon, { drawSVG: "100% 100%", strokeWidth: 0, duration: 0.35, ease: "power2.out" }, 1.25);
        } else {
          master.to(ribbon, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, 0.1);
        }
      }

      if (glyphs.length) {
        master.to(
          glyphs,
          {
            scale: 1,
            rotation: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "back.out(2.2)",
          },
          0.45
        );
      }
    }

    // Curtain Exit: shrink strokes & sweep out
    const exitTime = 1.45;
    if (logoSvg) {
      master.to(logoSvg, { opacity: 0, scale: 0.92, duration: 0.35, ease: "power2.in" }, exitTime);
    }
    if (pathPinkBg) {
      master.to(
        pathPinkBg,
        hasDraw
          ? { drawSVG: "100% 100%", strokeWidth: 1000, duration: 0.7, ease: "power3.inOut" }
          : { opacity: 0, duration: 0.55, ease: "power2.inOut" },
        exitTime + 0.05
      );
    }
    if (pathOrangeBg) {
      master.to(
        pathOrangeBg,
        hasDraw
          ? { drawSVG: "0% 0%", strokeWidth: 1000, duration: 0.75, ease: "power3.inOut" }
          : { opacity: 0, duration: 0.6, ease: "power2.inOut" },
        exitTime + 0.15
      );
    }

    // Safety timeout in case anything stalls
    setTimeout(() => {
      if (!window.__two26LoaderDone) {
        loader.style.display = "none";
        document.body.style.overflow = origOverflow;
        notifyLoaderComplete();
      }
    }, 4500);
  }

  /* 2. LENIS SMOOTH SCROLL + SCROLLTRIGGER PROXY */
  function initLenis() {
    if (typeof Lenis === "undefined") return;
    if (window.lenis) return;

    const isTouch = matchMedia("(pointer: coarse)").matches;
    const wrapper = document.querySelector(".page");

    if (isCasePage() || !wrapper) {
      const lenis = new Lenis({
        duration: isTouch ? 1.0 : 1.4,
        wheelMultiplier: 0.85,
        smoothWheel: true,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      window.lenis = lenis;
      if (hasGSAP && typeof ScrollTrigger !== "undefined") {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
      return;
    }

    const content = wrapper.children.length > 1 ? wrapper : wrapper.firstElementChild || wrapper;
    const updateVh = () => {
      document.documentElement.style.setProperty("--vh", window.innerHeight * 0.01 + "px");
      wrapper.style.height = window.innerHeight + "px";
      if (window.lenis) window.lenis.resize();
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    };
    updateVh();
    window.addEventListener("resize", updateVh);

    const lenis = new Lenis({
      wrapper,
      content,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      duration: isTouch ? 1.1 : 1.6,
      wheelMultiplier: 0.9,
      touchMultiplier: isTouch ? 1.6 : 2.4,
      syncTouch: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    window.lenis = lenis;

    if (hasGSAP && typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
      ScrollTrigger.scrollerProxy(wrapper, {
        scrollTop(val) {
          if (arguments.length) lenis.scrollTo(val, { immediate: true });
          return lenis.scroll;
        },
        getBoundingClientRect() {
          return { top: 0, left: 0, width: wrapper.clientWidth || window.innerWidth, height: wrapper.clientHeight || window.innerHeight };
        },
        pinType: "transform",
      });
      ScrollTrigger.defaults({ scroller: wrapper });
      ScrollTrigger.addEventListener("refresh", () => lenis.resize());
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("load", () => {
        updateVh();
        ScrollTrigger.refresh();
      });
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* 3. MAGNETIC LAYERED HEADINGS */
  function initMagneticHeadings() {
    if (!hasGSAP) return;
    document.querySelectorAll(".section-heading-wrapper").forEach((hw) => {
      const primary = hw.querySelector(".section-heading:not(.orange)");
      if (!primary) return;

      // Auto-clone orange shadow heading behind primary if not already present
      let orange = hw.querySelector(".section-heading.orange");
      if (!orange) {
        orange = primary.cloneNode(true);
        orange.classList.add("orange");
        orange.setAttribute("aria-hidden", "true");
        hw.appendChild(orange);
      }

      hw.style.position = "relative";
      primary.style.position = "relative";
      primary.style.zIndex = "2";
      primary.style.pointerEvents = "none";

      Object.assign(orange.style, {
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        zIndex: "1",
        pointerEvents: "none",
        margin: "0",
        color: "#ff5400",
        willChange: "transform",
      });

      const zone = hw.closest(".section-projects-header") || hw.parentElement || hw;
      zone.addEventListener("pointermove", (e) => {
        const rect = hw.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        const maxR = Math.max(rect.width, rect.height) / 2 || 100;
        const intensity = Math.min(1, Math.max(0.25, dist / maxR));
        const angle = Math.atan2(dy, dx);
        gsap.to(orange, {
          x: Math.cos(angle) * intensity * 4,
          y: Math.sin(angle) * intensity * 4,
          duration: 0.2,
          ease: "power1.out",
          overwrite: "auto",
        });
      }, { passive: true });

      zone.addEventListener("pointerleave", () => {
        gsap.to(orange, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1.1, 0.4)", overwrite: "auto" });
      });
    });
  }

  /* 4. NAVBAR HOVER DRAW + MOBILE MENU + CLOCK */
  function initNavbar() {
    // Live IST time in navbar
    const timingEl = document.querySelector(".navbar-timing");
    if (timingEl) {
      const updateClock = () => {
        try {
          const ist = new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date());
          timingEl.textContent = `IST ${ist} · Open`;
        } catch {
          timingEl.textContent = "IST · Open";
        }
      };
      updateClock();
      setInterval(updateClock, 30000);
    }

    if (!hasGSAP) return;
    const hasDraw = typeof DrawSVGPlugin !== "undefined";

    document.querySelectorAll(".navbar-link-btn").forEach((btn) => {
      btn.querySelectorAll("svg").forEach((svg) => {
        svg.style.overflow = "visible";
        svg.style.width = "100%";
        svg.style.height = "100%";
      });
      const paths = btn.querySelectorAll(".stroke-fill path, .stroke-fill-code path");
      const sf = btn.querySelector(".stroke-fill");
      if (sf) sf.style.pointerEvents = "none";

      paths.forEach((path) => {
        path.style.strokeLinecap = "round";
        path.style.strokeLinejoin = "round";
        const targetW = parseFloat(path.getAttribute("stroke-width")) || 24;
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power1.inOut" } });

        if (hasDraw) {
          gsap.set(path, { drawSVG: "0%", strokeWidth: 0 });
          tl.to(path, { drawSVG: "100%", strokeWidth: targetW, duration: 0.45 });
        } else {
          const len = path.getTotalLength ? path.getTotalLength() : 200;
          path.style.strokeDasharray = len;
          path.style.strokeDashoffset = len;
          gsap.set(path, { strokeWidth: 0 });
          tl.to(path, { strokeDashoffset: 0, strokeWidth: targetW, duration: 0.45 });
        }

        btn.addEventListener("mouseenter", () => tl.timeScale(1).play());
        btn.addEventListener("mouseleave", () => tl.timeScale(1.4).reverse());
      });
    });

    // Mobile hamburger menu
    const hamNavbar = document.querySelector(".ham-navbar");
    const toggleBtns = Array.from(document.querySelectorAll(".two26-nav-toggle-btn"));
    if (!hamNavbar || !toggleBtns.length) return;

    let isOpen = false;
    const hamLinks = Array.from(hamNavbar.querySelectorAll(".hamburger-links > *"));
    const closeMenu = () => {
      isOpen = false;
      gsap.to(hamNavbar, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          hamNavbar.classList.remove("is-open");
          hamNavbar.style.display = "none";
        },
      });
    };

    toggleBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (!isOpen) {
          isOpen = true;
          hamNavbar.style.display = "block";
          hamNavbar.classList.add("is-open");
          gsap.fromTo(hamNavbar, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
          if (hamLinks.length) {
            gsap.fromTo(hamLinks, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: "back.out(1.6)" });
          }
        } else {
          closeMenu();
        }
      });
    });

    hamNavbar.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (isOpen) closeMenu();
      });
    });
  }

  /* 5. CTA BUTTONS & PROJECT BTN */
  function initCTAButtons() {
    if (!hasGSAP) return;
    document.querySelectorAll(".cta-btn, .project-btn").forEach((btn) => {
      const text = btn.querySelector(".cta-text");
      const arrow = btn.querySelector(".cta-btn-arrow, .svg-arrow-cta");
      const fillHover = btn.querySelector(".cta-btn-fill-hover");
      let arrowLoop = null;

      btn.addEventListener("mouseenter", () => {
        if (fillHover) gsap.to(fillHover, { scale: 12, duration: 0.45, ease: "power2.out", overwrite: "auto" });
        if (text) gsap.to(text, { color: "#ffffff", duration: 0.25, overwrite: "auto" });
        if (arrow) {
          gsap.set(arrow, { transformOrigin: "center center" });
          gsap.to(arrow, { color: "#ffffff", duration: 0.25 });
          if (arrowLoop) arrowLoop.kill();
          arrowLoop = gsap.timeline({ repeat: -1 })
            .to(arrow, { rotation: 45, duration: 0.35, ease: "power2.out" })
            .to(arrow, { rotation: 0, duration: 0.5, ease: "elastic.out(1.2, 0.4)" });
        }
      });

      btn.addEventListener("mouseleave", () => {
        if (arrowLoop) { arrowLoop.kill(); arrowLoop = null; }
        if (fillHover) gsap.to(fillHover, { scale: 1, duration: 0.38, ease: "power2.inOut", overwrite: "auto" });
        if (text) gsap.to(text, { color: "", duration: 0.25, overwrite: "auto" });
        if (arrow) gsap.to(arrow, { rotation: 0, color: "", duration: 0.35, ease: "power2.out", overwrite: "auto" });
      });
    });
  }

  /* 6. CONTACT DRAWER (.contact-page) */
  function initContactDrawer() {
    const contactPage = document.querySelector(".contact-page");
    if (!contactPage) return;

    const openers = document.querySelectorAll("[data-open-contact], .navbar-right .cta-btn, .footer .cta-btn, .ham-cta .cta-btn, .section-what-we-do .cta-btn");
    const closeBtns = contactPage.querySelectorAll(".close-btn");
    const tPath = contactPage.querySelector(".svg-tcontact path");
    const contentEls = contactPage.querySelectorAll(".contact-heading, .contact-para, .contact-email-wrap, .contact-social, .contact-img-wrap");
    const hasDraw = typeof DrawSVGPlugin !== "undefined";

    let isOpen = false;
    let isBusy = false;

    const openDrawer = (e) => {
      if (e) e.preventDefault();
      if (isOpen || isBusy) return;
      isBusy = true;
      isOpen = true;

      // Close mobile menu if open
      const ham = document.querySelector(".ham-navbar.is-open");
      if (ham) {
        ham.classList.remove("is-open");
        ham.style.display = "none";
      }

      contactPage.classList.add("is-active");
      if (!hasGSAP) {
        isBusy = false;
        return;
      }

      const tl = gsap.timeline({ onComplete: () => { isBusy = false; } });
      if (tPath) {
        if (hasDraw) {
          gsap.set(tPath, { drawSVG: "0% 0%" });
          tl.to(tPath, { drawSVG: "0% 100%", duration: 0.55, ease: "power2.inOut" }, 0);
        } else {
          tl.fromTo(contactPage, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0);
        }
      }
      tl.fromTo(contactPage, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0);
      tl.fromTo(
        contentEls,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.45, ease: "back.out(1.4)" },
        0.2
      );
    };

    const closeDrawer = (e) => {
      if (e) e.preventDefault();
      if (!isOpen || isBusy) return;
      isBusy = true;

      if (!hasGSAP) {
        contactPage.classList.remove("is-active");
        isOpen = false;
        isBusy = false;
        return;
      }

      gsap.to(contactPage, {
        opacity: 0,
        duration: 0.32,
        ease: "power2.in",
        onComplete: () => {
          contactPage.classList.remove("is-active");
          isOpen = false;
          isBusy = false;
        },
      });
    };

    openers.forEach((btn) => btn.addEventListener("click", openDrawer));
    closeBtns.forEach((btn) => btn.addEventListener("click", closeDrawer));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) closeDrawer();
    });

    // Copy email shortcut
    document.querySelectorAll("[data-copy-email]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const email = el.getAttribute("data-copy-email");
        if (navigator.clipboard && email) {
          navigator.clipboard.writeText(email).then(() => showToast(`Copied ${email}`));
        }
      });
    });
  }

  /* 7. HERO ANIMATION + CURVED RIBBON MARQUEE */
  function initHero() {
    const heroSection = document.querySelector(".section-hero");
    if (!heroSection) return;

    const headings = Array.from(heroSection.querySelectorAll(".hero-text h1, .hero-text .heading"));
    const pills = Array.from(heroSection.querySelectorAll(".hero-pill"));
    const svgPaths = Array.from(heroSection.querySelectorAll(".hero-path-svg-left path, .hero-path-svg-right path"));

    if (!hasGSAP) {
      headings.forEach((h) => (h.style.opacity = "1"));
      pills.forEach((p) => (p.style.opacity = "1"));
      return;
    }

    const hasDraw = typeof DrawSVGPlugin !== "undefined";
    let linesList = [];

    headings.forEach((h) => {
      let lines = [];
      if (typeof SplitText !== "undefined") {
        const split = new SplitText(h, { type: "lines", linesClass: "hero-line" });
        split.lines.forEach((line) => {
          const mask = document.createElement("span");
          mask.className = "hero-line-mask";
          line.parentNode.insertBefore(mask, line);
          mask.appendChild(line);
        });
        lines = split.lines;
      } else {
        h.innerHTML = `<span class="hero-line-mask"><span class="hero-line">${h.textContent.trim()}</span></span>`;
        lines = Array.from(h.querySelectorAll(".hero-line"));
      }
      gsap.set(h, { opacity: 1 });
      gsap.set(lines, { y: "115%", opacity: 0 });
      linesList = linesList.concat(lines);
    });

    if (pills.length) {
      gsap.set(pills, { opacity: 0, scale: 0.4, y: 20, transformOrigin: "center center" });
    }

    const pathData = svgPaths.map((path) => {
      path.style.strokeLinecap = "round";
      path.style.strokeLinejoin = "round";
      const sw = parseFloat(path.getAttribute("stroke-width")) || 30;
      if (hasDraw) {
        gsap.set(path, { drawSVG: "0%", strokeWidth: 0 });
      } else {
        const len = path.getTotalLength ? path.getTotalLength() : 1500;
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        gsap.set(path, { strokeWidth: 0 });
      }
      return { path, sw };
    });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } }).timeScale(0.85);

    if (linesList.length) {
      tl.to(linesList, { y: "0%", opacity: 1, duration: 0.85, stagger: 0.12, ease: "back.out(1.4)" }, 0);
    }

    pills.forEach((pill, i) => {
      const start = 0.25 + i * 0.16;
      const textEl = pill.querySelector(".hero-pill-text");
      if (textEl && !textEl.closest(".hero-pill-text-mask")) {
        const mask = document.createElement("span");
        mask.className = "hero-pill-text-mask";
        textEl.parentNode.insertBefore(mask, textEl);
        mask.appendChild(textEl);
        gsap.set(textEl, { y: "105%", opacity: 0 });
      }
      tl.to(pill, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "back.out(2.5)" }, start);
      if (textEl) {
        tl.to(textEl, { y: "0%", opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, start + 0.12);
      }
    });

    pathData.forEach((item, idx) => {
      const st = 0.45 + idx * 0.15;
      tl.to(
        item.path,
        hasDraw
          ? { drawSVG: "100%", strokeWidth: item.sw, duration: 0.9, ease: "power2.out" }
          : { strokeDashoffset: 0, strokeWidth: item.sw, duration: 0.9, ease: "power2.out" },
        st
      );
    });

    window.onTwo26Ready(() => tl.play());

    // Articulated Hero Walking Character + Cat Parade
    initHeroWalkAnimation();

    // Curved Hero Marquee
    const bgPath = document.querySelector(".hero-marquee-bg");
    const maskPath = document.querySelector(".hero-marquee-mask-path");
    const textPath = document.querySelector(".hero-marquee-tp");
    const textGroup = document.querySelector(".hero-marquee-text-group");
    const unit = document.querySelector(".marquee-unit");
    const marqueeEl = document.querySelector(".hero-marquee");

    if (bgPath && maskPath && textPath) {
      if (hasDraw) gsap.set([bgPath, maskPath], { drawSVG: "100% 100%" });
      const unitLen = unit ? unit.getComputedTextLength() || 1600 : 1600;
      gsap.to(textPath, {
        attr: { startOffset: -unitLen },
        duration: unitLen / 75,
        ease: "none",
        repeat: -1,
      });

      if (hasDraw && typeof ScrollTrigger !== "undefined") {
        gsap.to([bgPath, maskPath], {
          drawSVG: "0% 100%",
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: marqueeEl,
            scroller: getScroller(),
            start: "top 85%",
            once: true,
          },
          onComplete: () => {
            if (textGroup) textGroup.removeAttribute("mask");
          },
        });
      } else if (textGroup) {
        textGroup.removeAttribute("mask");
      }
    }
  }

  /* 7B. HERO WALKING PARADE ANIMATION (Calm Editorial Gait, Zero Jumping) */
  function initHeroWalkAnimation() {
    if (!hasGSAP) return;
    const svg = document.querySelector(".hero-walk-svg");
    if (!svg) return;

    const strideHalf = 0.72; // 1.44s per complete stride — calm, natural, confident

    const swing = (sel, origin, fromDeg, toDeg, dur, delay = 0) => {
      const el = svg.querySelector(sel);
      if (!el) return;
      gsap.set(el, { svgOrigin: origin, rotation: fromDeg });
      gsap.to(el, { rotation: toDeg, duration: dur, delay, ease: "sine.inOut", repeat: -1, yoyo: true });
    };

    const gentleSwayY = (sel, dy, dur, delay = 0) => {
      const el = svg.querySelector(sel);
      if (!el) return;
      gsap.to(el, { y: dy, duration: dur, delay, ease: "sine.inOut", repeat: -1, yoyo: true });
    };

    // Builder 1: Hip + nested Knee articulation (realistic step bend)
    swing("#c1-leg-front", "180 240", -16, 18, strideHalf, 0);
    swing("#c1-knee-front", "212 330", 14, -4, strideHalf, strideHalf * 0.25);
    swing("#c1-leg-back", "168 242", 18, -16, strideHalf, 0);
    swing("#c1-knee-back", "138 338", -4, 18, strideHalf, strideHalf * 0.25);
    swing("#c1-arm-front", "174 114", -3, 3, strideHalf, 0.12);
    swing("#c1-head", "176 92", -1.5, 2, strideHalf, 0.15);
    gentleSwayY("#c1-torso", -3.5, strideHalf / 2, 0);

    // Builder 2: Offset phase stride + knee bend
    swing("#c2-leg-front", "188 234", 18, -16, strideHalf, 0.1);
    swing("#c2-knee-front", "220 338", -4, 16, strideHalf, 0.1 + strideHalf * 0.25);
    swing("#c2-leg-back", "176 236", -16, 18, strideHalf, 0.1);
    swing("#c2-knee-back", "156 346", 16, -4, strideHalf, 0.1 + strideHalf * 0.25);
    swing("#c2-arm-front", "168 114", -2.5, 2.5, strideHalf, 0.2);
    swing("#c2-head", "178 96", 2, -1.5, strideHalf, 0.1);
    gentleSwayY("#c2-torso", -3.5, strideHalf / 2, 0.18);

    // Left & Right Cats: Smooth grounded feline walk (zero vertical jumping — never animate outer translate group)
    const catStride = 0.72; // Matches human 1.44s full stride
    swing("#cat1-leg-fl", "114 90", -14, 14, catStride, 0);
    swing("#cat1-leg-br", "60 88", -12, 12, catStride, 0);
    swing("#cat1-leg-fr", "133 85", 14, -14, catStride, 0);
    swing("#cat1-leg-bl", "46 92", 12, -12, catStride, 0);
    swing("#cat1-tail", "44 68", -6, 7, 1.4, 0);
    swing("#cat1-head", "136 58", -1.5, 1.5, 1.2, 0.2);

    swing("#cat2-leg-fl", "114 90", 14, -14, catStride, 0.14);
    swing("#cat2-leg-br", "60 88", 12, -12, catStride, 0.14);
    swing("#cat2-leg-fr", "133 85", -14, 14, catStride, 0.14);
    swing("#cat2-leg-bl", "46 92", -12, 12, catStride, 0.14);
    swing("#cat2-tail", "45 68", 6, -6, 1.45, 0.1);
    swing("#cat2-head", "136 58", 1.5, -1.5, 1.2, 0.05);
  }

  /* 8. PINNED KINETIC ABOUT SECTION */
  function initAboutPinned() {
    if (!hasGSAP || typeof ScrollTrigger === "undefined") return;
    const sections = document.querySelectorAll(".section-about");
    if (!sections.length) return;

    const getDist = () => {
      const w = window.innerWidth;
      if (w < 480) return 1100;
      if (w < 992) return 1500;
      return 2100;
    };

    sections.forEach((section) => {
      const aboutPara = section.querySelector(".about-para");
      const pills = section.querySelectorAll(".about-pill");
      if (!aboutPara) return;

      let chars = [];
      if (typeof SplitText !== "undefined") {
        chars = new SplitText(aboutPara, { type: "chars, words", charsClass: "about-char" }).chars;
      } else {
        aboutPara.innerHTML = aboutPara.textContent
          .split("")
          .map((c) => `<span class="about-char" style="display:inline-block;">${c === " " ? "&nbsp;" : c}</span>`)
          .join("");
        chars = Array.from(aboutPara.querySelectorAll(".about-char"));
      }
      if (!chars.length) return;

      gsap.set(chars, {
        color: "rgba(255, 84, 0, 0.45)",
        scale: 1,
        rotation: 0,
        display: "inline-block",
        transformOrigin: "center center",
      });

      if (pills.length) {
        gsap.set(pills, { opacity: 0, scale: 0.6, y: 24, transformOrigin: "center center" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller: getScroller(),
          start: "top top",
          end: () => `+=${getDist()}`,
          pin: section,
          pinSpacing: true,
          scrub: window.innerWidth < 992 ? 0.6 : 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const total = chars.length;
      chars.forEach((ch, i) => {
        const t = (i / total) * 85;
        tl.to(ch, {
          color: "#FF5400",
          scale: 1.12,
          rotation: () => gsap.utils.random(-4, 4),
          textShadow: "0.6px 0.6px 0 #FF5400, -0.6px -0.6px 0 #FF5400",
          duration: 3.5,
          ease: "power1.out",
        }, t).to(ch, {
          color: "#000000",
          scale: 1,
          rotation: 0,
          textShadow: "none",
          duration: 3.5,
          ease: "power1.inOut",
        }, t + 3.5);
      });

      if (pills[0]) tl.to(pills[0], { opacity: 1, scale: 1, y: 0, duration: 6, ease: "back.out(2)" }, 35);
      if (pills[1]) tl.to(pills[1], { opacity: 1, scale: 1, y: 0, duration: 6, ease: "back.out(2)" }, 68);
      if (pills[2]) tl.to(pills[2], { opacity: 1, scale: 1, y: 0, duration: 6, ease: "back.out(2)" }, 88);
    });
  }

  /* 9. HORIZONTAL SHOWCASE MARQUEE */
  function initShowcaseMarquee() {
    if (!hasGSAP) return;
    const wrappers = document.querySelectorAll(".section-slider-wrapper");
    wrappers.forEach((wrapper) => {
      if (wrapper.dataset.marqueeInit === "true") return;
      wrapper.dataset.marqueeInit = "true";

      const track = wrapper.querySelector(".showcase-slider");
      if (!track) return;
      const slides = Array.from(track.querySelectorAll(".showcase-slide"));
      if (!slides.length) return;

      for (let s = 1; s < 3; s++) {
        slides.forEach((sl) => {
          const clone = sl.cloneNode(true);
          clone.classList.add("is-marquee-clone");
          track.appendChild(clone);
        });
      }

      const allSlides = Array.from(track.querySelectorAll(".showcase-slide"));
      let setWidth = 0;
      const measure = () => {
        if (allSlides.length > slides.length) {
          const dist = allSlides[slides.length].offsetLeft - allSlides[0].offsetLeft;
          if (dist > 0) setWidth = dist;
        }
      };
      measure();
      window.addEventListener("load", measure);
      window.addEventListener("resize", measure);

      let x = 0;
      let speed = 1.9;
      let hoverPause = false;
      wrapper.addEventListener("mouseenter", () => { hoverPause = true; });
      wrapper.addEventListener("mouseleave", () => { hoverPause = false; });

      gsap.ticker.add(() => {
        if (!setWidth) measure();
        if (!setWidth || hoverPause) return;
        x -= speed;
        if (x <= -setWidth) x += setWidth;
        gsap.set(track, { x });
      });
    });
  }

  /* 10. PROJECTS VERTICAL CLIP-MASK REVEAL + BRUSH HOVER */
  function initProjectsReveal() {
    const cards = Array.from(document.querySelectorAll(".section-projects .project-card"));
    if (!cards.length) return;

    if (!hasGSAP || typeof ScrollTrigger === "undefined") {
      document.querySelectorAll(".projects-end-para, [class*='projects-pill'], .project-btn").forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    cards.forEach((card, index) => {
      if (card.closest(".project-card-clip-mask")) return;
      const maskWrapper = document.createElement("div");
      maskWrapper.className = "project-card-clip-mask";
      card.parentNode.insertBefore(maskWrapper, card);
      maskWrapper.appendChild(card);

      gsap.set(maskWrapper, {
        clipPath: "inset(42.5% 42.5% 42.5% 42.5%)",
        borderRadius: "36px",
        overflow: "hidden",
      });
      gsap.set(card, {
        scale: 1.45,
        rotationX: 22,
        rotationY: index % 2 === 0 ? -14 : 14,
        rotation: index % 2 === 0 ? -4 : 4,
        transformPerspective: 800,
        transformOrigin: "center center",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: maskWrapper,
          scroller: getScroller(),
          start: "top 86%",
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
        },
      });
      tl.to(maskWrapper, { clipPath: "inset(0% 0% 0% 0%)", borderRadius: "0px", duration: 1.15, ease: "power3.out" }, 0)
        .to(card, { scale: 1, rotationX: 0, rotationY: 0, rotation: 0, duration: 1.15, ease: "power3.out" }, 0);
    });

    // Projects-end section
    const projectsEnd = document.querySelector(".projects-end");
    if (projectsEnd) {
      const endPara = projectsEnd.querySelector(".projects-end-para");
      const pills = projectsEnd.querySelectorAll("[class*='projects-pill']");
      const btn = projectsEnd.querySelector(".project-btn");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: projectsEnd,
          scroller: getScroller(),
          start: "top 80%",
          once: true,
        },
      });
      if (endPara) {
        tl.fromTo(endPara, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.4)" }, 0);
      }
      if (pills.length) {
        tl.fromTo(pills, { scale: 0.4, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, stagger: 0.12, duration: 0.55, ease: "back.out(2.2)" }, 0.2);
      }
      if (btn) {
        tl.fromTo(btn, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2)" }, 0.45);
      }
    }
  }

  function initProjectCardHover() {
    if (!hasGSAP) return;
    const hasDraw = typeof DrawSVGPlugin !== "undefined";
    const MASK_PATH_D =
      "M25.007 729.507C25.007 729.507 136.507 1065.7 290.007 969.007C506.711 832.495 -164.765 175.16 89.5069 44.5066C315.057 -71.3883 462.507 559.507 615.507 515.007C768.507 470.507 615.507 25.0068 615.507 25.0068";

    document.querySelectorAll(".project-card").forEach((card, idx) => {
      if (card.dataset.hoverInit === "true") return;
      card.dataset.hoverInit = "true";

      const imgWrap = card.querySelector(".project-card-img-wrapper");
      if (!imgWrap) return;

      const hoverImg = imgWrap.querySelector(".project-img-hover");
      const fgPath = imgWrap.querySelector(".project-img-svg path");
      let maskPath = null;

      if (fgPath) {
        fgPath.style.strokeLinecap = "round";
        fgPath.style.strokeLinejoin = "round";
        if (hasDraw) gsap.set(fgPath, { drawSVG: "100% 100%", strokeWidth: 0 });
        else {
          const l = fgPath.getTotalLength ? fgPath.getTotalLength() : 2500;
          fgPath.style.strokeDasharray = l;
          fgPath.style.strokeDashoffset = -l;
          fgPath.style.strokeWidth = "0px";
        }
      }

      if (hoverImg) {
        const src = hoverImg.getAttribute("src") || "";
        hoverImg.style.display = "none";
        const maskId = `project-mask-${idx}-${Date.now()}`;
        const maskSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        maskSvg.setAttribute("class", "project-card-mask-overlay");
        maskSvg.setAttribute("viewBox", "0 0 709 1012");
        maskSvg.setAttribute("preserveAspectRatio", "xMidYMid slice");
        maskSvg.style.zIndex = "3";
        maskSvg.innerHTML = `
          <defs>
            <mask id="${maskId}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1109" height="1412">
              <path class="mask-brush-path" d="${MASK_PATH_D}" stroke="#FFFFFF" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            </mask>
          </defs>
          <image href="${src}" x="0" y="0" width="709" height="1012" preserveAspectRatio="xMidYMid slice" mask="url(#${maskId})" />
        `;
        imgWrap.appendChild(maskSvg);
        maskPath = maskSvg.querySelector(".mask-brush-path");
        if (maskPath && hasDraw) gsap.set(maskPath, { drawSVG: "100% 100%", strokeWidth: 0 });
      }

      const arrowTarget = card.querySelector(".projects-arrow svg");
      const hoverTl = gsap.timeline({ paused: true, defaults: { ease: "power1.inOut" } });

      if (fgPath) {
        hoverTl.to(
          fgPath,
          hasDraw
            ? { drawSVG: "0% 100%", strokeWidth: 1200, duration: 0.9 }
            : { strokeDashoffset: 0, strokeWidth: 1200, duration: 0.9 },
          0
        );
      }
      if (maskPath) {
        hoverTl.to(
          maskPath,
          hasDraw
            ? { drawSVG: "0% 100%", strokeWidth: 1200, duration: 1.0 }
            : { strokeDashoffset: 0, strokeWidth: 1200, duration: 1.0 },
          0.32
        );
      }
      if (arrowTarget) {
        hoverTl
          .to(arrowTarget, { rotation: -45, duration: 0.25, ease: "power2.out" }, 0)
          .to(arrowTarget, { rotation: 0, duration: 0.6, ease: "elastic.out(1.15, 0.35)" }, 0.25);
      }

      card.addEventListener("mouseenter", () => hoverTl.timeScale(1).play());
      card.addEventListener("mouseleave", () => hoverTl.timeScale(1.35).reverse());
    });
  }

  /* 11. SERVICES WINDING PATH + PROXIMITY EXPANSION */
  function initServicesPath() {
    if (!hasGSAP || typeof ScrollTrigger === "undefined") return;
    const section = document.querySelector(".section-services-body");
    if (!section) return;

    const layers = Array.from(section.querySelectorAll(".service-layer"));
    const desktopPath = section.querySelector(".services-path-svg-dark path");
    const mobilePath = section.querySelector(".service-path-mobile-dark path");
    const paths = [desktopPath, mobilePath].filter(Boolean);
    const hasDraw = typeof DrawSVGPlugin !== "undefined";

    paths.forEach((p) => {
      p.style.strokeLinecap = "round";
      p.style.strokeLinejoin = "round";
      if (hasDraw) gsap.set(p, { drawSVG: "0%" });
      else {
        const len = p.getTotalLength ? p.getTotalLength() : 2500;
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
      }
    });

    layers.forEach((layer) => {
      const centerSvg = layer.querySelector(".service-svg");
      const para = layer.querySelector(".service-block-para-wrapper");
      if (centerSvg) {
        const natW = centerSvg.getBoundingClientRect().width || 44;
        centerSvg.dataset.targetWidth = natW;
        gsap.set(centerSvg, { width: 0, scale: 0, opacity: 0, overflow: "hidden", margin: "0px" });
      }
      if (para) {
        gsap.set(para, { scale: 0, rotation: 0, opacity: 0 });
      }
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        scroller: getScroller(),
        start: "top 70%",
        end: "bottom 70%",
        scrub: 1.1,
        invalidateOnRefresh: true,
      },
    });

    paths.forEach((p) => {
      tl.to(p, hasDraw ? { drawSVG: "100%", ease: "none", duration: 1 } : { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
    });

    layers.forEach((layer, idx) => {
      const centerSvg = layer.querySelector(".service-svg");
      const para = layer.querySelector(".service-block-para-wrapper");
      const pt = layers.length > 1 ? idx / (layers.length - 1) : 0;
      const start = Math.max(0, pt - 0.04);
      if (centerSvg) {
        tl.to(centerSvg, { width: () => parseFloat(centerSvg.dataset.targetWidth) || 44, scale: 1, opacity: 1, duration: 0.14, ease: "back.out(3.2)" }, start);
      }
      if (para) {
        tl.to(para, { scale: 1, rotation: -5, opacity: 1, duration: 0.14, ease: "back.out(3.2)" }, start + 0.02);
      }
    });
  }

  /* 12. INTERACTIVE TESTIMONIALS / HIGHLIGHTS STACK */
  function initTestimonialsStack() {
    if (!hasGSAP) return;
    const bodyBg = document.querySelector(".testimonials-body-bg");
    if (!bodyBg) return;

    const cards = Array.from(bodyBg.querySelectorAll(".testimonial-item"));
    if (!cards.length) return;

    const sidebar = bodyBg.querySelector(".side-bar");
    const navArrow = bodyBg.querySelector(".nav-arrow");
    const total = cards.length;
    const angles = [-7.5, 6.8, -5.5, 8.2, -8.5];
    let current = 0;
    let animating = false;

    const applyStack = () => {
      cards.forEach((card, i) => {
        const order = (i - current + total) % total;
        card.style.zIndex = total - order;
        gsap.set(card, {
          xPercent: 0,
          yPercent: 0,
          rotation: i === current ? 0 : angles[i % angles.length],
          opacity: 1,
          scale: 1,
        });
      });
    };
    applyStack();

    // Sidebar ticks
    const ticks = [];
    if (sidebar) {
      sidebar.innerHTML = "";
      Object.assign(sidebar.style, { display: "flex", alignItems: "center", justifyContent: "center", gap: "1em", pointerEvents: "none" });
      for (let i = 0; i < total; i++) {
        const tick = document.createElement("div");
        Object.assign(tick.style, { height: "2px", borderRadius: "2px", backgroundColor: "#fff" });
        sidebar.appendChild(tick);
        ticks.push(tick);
      }
    }

    const updateSidebar = (idx) => {
      ticks.forEach((tk, i) => {
        gsap.to(tk, { width: i === idx ? 34 : 14, opacity: i === idx ? 1 : 0.35, duration: 0.3 });
      });
    };
    updateSidebar(0);

    // Floating cursor nav arrow
    const isTouch = matchMedia("(pointer: coarse)").matches || window.innerWidth < 992;
    if (navArrow && !isTouch) {
      Object.assign(navArrow.style, { position: "absolute", top: "0", left: "0", pointerEvents: "none", zIndex: "999" });
      gsap.set(navArrow, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50 });
      const setX = gsap.quickTo(navArrow, "x", { duration: 0.15, ease: "power2.out" });
      const setY = gsap.quickTo(navArrow, "y", { duration: 0.15, ease: "power2.out" });

      bodyBg.addEventListener("mouseenter", (e) => {
        const r = bodyBg.getBoundingClientRect();
        gsap.set(navArrow, { x: e.clientX - r.left, y: e.clientY - r.top });
        gsap.to(navArrow, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)" });
      });
      bodyBg.addEventListener("mousemove", (e) => {
        const r = bodyBg.getBoundingClientRect();
        const my = e.clientY - r.top;
        setX(e.clientX - r.left);
        setY(my);
        gsap.to(navArrow, { rotation: my < r.height / 2 ? 0 : 180, duration: 0.2 });
      });
      bodyBg.addEventListener("mouseleave", () => {
        gsap.to(navArrow, { scale: 0, opacity: 0, duration: 0.2 });
      });
    } else if (navArrow) {
      navArrow.style.display = "none";
    }

    const stepCard = (dir) => {
      if (animating || total <= 1) return;
      animating = true;
      const outIdx = current;
      const outCard = cards[outIdx];
      const nextIdx = (current + dir + total) % total;
      const inCard = cards[nextIdx];

      gsap.to(inCard, { rotation: 0, duration: 0.35, ease: "power2.out" });
      gsap.to(outCard, {
        yPercent: dir > 0 ? -135 : 135,
        rotation: angles[outIdx % angles.length] + (outIdx % 2 === 0 ? 8 : -8),
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          current = nextIdx;
          cards.forEach((c, i) => {
            const ord = (i - current + total) % total;
            c.style.zIndex = total - ord;
            if (i !== current) gsap.to(c, { rotation: angles[i % angles.length], duration: 0.3 });
          });
          gsap.to(outCard, {
            yPercent: 0,
            rotation: angles[outIdx % angles.length],
            duration: 0.36,
            ease: "power2.out",
            onComplete: () => { animating = false; },
          });
          updateSidebar(current);
        },
      });
    };

    bodyBg.style.cursor = "pointer";
    bodyBg.addEventListener("click", (e) => {
      const r = bodyBg.getBoundingClientRect();
      const topHalf = e.clientY - r.top < r.height / 2;
      stepCard(topHalf ? 1 : -1);
    });
  }

  /* 13. FAQ ASYMMETRIC ACCORDION */
  function initFaqAccordion() {
    if (!hasGSAP) return;
    const faqItems = Array.from(document.querySelectorAll(".faq-item"));
    if (!faqItems.length) return;

    let activeItem = null;
    const openW = () => (window.innerWidth >= 992 ? "50%" : "78%");

    faqItems.forEach((item, idx) => {
      const qBlock = item.querySelector(".question-block");
      const aBlock = item.querySelector(".faq-block-btm");
      const logo = item.querySelector(".faq-logo");
      const answer = item.querySelector(".faq-answer");

      if (qBlock) qBlock.style.cursor = "pointer";
      if (idx === 0) {
        activeItem = item;
        item.classList.add("is-open");
        if (qBlock) gsap.set(qBlock, { width: openW(), borderWidth: "1px" });
        if (aBlock) gsap.set(aBlock, { height: "auto", scaleY: 1, opacity: 1 });
        if (logo) gsap.set(logo, { rotation: 45 });
      } else {
        if (qBlock) gsap.set(qBlock, { width: "100%", borderWidth: "1px" });
        if (aBlock) gsap.set(aBlock, { height: 0, scaleY: 0, opacity: 0, overflow: "hidden" });
        if (logo) gsap.set(logo, { rotation: 0 });
      }

      const toggle = () => {
        if (activeItem === item) return;
        if (activeItem) {
          const prev = activeItem;
          prev.classList.remove("is-open");
          gsap.to(prev.querySelector(".question-block"), { width: "100%", duration: 0.4, ease: "power2.inOut" });
          gsap.to(prev.querySelector(".faq-block-btm"), { height: 0, scaleY: 0, opacity: 0, duration: 0.35, ease: "power2.in" });
          gsap.to(prev.querySelector(".faq-logo"), { rotation: 0, duration: 0.35 });
        }
        activeItem = item;
        item.classList.add("is-open");
        gsap.to(qBlock, { width: openW(), duration: 0.45, ease: "back.out(1.2)" });
        gsap.to(aBlock, { height: "auto", scaleY: 1, opacity: 1, duration: 0.45, ease: "power2.out" });
        if (logo) gsap.to(logo, { rotation: 45, duration: 0.4, ease: "back.out(1.6)" });
        if (answer) gsap.fromTo(answer, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, delay: 0.1 });
      };

      if (qBlock) qBlock.addEventListener("click", toggle);
    });
  }

  /* 14. FOOTER ELASTIC STRETCH & SETTLE */
  function initFooter() {
    if (!hasGSAP || typeof ScrollTrigger === "undefined") return;
    const footer = document.querySelector(".footer");
    if (!footer) return;

    const heading = footer.querySelector(".footer-heading");
    if (heading) {
      gsap.fromTo(
        heading,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: footer, scroller: getScroller(), start: "top 82%", once: true },
        }
      );
    }

    const footerBtm = footer.querySelector(".footer-btm");
    if (footerBtm) {
      gsap.set(footerBtm, { scaleY: 0.15, transformOrigin: "bottom center" });
      let bounced = false;
      ScrollTrigger.create({
        trigger: footer,
        scroller: getScroller(),
        start: "top bottom",
        end: "bottom bottom",
        onUpdate: (self) => {
          const vel = Math.min(Math.abs(self.getVelocity() || 0) / 1500, 0.25);
          if (self.progress >= 0.9) {
            if (!bounced) {
              bounced = true;
              gsap.to(footerBtm, { scaleY: 1, duration: 0.75, ease: "elastic.out(1.15, 0.35)" });
            }
          } else {
            bounced = false;
            gsap.to(footerBtm, {
              scaleY: Math.min(1.45, 0.15 + self.progress * 1.15 + vel),
              duration: 0.12,
              ease: "none",
              overwrite: "auto",
            });
          }
        },
      });
    }
  }

  /* 15. ABOUT PAGE PILLS PAINTBRUSH HOVER */
  function initAboutRangePills() {
    if (!hasGSAP) return;
    const hasDraw = typeof DrawSVGPlugin !== "undefined";
    document.querySelectorAll(".do-cms--pill").forEach((pill) => {
      let fillWrap = pill.querySelector(".do-pill-fill");
      if (!fillWrap) {
        fillWrap = document.createElement("div");
        fillWrap.className = "do-pill-fill";
        pill.appendChild(fillWrap);
      }
      fillWrap.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 300 80" preserveAspectRatio="none" fill="none"><path d="M-20 40 C60 10, 140 70, 320 35" stroke="#FF5400" stroke-width="0" stroke-linecap="round"/></svg>`;
      const path = fillWrap.querySelector("path");
      const text = pill.querySelector(".do-pill-text");
      if (hasDraw) gsap.set(path, { drawSVG: "0%" });

      const tl = gsap.timeline({ paused: true });
      tl.to(path, hasDraw ? { drawSVG: "100%", strokeWidth: 160, duration: 0.45, ease: "power2.out" } : { strokeWidth: 160, duration: 0.4 }, 0);
      if (text) tl.to(text, { color: "#FFFFFF", duration: 0.25 }, 0.1);

      pill.addEventListener("mouseenter", () => tl.timeScale(1).play());
      pill.addEventListener("mouseleave", () => tl.timeScale(1.4).reverse());
    });
  }

  /* 16. WORK FILTERING */
  function initWorkPage() {
    const grid = document.querySelector("[data-work-grid]");
    if (!grid || !window.PORTFOLIO_DATA) return;

    const renderProjects = (filter) => {
      const items = window.PORTFOLIO_DATA.projects.filter((p) => filter === "all" || p.filterGroup === filter);
      grid.innerHTML = items.map((p) => `
        <div role="listitem" class="project-item">
          <a href="project.html?slug=${encodeURIComponent(p.slug)}" class="project-card w-inline-block">
            <div class="project-card-img-wrapper">
              <img src="${p.hoverImg}" loading="lazy" alt="${p.name} architecture" class="project-img-hover"/>
              <div style="color:${p.brushColor}" class="project-img-svg">
                <svg width="100%" height="100%" viewBox="0 0 728 1020" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M25.002 153.857C25.002 153.857 151.002 -28.0122 236.002 40.3572C351.002 132.857 -86.2292 534.598 62.5019 617.857C173.257 679.857 466.502 -70.1428 646.002 40.3572C889.446 190.221 -74.3269 862.107 151.002 983.857C337.002 1084.36 526.502 453.148 665.002 551.357C803.502 649.566 415.502 926.187 501.002 983.857C586.502 1041.53 703.002 794.357 703.002 794.357" stroke="currentColor" stroke-width="50" stroke-linecap="round"/>
                </svg>
              </div>
              <img src="${p.img}" loading="lazy" alt="${p.name}" class="project-img"/>
            </div>
            <div class="project-detail">
              <div class="project-logo"><img src="${p.logo}" loading="lazy" alt="${p.name} mark" class="project-logo-img"/></div>
              <div class="project-detail-header">
                <div class="project-detail-btm"><div class="project-name-text">${p.name}</div></div>
                <div class="project-detail-text">${p.category}</div>
              </div>
              <div class="projects-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.17273 17.9405L18.6533 2.29983M5.84177 1.17288L18.6533 2.29983L18.3543 15.1573" stroke="currentColor" stroke-width="2.34564" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </a>
        </div>
      `).join("");

      initProjectCardHover();
      if (hasGSAP && typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    };

    renderProjects("all");

    document.querySelectorAll(".work-filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".work-filter-pill").forEach((b) => b.classList.remove("is-active"));
        pill.classList.add("is-active");
        renderProjects(pill.getAttribute("data-filter") || "all");
      });
    });
  }

  /* 17. CASE STUDY HYDRATION */
  function initCasePage() {
    const root = document.querySelector("[data-case-root]");
    if (!root || !window.PORTFOLIO_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") || "eclipse-id";
    const projects = window.PORTFOLIO_DATA.projects;
    const p = projects.find((item) => item.slug === slug) || projects[0];

    document.title = `${p.name} — Sourav Ranjan Jena`;
    const coverEl = document.querySelector("[data-case-cover]");
    const titleEl = document.querySelector("[data-case-title]");
    const catEl = document.querySelector("[data-case-category]");
    const yearEl = document.querySelector("[data-case-year]");
    const ctxEl = document.querySelector("[data-case-context]");
    const solEl = document.querySelector("[data-case-solution]");
    const tagsEl = document.querySelector("[data-case-tags]");
    const actionsEl = document.querySelector("[data-case-actions]");
    const metricsEl = document.querySelector("[data-case-metrics]");
    const galleryEl = document.querySelector("[data-case-gallery]");
    const moreEl = document.querySelector("[data-case-more]");

    if (coverEl) {
      coverEl.src = p.img;
      coverEl.alt = `${p.name} visual`;
    }
    if (titleEl) titleEl.textContent = p.name;
    if (catEl) catEl.textContent = p.category;
    if (yearEl) yearEl.textContent = `Project year - ${p.year}`;
    if (ctxEl) ctxEl.innerHTML = p.context.map((para) => `<p>${para}</p>`).join("");
    if (solEl) solEl.innerHTML = p.solution.map((para) => `<p>${para}</p>`).join("");
    if (tagsEl) {
      tagsEl.innerHTML = p.stack
        .map((s) => `<div role="listitem" class="collection-item-3"><div class="text-block-2">${s}</div></div>`)
        .join("");
    }
    if (actionsEl) {
      let html = `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="case-action-btn primary">GitHub Repository ↗</a>`;
      if (p.liveUrl) {
        html += `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="case-action-btn secondary">Live Deployment ↗</a>`;
      }
      if (p.extraLink) {
        html += `<a href="${p.extraLink.url}" target="_blank" rel="noopener noreferrer" class="case-action-btn secondary">${p.extraLink.label} ↗</a>`;
      }
      actionsEl.innerHTML = html;
    }
    if (metricsEl) {
      metricsEl.innerHTML = p.metrics
        .map((m) => `<div class="case-meta-box"><div class="case-meta-label">${m.label}</div><div class="case-meta-value">${m.value}</div></div>`)
        .join("");
    }
    if (galleryEl) {
      galleryEl.innerHTML = `
        <div class="collection-list-2">
          <div class="collection-item"><img src="${p.img}" alt="${p.name} visual" class="image-4" style="border-radius:1em;border:1.5px solid #000;"/></div>
          <div class="collection-item"><img src="${p.hoverImg}" alt="${p.name} system pipeline" class="image-4" style="border-radius:1em;border:1.5px solid #000;"/></div>
        </div>
      `;
    }
    if (moreEl) {
      const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
      moreEl.innerHTML = others.map((o) => `
        <div role="listitem" class="more-works">
          <a href="project.html?slug=${encodeURIComponent(o.slug)}" class="project-card w-inline-block">
            <div class="project-card-img-wrapper">
              <img src="${o.hoverImg}" loading="lazy" alt="${o.name}" class="project-img-hover"/>
              <div style="color:${o.brushColor}" class="project-img-svg">
                <svg width="100%" height="100%" viewBox="0 0 728 1020" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M25.002 153.857C25.002 153.857 151.002 -28.0122 236.002 40.3572C351.002 132.857 -86.2292 534.598 62.5019 617.857C173.257 679.857 466.502 -70.1428 646.002 40.3572C889.446 190.221 -74.3269 862.107 151.002 983.857C337.002 1084.36 526.502 453.148 665.002 551.357C803.502 649.566 415.502 926.187 501.002 983.857C586.502 1041.53 703.002 794.357 703.002 794.357" stroke="currentColor" stroke-width="50" stroke-linecap="round"/>
                </svg>
              </div>
              <img src="${o.img}" loading="lazy" alt="${o.name}" class="project-img"/>
            </div>
            <div class="project-detail">
              <div class="project-logo"><img src="${o.logo}" loading="lazy" alt="${o.name}" class="project-logo-img"/></div>
              <div class="project-detail-header">
                <div class="project-detail-btm"><div class="project-name-text">${o.name}</div></div>
                <div class="project-detail-text">${o.category}</div>
              </div>
              <div class="projects-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.17273 17.9405L18.6533 2.29983M5.84177 1.17288L18.6533 2.29983L18.3543 15.1573" stroke="currentColor" stroke-width="2.34564" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </a>
        </div>
      `).join("");
      initProjectCardHover();
    }
  }

  /* BOOT */
  function boot() {
    initLoader();
    initLenis();
    initMagneticHeadings();
    initNavbar();
    initCTAButtons();
    initContactDrawer();
    initHero();
    initAboutPinned();
    initShowcaseMarquee();
    initWorkPage();
    initCasePage();
    initProjectsReveal();
    initProjectCardHover();
    initServicesPath();
    initTestimonialsStack();
    initFaqAccordion();
    initAboutRangePills();
    initFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
