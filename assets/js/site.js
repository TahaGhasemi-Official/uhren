(() => {
  /* ============================================================
     مسیرها و داده‌ها
     ============================================================ */
  const paths = [
    "index.html", "werkstatt.html", "marken.html", "geschaeft.html",
    "historie.html", "kontakt.html", "printmedien.html",
    "impressum.html", "datenschutz.html"
  ];
  const enPaths = [
    "en/index.html", "en/workshop.html", "en/brands.html", "en/store.html",
    "en/history.html", "en/contact.html", "en/media.html",
    "en/imprint.html", "en/privacy.html"
  ];
  const brands = [
    ["REGENT",        "https://www.regent-uhren.de/",              "watch"],
    ["BOCCIA",        "https://www.boccia.com/",                   "both"],
    ["CASIO",         "https://www.casio.com/",                    "watch"],
    ["PIERRE CARDIN", "https://www.pierrecardin.com/",             "both"],
    ["BRUNO SÖHNLE",  "https://www.brunosoehnle-glashuette.com/",  "watch"],
    ["HERMLE",        "https://www.hermle-clock.com/",             "watch"],
    ["ABELER & SÖHNE","https://www.abeler-soehne.de/",             "both"]
  ];

  /* ============================================================
     تشخیص زبان و صفحه
     ============================================================ */
  const lang = (document.documentElement.lang === "en" || location.pathname.startsWith("/en/")) ? "en" : "de";
  const t = window.SITE_TEXT[lang];
  const pageName = document.body.dataset.page || "0";
  const page = Number(pageName);
  const root = lang === "en" ? "../" : "";

  // ابزار escape برای HTML
  const A = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  /* ============================================================
     مقداردهی ناوبری
     ============================================================ */
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const i = Number(a.dataset.nav);
    a.textContent = t.nav[i];
  });

  document.querySelectorAll("[data-nav]").forEach((a) => {
    const i = Number(a.dataset.nav);
    a.href = lang === "en"
      ? ["index.html", "workshop.html", "brands.html", "store.html",
         "history.html", "contact.html", "media.html", "imprint.html",
         "privacy.html"][i]
      : paths[i];
  });

  document.querySelectorAll(".main-nav a").forEach((a, i) => {
    if (page === i) a.classList.add("current");
  });

  document.querySelectorAll(".lang-switch a").forEach((a, i) => {
    a.classList.toggle("active", (i === 0 && lang === "de") || (i === 1 && lang === "en"));
  });

  /* ============================================================
     عناوین و متن‌های ثابت صفحه
     ============================================================ */
  document.querySelector(".page-hero h1").textContent = t.titles[page];
  document.querySelector(".page-hero .lead").textContent = t.intro[page];
  document.querySelector(".eyebrow").textContent = t.eyebrow;
  document.querySelector(".footer-slogan").textContent = t.slogan;

  document.querySelectorAll(".site-footer [data-nav]").forEach((a) => {
    a.textContent = a.dataset.nav === "imprint" ? t.nav[7] : t.nav[8];
  });

  document.querySelector("[data-footer-hours]")?.replaceChildren(document.createTextNode(t.hours));
  document.querySelector("[data-footer-copy]")?.replaceChildren(document.createTextNode(t.footer));
  document.querySelector("#year").textContent = new Date().getFullYear();

  /* ============================================================
     سازنده‌های محتوای صفحات
     ============================================================ */
  const content = document.querySelector("#page-content");
  const section = (title, body) =>
    `<section class="section"><div class="section-head"><h2>${title}</h2></div>${body}</section>`;
  const card = (icon, title, desc) =>
    `<article class="glass card"><div class="card-icon">${icon}</div><h3>${title}</h3><p>${desc}</p></article>`;

  const hours = () =>
    `<div class="hours-list">${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
      .map((d, i) => {
        const dayName = t.nav[0] === "Startseite"
          ? ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"][i]
          : d;
        const value = i === 2 ? "09:00–12:30"
          : i === 5 ? "09:00–13:00"
          : i === 6 ? (lang === "de" ? "Geschlossen" : "Closed")
          : "09:00–12:30 · 14:30–18:00";
        return `<div class="hours-row"><span>${dayName}</span><b>${value}</b></div>`;
      }).join("")}</div>`;

  const brandGrid = (filter = "all") =>
    `<div class="brand-grid">${brands
      .filter((b) => filter === "all" || b[2] === filter || b[2] === "both")
      .map((b) => `<a class="glass brand-card" href="${b[1]}" target="_blank" rel="noopener noreferrer"><span>${b[0]}</span><small>${lang === "de" ? "Offizielle Website ↗" : "Official website ↗"}</small></a>`)
      .join("")}</div>`;

  /* ============================================================
     رندر محتوای هر صفحه
     ============================================================ */
  if (page === 0) {
    // صفحه اصلی
    content.innerHTML = `
      <section class="glass hero-panel">
        <div class="eyebrow">${t.eyebrow}</div>
        <h2>${t.titles[0]}</h2>
        <p>${t.slogan}</p>
        <p>${t.intro[0]}</p>
        <a class="button" href="${lang === "en" ? "contact.html" : "kontakt.html"}">${t.cta} <span>↗</span></a>
        <div class="hero-clock" id="live-clock" role="img" aria-label="Live clock">
          <span class="clock-num n12">XII</span>
          <span class="clock-num n3">III</span>
          <span class="clock-num n6">VI</span>
          <span class="clock-num n9">IX</span>
          <div class="hand hand-hour" id="hand-hour"></div>
          <div class="hand hand-minute" id="hand-minute"></div>
          <div class="hand hand-second" id="hand-second"></div>
          <div class="clock-dot"></div>
        </div>
      </section>
      ${section(t.services, `<div class="grid">${card("◷", t.serviceTitles[0], t.serviceTexts[0])}${card("✧", t.serviceTitles[1], t.serviceTexts[1])}${card("◇", t.serviceTitles[2], t.serviceTexts[2])}</div>`)}
      ${section(t.nav[2], `<div class="brand-strip">${brands.map((b) => `<span class="brand-chip">${b[0]}</span>`).join("")}</div>`)}
      <div class="split section">
        <article class="glass card">
          <div class="eyebrow">1881 — ${new Date().getFullYear()}</div>
          <h2>${lang === "de" ? "Vier Generationen" : "Four generations"}</h2>
          <p>${t.slogan}</p>
        </article>
        <article class="glass card">
          <h2>${t.hours}</h2>
          ${hours()}
          <p id="today-status" class="status-inline"></p>
        </article>
      </div>
      ${section(t.notice, `<div class="glass notice"><span>✦</span><p>${t.noticeText}</p></div>`)}
      ${section(t.nav[5], `<div class="glass card contact-cta"><p>Markt 16 · 50374 Erftstadt-Lechenich</p><a class="button" href="${lang === "en" ? "contact.html" : "kontakt.html"}">${t.cta}</a></div>`)}
    `;
  } else if (page === 1) {
    // کارگاه
    content.innerHTML =
      section(t.titles[1], `<div class="glass card"><p>${t.intro[1]}</p><div class="service-list">${t.workshopItems.map((x, i) => `<div><span class="gold-num">0${i + 1}</span>${x}</div>`).join("")}</div></div>`) +
      section(lang === "de" ? "Der Reparaturprozess" : "The repair process", `<div class="steps">${t.steps.map((x, i) => `<div class="glass step"><b>0${i + 1}</b><p>${x}</p></div>`).join("")}</div>`);
  } else if (page === 2) {
    // برندها
    content.innerHTML = `<div class="filter-row"><button class="filter active" data-filter="all">${t.all}</button><button class="filter" data-filter="watch">${t.watches}</button><button class="filter" data-filter="jewelry">${t.jewelry}</button></div>${brandGrid()}`;
  } else if (page === 3) {
    // فروشگاه
    content.innerHTML =
      section(lang === "de" ? "Einblicke" : "A glimpse inside", `<div class="photo-grid"><div class="photo-placeholder large">UHREN ESSER <span>1881</span></div><div class="photo-placeholder">MEISTERWERKSTATT</div><div class="photo-placeholder">MARKT 16</div></div>`) +
      section(lang === "de" ? "Beratung mit Zeit" : "Advice with time", `<div class="glass card"><p>${lang === "de" ? "Ob zeitloser Klassiker, modernes Design oder ein besonderes Schmuckstück – wir beraten Sie gerne." : "Whether timeless classic, modern design or a special piece of jewelry – we are happy to help."}</p></div>`);
  } else if (page === 4) {
    // تاریخچه
    content.innerHTML = `<div class="timeline">${t.events.map((e) => `<article class="timeline-item"><div class="timeline-year">${e[0]}</div><div class="glass timeline-card">${e[1]}</div></article>`).join("")}</div>`;
  } else if (page === 5) {
    // تماس
    content.innerHTML = `
      <div class="split">
        <article class="glass card">
          <h2>${t.nav[5]}</h2>
          <p>Markt 16<br>50374 Erftstadt-Lechenich<br>Deutschland</p>
          <p><b>${lang === "de" ? "Telefon" : "Phone"}:</b> <a href="tel:+4922355727">02235 - 57 27</a><br><b>Fax:</b> 02235 - 46 87 85</p>
          <p><b>${lang === "de" ? "Öffnungszeiten" : "Opening hours"}</b></p>
          ${hours()}
        </article>
        <article class="glass card">
          <h2>${t.contactForm}</h2>
          <form id="contact-form" method="POST" action="https://api.web3forms.com/submit">
            <input type="hidden" name="access_key" value="db62d906-dd49-4e7b-bdb5-c7c1304e8e46">
            <input type="hidden" name="subject" value="Website enquiry — Uhren Esser">
            <input type="hidden" name="from_name" value="Uhren Esser Website">
            <label>${t.name}<input required name="name" autocomplete="name"></label>
            <label>${t.email}<input required type="email" name="email" autocomplete="email"></label>
            <label>${t.message}<textarea required name="message" rows="4"></textarea></label>
            <label class="check"><input type="checkbox" required name="consent"> ${t.consent}</label>
            <button class="button" type="submit">${t.send}</button>
            <p class="form-note">${lang === "de" ? "Ihre Nachricht wird sicher übermittelt." : "Your message is transmitted securely."}</p>
          </form>
        </article>
      </div>
      ${section(t.nav[5], `<div class="glass map-consent"><p>${t.mapConsent}</p><button class="button" id="load-map">${t.map}</button><div id="map-frame"></div></div>`)}
    `;
  } else if (page === 6) {
    // رسانه‌ها
    content.innerHTML = section(t.titles[6], `<div class="glass card empty-media"><div class="card-icon">▤</div><h3>${lang === "de" ? "Medien folgen" : "Media coming soon"}</h3><p>${lang === "de" ? "Dieser Bereich ist vorbereitet. Bitte ergänzen Sie Ihre aktuellen PDF-Dateien und Bildmaterialien im Ordner assets/images/media." : "This section is ready. Add current PDF files and images to assets/images/media."}</p></div>`);
  } else if (page === 7) {
    // Impressum
    content.innerHTML = `<article class="glass legal-card">
      <h2>${lang === "de" ? "Angaben gemäß § 5 DDG" : "Information pursuant to § 5 DDG"}</h2>
      <p><b>Uhren Esser</b><br>G. Javadi<br>Markt 16<br>50374 Erftstadt-Lechenich<br>Deutschland</p>
      <p>Telefon: 02235 - 57 27<br>Fax: 02235 - 46 87 85</p>
      <p>${t.tax}</p>
      <p>${t.vat}</p>
      <h2>${lang === "de" ? "Verantwortlich für den Inhalt" : "Responsible for content"}</h2>
      <p>G. Javadi · Markt 16 · 50374 Erftstadt-Lechenich</p>
      <h2>${lang === "de" ? "Haftung für Inhalte" : "Liability for content"}</h2>
      <p>${lang === "de" ? "Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität übernehmen wir keine Gewähr." : "The contents of this website have been prepared with the greatest possible care. We cannot guarantee accuracy, completeness or timeliness."}</p>
    </article>`;
  } else if (page === 8) {
    // Datenschutz
    content.innerHTML = `<article class="glass legal-card">
      <p>${t.intro[8]}</p>
      <h2>${t.rights}</h2>
      <p>${t.rightsText}</p>
      <h2>Google Maps</h2>
      <p>${lang === "de" ? "Google Maps wird erst nach Ihrer aktiven Einwilligung geladen. Dabei können personenbezogene Daten an Google LLC in den USA übertragen werden. Die Übermittlung erfolgt – soweit anwendbar – auf Grundlage des EU-US Data Privacy Framework oder geeigneter Garantien wie Standardvertragsklauseln." : "Google Maps is loaded only after your active consent. Personal data may then be transferred to Google LLC in the USA, where applicable under the EU-US Data Privacy Framework or safeguards such as Standard Contractual Clauses."}</p>
      <h2>${lang === "de" ? "SSL-/TLS-Verschlüsselung" : "SSL/TLS encryption"}</h2>
      <p>${lang === "de" ? "Diese Website sollte ausschließlich über HTTPS ausgeliefert werden. Eine verschlüsselte Verbindung schützt übertragene Daten vor dem Zugriff Dritter." : "This website should be served exclusively over HTTPS. Encryption protects transmitted data from third-party access."}</p>
      <h2>${lang === "de" ? "Datenschutzkontakt" : "Data protection contact"}</h2>
      <p>${t.dpo}</p>
      <h2>${lang === "de" ? "Kontaktformular" : "Contact form"}</h2>
      <p>${lang === "de" ? "Wenn Sie uns kontaktieren, verwenden wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage. Bitte senden Sie keine sensiblen Daten." : "If you contact us, we use your details only to handle your enquiry. Please do not send sensitive information."}</p>
    </article>`;
  }

  /* ============================================================
     فیلتر برندها
     ============================================================ */
  const filterBtns = document.querySelectorAll("[data-filter]");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelector(".brand-grid").innerHTML =
      brandGrid(btn.dataset.filter).replace(/^<div class="brand-grid">|<\/div>$/g, "");
  }));

  /* ============================================================
    فرم تماس — Web3Forms (ارسال واقعی ایمیل)
    ============================================================ */
  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const note = form.querySelector(".form-note");
    const originalText = btn.textContent;

    btn.disabled = true;
    btn.textContent = lang === "de" ? "Wird gesendet…" : "Sending…";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form),
      });
      const data = await res.json();

      if (data.success) {
        form.reset();
        if (note) note.textContent = lang === "de"
          ? "✓ Vielen Dank! Ihre Nachricht wurde gesendet."
          : "✓ Thank you! Your message has been sent.";
        if (note) note.style.color = "var(--status-open-fg)";
      } else {
        if (note) note.textContent = lang === "de"
          ? "✗ Senden fehlgeschlagen. Bitte versuchen Sie es erneut."
          : "✗ Sending failed. Please try again.";
        if (note) note.style.color = "var(--status-closed-fg)";
      }
    } catch (err) {
      if (note) note.textContent = lang === "de"
        ? "✗ Netzwerkfehler. Bitte später erneut versuchen."
        : "✗ Network error. Please try again later.";
      if (note) note.style.color = "var(--status-closed-fg)";
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });

  /* ============================================================
     بارگذاری نقشه با رضایت کاربر
     ============================================================ */
  document.querySelector("#load-map")?.addEventListener("click", () => {
    document.querySelector("#map-frame").innerHTML =
      '<iframe title="Uhren Esser location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Markt%2016%2C%2050374%20Erftstadt-Lechenich&output=embed"></iframe>';
    document.querySelector("#load-map").remove();
  });

  /* ============================================================
     منوی موبایل
     ============================================================ */
  const menu = document.querySelector(".menu-toggle");
  menu?.addEventListener("click", () => {
    const nav = document.querySelector(".main-nav");
    nav.classList.toggle("show");
    menu.setAttribute("aria-expanded", nav.classList.contains("show") ? "true" : "false");
  });

  /* ============================================================
     وضعیت باز/بسته بودن فروشگاه
     ============================================================ */
  const openNow = () => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" }));
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    let ranges = [];
    if ([1, 2, 4, 5].includes(day)) ranges = [[540, 750], [870, 1080]];
    if (day === 3) ranges = [[540, 750]];
    if (day === 6) ranges = [[540, 780]];
    if (day === 1 && now >= new Date("2026-12-01T00:00:00+01:00")) ranges = [[540, 750], [870, 1080]];
    if (now.toDateString() === "Thu Dec 31 2026") ranges = [[540, 750]];
    if (now.toDateString() === "Sat Jan 2 2027") ranges = [];
    return ranges.some((r) => mins >= r[0] && mins < r[1]);
  };

  const status = document.querySelector("#open-status");
  const updateStatus = () => {
    const isOpen = openNow();
    status.textContent = "● " + (isOpen ? t.open : t.closed);
    status.classList.toggle("closed", !isOpen);
    const today = document.querySelector("#today-status");
    if (today) today.textContent = status.textContent;
  };
  updateStatus();
  setInterval(updateStatus, 30000);

  /* ============================================================
     ساعت کاری فوتر
     ============================================================ */
  const footerHours = document.querySelector("#footer-hours");
  if (footerHours) footerHours.innerHTML = hours();

  document.querySelectorAll(".main-nav a").forEach((a) => a.setAttribute("aria-label", a.textContent));

  /* ============================================================
     ساعت آنالوگ زنده — از ساعت/منطقه زمانی/زبان دستگاه بازدیدکننده
     ============================================================ */
  const handHour = document.querySelector("#hand-hour");
  const handMinute = document.querySelector("#hand-minute");
  const handSecond = document.querySelector("#hand-second");
  const liveClock = document.querySelector("#live-clock");

  if (handHour && handMinute && handSecond) {
    const deviceLocale = navigator.language || "de-DE";
    const updateClock = () => {
      const now = new Date();
      const h = now.getHours() % 12;
      const m = now.getMinutes();
      const s = now.getSeconds();
      const ms = now.getMilliseconds();
      const secDeg = (s + ms / 1000) * 6;
      const minDeg = (m + s / 60) * 6;
      const hourDeg = (h + m / 60) * 30;
      handHour.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
      handMinute.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
      handSecond.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
      if (liveClock) liveClock.setAttribute("aria-label", now.toLocaleTimeString(deviceLocale));
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ============================================================
    Dock ساعت به گوشه پایین-راست وقتی از دید خارج شد (فقط موبایل)
    از یک sentinel نامرئی استفاده می‌کنیم تا از حلقه‌ی flicker جلوگیری شود
    ============================================================ */
  const clockEl = document.querySelector("#live-clock");
  const clockParent = clockEl ? clockEl.parentElement : null;

  if (clockEl && clockParent && "IntersectionObserver" in window) {
    const isMobile = () => window.matchMedia("(max-width: 640px)").matches;

    // sentinel: یک عنصر نامرئی در جای اصلی ساعت
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText =
      "position:absolute;right:14px;top:14px;width:64px;height:64px;pointer-events:none;visibility:hidden;";
    clockParent.appendChild(sentinel);

    let docked = false;

    const dock = () => {
      if (docked) return;
      docked = true;
      if (clockEl.parentElement !== document.body) {
        document.body.appendChild(clockEl);
      }
      clockEl.classList.add("clock-docked");
    };

    const undock = () => {
      if (!docked) return;
      docked = false;
      clockEl.classList.remove("clock-docked");
      if (clockEl.parentElement !== clockParent) {
        clockParent.appendChild(clockEl);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!isMobile()) { undock(); return; }
        // بر اساس sentinel تصمیم بگیر، نه خود ساعت
        if (!entry.isIntersecting) {
          dock();
        } else {
          undock();
        }
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(sentinel);

    // در دسکتاپ یا ریسایز، حالت dock را پاک کن
    window.addEventListener("resize", () => {
      if (!isMobile()) undock();
    });
  }

  /* ============================================================
     تغییر تم روز/شب — انتخاب کاربر را ذخیره می‌کند،
     وگرنه از تنظیمات دستگاه پیروی می‌کند
     ============================================================ */
  const themeToggle = document.querySelector("#theme-toggle");
  const themeIcon = document.querySelector("#theme-icon");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (mode) => {
    document.documentElement.setAttribute("data-theme", mode);
    if (themeIcon) themeIcon.textContent = mode === "dark" ? "☀" : "☾";
    if (themeToggle) themeToggle.setAttribute("aria-label", mode === "dark" ? t.themeToLight : t.themeToDark);
    if (themeToggle) themeToggle.title = mode === "dark" ? t.themeToLight : t.themeToDark;
    if (metaThemeColor) metaThemeColor.setAttribute("content", mode === "dark" ? "#0b0f15" : "#fafaf8");
  };

  const savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme || (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"));

  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
})();