// Invitation template data. Add each finished design image in its image field.
const templates = [
  {
    slug: "temple-archway",
    name: "Temple Archway",
    category: "HINDU · HERITAGE · JAIPUR",
    couple: "Aarav & Meera",
    date: "14 NOV 2026",
    venue: "Rambagh Palace, Jaipur",
    accent: "#8f2438",
    surface: "linear-gradient(165deg, #fff8eb 0%, #f5e2c2 100%)",
    ink: "#4a1726",
    gold: "#b9823a",
    note: "Two souls, one timeless journey."
  },
  {
    slug: "marigold-arch",
    name: "Marigold Arch",
    category: "HALDI · FESTIVE · UDAIPUR",
    couple: "Kabir & Diya",
    date: "22 NOV 2026",
    venue: "Jagmandir Island, Udaipur",
    accent: "#b45309",
    surface: "linear-gradient(165deg, #fff9ec 0%, #fae3b4 100%)",
    ink: "#4a2511",
    gold: "#c67d1e",
    note: "A sunlit celebration wrapped in marigolds."
  },
  {
    slug: "coastal-bloom",
    name: "Coastal Bloom Elegance",
    category: "BOTANICAL · COASTAL · GOA",
    couple: "Rohan & Ananya",
    date: "05 DEC 2026",
    venue: "Taj Fort Aguada, Goa",
    accent: "#2d5f5d",
    surface: "linear-gradient(165deg, #f9fbf9 0%, #e5efe9 100%)",
    ink: "#1f3c3b",
    gold: "#b38756",
    note: "Salt air, soft blooms, and sacred vows."
  },
  {
    slug: "royal-mandap",
    name: "Royal Mandap Elegance",
    category: "PALACE · MANDAP · JODHPUR",
    couple: "Vikramaditya & Tara",
    date: "12 DEC 2026",
    venue: "Umaid Bhawan, Jodhpur",
    accent: "#d8ae6e",
    surface: "linear-gradient(165deg, #53172f 0%, #310d1b 100%)",
    ink: "#faebd9",
    gold: "#d8ae6e",
    note: "A regal celebration, thoughtfully composed."
  },
  {
    slug: "rose-medallion",
    name: "Rose Medallion",
    category: "SANGEET · MODERN · MUMBAI",
    couple: "Dev & Kavya",
    date: "19 DEC 2026",
    venue: "Taj Lands End, Mumbai",
    accent: "#9e3357",
    surface: "linear-gradient(165deg, #fdf3f5 0%, #f3d7df 100%)",
    ink: "#431a29",
    gold: "#b78459",
    note: "Modern romance framed in heirloom rose."
  },
  {
    slug: "ivory-garden",
    name: "Ivory Garden",
    category: "INTIMATE · GARDEN · MUSSOORIE",
    couple: "Siddharth & Naina",
    date: "09 JAN 2027",
    venue: "Savoy Estate, Mussoorie",
    accent: "#4e6146",
    surface: "linear-gradient(165deg, #fcfaf4 0%, #ece8dc 100%)",
    ink: "#2d3529",
    gold: "#a78b5b",
    note: "An intimate mountain garden gathering."
  },
  {
    slug: "saffron-vows",
    name: "Saffron Vows",
    category: "TRADITIONAL · VEDIC · VARANASI",
    couple: "Arjun & Rhea",
    date: "24 JAN 2027",
    venue: "BrijRama Palace, Varanasi",
    accent: "#9c341d",
    surface: "linear-gradient(165deg, #fff5eb 0%, #f5d8bf 100%)",
    ink: "#4b1b12",
    gold: "#c2843a",
    note: "Ancient rituals, warm brass, and quiet devotion."
  },
  {
    slug: "pearl-palace",
    name: "Pearl Palace",
    category: "NIZAMI · CLASSIC · HYDERABAD",
    couple: "Vivaan & Ishita",
    date: "06 FEB 2027",
    venue: "Falaknuma Palace, Hyderabad",
    accent: "#70533f",
    surface: "linear-gradient(165deg, #fcfaf7 0%, #efe6db 100%)",
    ink: "#3a2920",
    gold: "#b89563",
    note: "Lustrous ivory stationery for a grand evening."
  },
  {
    slug: "lotus-letter",
    name: "Lotus Letter",
    category: "MINIMAL · SERENE · KERALA",
    couple: "Pranav & Ira",
    date: "18 FEB 2027",
    venue: "Kumarakom Lake, Kerala",
    accent: "#8e405b",
    surface: "linear-gradient(165deg, #fdf6f8 0%, #f1dfe5 100%)",
    ink: "#411d2b",
    gold: "#ba8c65",
    note: "Quiet letterpress charm on warm cotton paper."
  },
  {
    slug: "velvet-mehfil",
    name: "Velvet Mehfil",
    category: "EVENING · RECEPTION · LUCKNOW",
    couple: "Zayd & Noor",
    date: "27 FEB 2027",
    venue: "Taj Mahal, Lucknow",
    accent: "#dfb978",
    surface: "linear-gradient(165deg, #1b362d 0%, #10211c 100%)",
    ink: "#f7eedf",
    gold: "#dfb978",
    note: "Candlelit music, poetry, and midnight florals."
  }
];

