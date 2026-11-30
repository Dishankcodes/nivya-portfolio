/* ==========================================================
   Nivya Maniyar · Portfolio script (vanilla JS)
   - Theme toggle, sticky navbar, active link, progress bar
   - Mobile menu, scroll reveal, number count-up
   - Screen-board carousel + lightbox
   - Copy email, contact form (FormSubmit AJAX) + toast
   ========================================================== */

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function showToast(text, kind = "ok") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  const icon = toast.querySelector("i");
  if (icon)
    icon.className = `fa-solid ${kind === "error" ? "fa-circle-exclamation" : "fa-circle-check"}`;
  toast.classList.toggle("error", kind === "error");
  document.getElementById("toastText").textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(
    () => toast.classList.remove("show"),
    kind === "error" ? 6000 : 3600,
  );
}

document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll("#year")
    .forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage blocked: theme still switches for this visit */
    }
  });

  // Failsafe for case-study pages: reveal "More work" and the footer even if project.js failed.
  window.addEventListener("load", () => document.querySelector(".pd-page")?.classList.add("ready"));

  /* ---------- Pause animations (WCAG 2.2.2) ---------- */
  const motionToggle = document.getElementById("motionToggle");
  const setPaused = (paused) => {
    root.classList.toggle("paused", paused);
    if (!motionToggle) return;
    motionToggle.setAttribute("aria-pressed", String(paused));
    motionToggle.setAttribute("aria-label", paused ? "Play animations" : "Pause animations");
    motionToggle.innerHTML = `<i class="fa-solid ${paused ? "fa-play" : "fa-pause"}" aria-hidden="true"></i>`;
  };
  try {
    setPaused(localStorage.getItem("motion") === "paused");
  } catch (e) {
    setPaused(false);
  }
  motionToggle?.addEventListener("click", () => {
    const paused = !root.classList.contains("paused");
    setPaused(paused);
    try {
      localStorage.setItem("motion", paused ? "paused" : "on");
    } catch (e) {
      /* storage blocked: still pauses for this visit */
    }
  });

  /* ---------- Navbar, active link, progress ---------- */
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("progress");
  const links = document.querySelectorAll(".nav-link, .m-link");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle("scrolled", y > 20);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (!sections.length) return; // project pages keep their own active link
    const probe = y + window.innerHeight * 0.35;
    let current = "";
    sections.forEach((s) => {
      if (s.offsetTop <= probe) current = s.id;
    });
    links.forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`),
    );
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const setMenu = (open) => {
    if (!hamburger || !mobileMenu) return;
    mobileMenu.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    hamburger.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
  };
  hamburger?.addEventListener("click", () =>
    setMenu(!mobileMenu.classList.contains("open")),
  );
  mobileMenu
    ?.querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !mobileMenu?.classList.contains("open")) return;
    const inMenu = mobileMenu.contains(document.activeElement);
    setMenu(false);
    if (inMenu) hamburger.focus(); // don't leave focus on a link that just disappeared
  });

  /* ---------- Reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  // JS is running, so cancel the CSS failsafe that would show everything after 4s.
  reveals.forEach((el) => (el.style.animation = "none"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const group = Array.from(el.parentElement.children).filter((n) =>
            n.classList.contains("reveal"),
          );
          el.style.transitionDelay = `${Math.min(group.indexOf(el), 4) * 80}ms`;
          el.classList.add("in");
          io.unobserve(el);
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Count up ---------- */
  if (!reduceMotion) {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = +el.dataset.count;
      if (target < 10) return;
      const start = performance.now() + 400;
      el.textContent = "0";
      const step = (now) => {
        const t = Math.max(0, Math.min((now - start) / 1400, 1));
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- Board carousel ---------- */
  const boards = document.getElementById("boards");
  const scrollBoards = (dir) => {
    const card = boards?.querySelector(".board");
    if (card)
      boards.scrollBy({
        left: dir * (card.offsetWidth + 20),
        behavior: reduceMotion ? "auto" : "smooth",
      });
  };
  document
    .getElementById("boardsPrev")
    ?.addEventListener("click", () => scrollBoards(-1));
  document
    .getElementById("boardsNext")
    ?.addEventListener("click", () => scrollBoards(1));

  /* ---------- Lightbox (shared with project pages) ---------- */
  const lb = document.getElementById("lightbox");
  const items = Array.from(document.querySelectorAll("[data-full]"));
  if (lb && items.length && typeof lb.showModal === "function") {
    const img = document.getElementById("lbImg");
    const title = document.getElementById("lbTitle");
    let index = 0;
    const show = (i) => {
      index = (i + items.length) % items.length;
      img.src = items[index].dataset.full;
      img.alt = items[index].dataset.title || "";
      title.textContent = items[index].dataset.title || "";
      lb.querySelector(".lb-body").scrollTop = 0;
    };
    items.forEach((el, i) =>
      el.addEventListener("click", () => {
        show(i);
        lb.showModal();
      }),
    );
    document
      .getElementById("lbPrev")
      ?.addEventListener("click", () => show(index - 1));
    document
      .getElementById("lbNext")
      ?.addEventListener("click", () => show(index + 1));
    document
      .getElementById("lbClose")
      ?.addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => e.target === lb && lb.close());
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(index + 1);
      if (e.key === "ArrowLeft") show(index - 1);
    });
  } else {
    items.forEach((el) =>
      el.addEventListener("click", () =>
        window.open(el.dataset.full, "_blank"),
      ),
    );
  }

  /* ---------- Copy email ---------- */
  document.getElementById("copyEmail")?.addEventListener("click", async (e) => {
    const email = e.currentTarget.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contactForm");
  const sendBtn = document.getElementById("sendBtn");
  if (form) {
    // Shows or clears one field's error; returns true when the field is valid.
    const setError = (name, msg) => {
      const input = form.elements[name];
      input?.closest(".field")?.classList.toggle("has-error", !!msg);
      if (msg) input?.setAttribute("aria-invalid", "true");
      else input?.removeAttribute("aria-invalid");
      const err = form.querySelector(`.error[data-for="${name}"]`);
      if (err) err.textContent = msg || "";
      return !msg;
    };
    form.addEventListener(
      "input",
      (e) => e.target.name && setError(e.target.name, ""),
    );

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sendBtn.disabled) return;
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();
      const valid = [
        setError("name", name ? "" : "Please enter your name"),
        setError(
          "email",
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            ? ""
            : email
              ? "That email doesn't look right"
              : "Please enter your email",
        ),
        setError(
          "message",
          message.length >= 10
            ? ""
            : "A little more detail, please (10+ characters)",
        ),
      ].every(Boolean);
      if (!valid) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }

      const data = new FormData(form);
      data.set(
        "_subject",
        `Portfolio: ${data.get("topic") || "New message"} from ${name}`,
      );

      const label = sendBtn.querySelector(".btn-label");
      sendBtn.disabled = true;
      label.textContent = "Sending…";
      const timeout = new AbortController();
      const timer = setTimeout(() => timeout.abort(), 15000);
      try {
        // FormData (not JSON) avoids a CORS preflight that FormSubmit does not always answer.
        const res = await fetch(
          form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"),
          {
            method: "POST",
            headers: { Accept: "application/json" },
            body: data,
            signal: timeout.signal,
          },
        );
        const reply = await res.json().catch(() => ({}));
        // FormSubmit can answer HTTP 200 and still refuse the message (for example before the
        // inbox owner has activated the form), so its own "success" flag decides.
        if (!res.ok || String(reply.success) !== "true")
          throw new Error(reply.message || `HTTP ${res.status}`);
        form.reset();
        showToast("Message sent. Thank you, I'll reply soon!");
      } catch (err) {
        console.warn("Contact form:", err.message);
        showToast(
          /activat/i.test(err.message)
            ? "This form is waiting for a one-time activation. Please email me directly for now."
            : "Couldn't send right now. Please email me at nivyamaniyar@gmail.com.",
          "error",
        );
      } finally {
        clearTimeout(timer);
        sendBtn.disabled = false;
        label.textContent = "Send message";
      }
    });
  }
});