// Shared DOM and WhatsApp helpers.
const whatsappIconPath = "M20.52 3.48A11.78 11.78 0 0 0 12.13 0C5.58 0 .24 5.34.24 11.9c0 2.1.55 4.15 1.6 5.96L.14 24l6.3-1.65a11.85 11.85 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.34 11.88-11.9 0-3.17-1.23-6.15-3.49-8.42ZM12.13 21.8h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z";

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function svgNode(tag, className) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  if (className) element.setAttribute("class", className);
  return element;
}
function createWhatsAppIcon() {
  const icon = svgNode("svg", "wa-icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const path = svgNode("path");
  path.setAttribute("d", whatsappIconPath);
  icon.appendChild(path);
  return icon;
}

function waUrl(template) {
  const message = "Hi Bandhan Blooms! I would like to book the " + template.name + " invitation design.";
  return "https://wa.me/917248592132?text=" + encodeURIComponent(message);
}

// Phone invitation preview and reusable design card.
function createPhonePreview(template) {
  const frame = node("div", "phone-frame");
  const screen = node("div", "phone-screen");

  if (template.image) {
    const photo = node("img", "template-photo");
    photo.alt = template.name + " wedding invitation preview";
    photo.loading = "lazy";
    photo.decoding = "async";
    photo.src = template.image;
    screen.appendChild(photo);
  } else {
    const mock = node("div", "tpl-preview");
    mock.style.setProperty("--tpl-surface", template.surface);
    mock.style.setProperty("--tpl-ink", template.ink);
    mock.style.setProperty("--tpl-accent", template.accent);
    mock.style.setProperty("--tpl-gold", template.gold);

    const arch = node("div", "tpl-arch");
    const initials = template.couple
      .split("&")
      .map((part) => part.trim()[0])
      .join(" & ");

    arch.appendChild(node("span", "tpl-eyebrow", "SHUBH VIVAH"));
    if (template.slug === "temple-archway") {
      const crest = node("img", "tpl-crest");
      crest.src = "assets/mandir-crest.png";
      crest.alt = "";
      crest.loading = "lazy";
      arch.appendChild(crest);
    } else {
      arch.appendChild(node("span", "tpl-monogram", initials));
    }
    arch.append(
      node("strong", "tpl-couple", template.couple),
      node("span", "tpl-rule"),
      node("span", "tpl-date", template.date),
      node("span", "tpl-venue", template.venue),
      node("span", "tpl-rsvp", "INVITATION · RSVP")
    );
    mock.appendChild(arch);
    screen.appendChild(mock);
  }

  frame.appendChild(node("span", "phone-notch"));
  frame.appendChild(screen);
  return frame;
}

function createTemplateCard(template) {
  const card = node("article", "template-card");
  card.dataset.slug = template.slug;

  const preview = node("div", "template-preview");
  preview.appendChild(createPhonePreview(template));

  const play = node("button", "play-button");
  play.type = "button";
  play.setAttribute("aria-label", "Show options for " + template.name);
  const playIcon = svgNode("svg");
  playIcon.setAttribute("viewBox", "0 0 24 24");
  playIcon.setAttribute("aria-hidden", "true");
  const playPath = svgNode("path");
  playPath.setAttribute("d", "M8 5.5v13l10-6.5z");
  playIcon.appendChild(playPath);
  play.appendChild(playIcon);
  play.addEventListener("click", () => card.classList.toggle("actions-open"));
  preview.appendChild(play);

  const actions = node("div", "template-actions");
  const demo = node("a", "demo-action", "LIVE DEMO");
  demo.href = "demo.html?design=" + encodeURIComponent(template.slug);
  demo.target = "_blank";
  demo.rel = "noopener";

  const book = node("a", "book-action");
  book.href = waUrl(template);
  book.target = "_blank";
  book.rel = "noopener";
  book.append(createWhatsAppIcon(), node("span", "", "BOOK NOW"));

  actions.append(demo, book);
  preview.appendChild(actions);
  card.appendChild(preview);

  const meta = node("div", "template-meta");
  meta.appendChild(node("p", "template-category", template.category));
  meta.appendChild(node("h3", "template-title", template.name));
  meta.appendChild(node("p", "template-subtitle", "PERSONALIZABLE INVITATION"));
  card.appendChild(meta);
  return card;
}

// Header, mobile navigation, and active section links.
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

const menu = document.querySelector("#menu");
const sidebar = document.querySelector("#sidebar");
const scrim = document.querySelector("#scrim");
const navLinks = [...document.querySelectorAll(".nav, .top-nav-link")];

if (menu && sidebar && scrim) {
  function setMenu(open) {
    sidebar.classList.toggle("open", open);
    scrim.classList.toggle("visible", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  scrim.addEventListener("click", () => setMenu(false));
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

const sections = [...document.querySelectorAll("main section[id]")];
if (navLinks.length && sections.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.hash === "#" + entry.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
}

// Subtle ambient rose-silk motes.
const petalLayer = document.querySelector(".petal-layer");
if (petalLayer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let index = 0; index < 10; index += 1) {
    const petal = node("span", "rose-petal");
    petal.style.left = ((index * 37 + 8) % 94) + "%";
    petal.style.setProperty("--petal-size", (9 + (index % 4) * 2) + "px");
    petal.style.setProperty("--petal-tall", (14 + (index % 4) * 2) + "px");
    petal.style.setProperty("--petal-time", (22 + (index % 5) * 4) + "s");
    petal.style.setProperty("--petal-delay", -((index * 2.9) % 24) + "s");
    petalLayer.appendChild(petal);
  }
}

// Shared horizontal carousel controls.
function bindSlider(viewportSelector, prevSelector, nextSelector) {
  const viewport = document.querySelector(viewportSelector);
  const previous = document.querySelector(prevSelector);
  const next = document.querySelector(nextSelector);
  if (!viewport || !previous || !next) return;

  const refreshControls = () => {
    previous.disabled = viewport.scrollLeft <= 8;
    next.disabled = viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 8;
  };

  previous.addEventListener("click", () => viewport.scrollBy({ left: -viewport.clientWidth, behavior: "smooth" }));
  next.addEventListener("click", () => viewport.scrollBy({ left: viewport.clientWidth, behavior: "smooth" }));
  viewport.addEventListener("scroll", refreshControls, { passive: true });
  window.addEventListener("resize", refreshControls);
  refreshControls();
}

// Home carousel controls.
const designTrack = document.querySelector("#designTrack");
if (designTrack) {
  templates.forEach((template) => designTrack.appendChild(createTemplateCard(template)));
  bindSlider("#designViewport", "#designPrev", "#designNext");
}

// Continuous full-width testimonial auto-scroll with pause on hover/focus/touch.
(function initReviewAutoScroll() {
  const viewport = document.querySelector("#reviewViewport");
  const track = document.querySelector("#reviewTrack");
  if (!viewport || !track) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const originals = [...track.children];
  if (!originals.length) return;

  let firstClone = null;
  originals.forEach((card, index) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    if (index === 0) firstClone = clone;
    track.appendChild(clone);
  });

  viewport.classList.add("is-auto");

  let paused = false;
  let manualUntil = 0;
  let scrollPos = viewport.scrollLeft;
  let lastTime = performance.now();

  const getLoopWidth = () => (firstClone ? firstClone.offsetLeft - track.offsetLeft : track.scrollWidth / 2);

  const pause = () => {
    paused = true;
  };
  const resume = () => {
    scrollPos = viewport.scrollLeft;
    lastTime = performance.now();
    paused = false;
  };

  viewport.addEventListener("mouseenter", pause);
  viewport.addEventListener("mouseleave", resume);
  viewport.addEventListener("focusin", pause);
  viewport.addEventListener("focusout", resume);
  viewport.addEventListener("touchstart", pause, { passive: true });
  viewport.addEventListener("touchend", () => {
    manualUntil = performance.now() + 1800;
    resume();
  }, { passive: true });

  const tick = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!paused && now >= manualUntil && !document.hidden) {
      const loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        scrollPos += 40 * dt;
        if (scrollPos >= loopWidth) scrollPos -= loopWidth;
        viewport.scrollLeft = scrollPos;
      }
    } else if (now < manualUntil) {
      scrollPos = viewport.scrollLeft;
    }
    window.requestAnimationFrame(tick);
  };

  window.requestAnimationFrame(tick);
})();

// Full design library page.
const gallery = document.querySelector("#allDesignsGrid");
if (gallery) templates.forEach((template) => gallery.appendChild(createTemplateCard(template)));

// Single invitation demo page.
const demoPreview = document.querySelector("#demoPreview");
if (demoPreview) {
  const params = new URLSearchParams(window.location.search);
  const selected = templates.find((template) => template.slug === params.get("design")) || templates[0];
  demoPreview.appendChild(createPhonePreview(selected));

  const title = document.querySelector("#demoTitle");
  const category = document.querySelector("#demoCategory");
  const note = document.querySelector("#demoNote");
  const book = document.querySelector("#demoBook");

  if (title) title.textContent = selected.name;
  if (category) category.textContent = selected.category;
  if (note) note.textContent = selected.note;
  if (book) book.href = waUrl(selected);
}
