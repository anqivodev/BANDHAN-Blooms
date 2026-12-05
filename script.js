// Invitation template data. Add each finished design image in its image field.
const templates = [
  {
    slug: "temple-archway",
    name: "Temple Archway",
    category: "HINDU · TEMPLE · DESIGN",
    image: "",
    note: "Two souls, one beautiful journey."
  },
  {
    slug: "marigold-arch",
    name: "Marigold Arch",
    category: "RING · CEREMONY · VIBRANT",
    image: "",
    note: "A joyful beginning, wrapped in marigolds."
  },
  {
    slug: "coastal-bloom",
    name: "Coastal Bloom Elegance",
    category: "FLORAL · ROMANTIC · NEW",
    image: "",
    note: "Two souls bound by sacred vows."
  },
  {
    slug: "royal-mandap",
    name: "Royal Mandap Elegance",
    category: "ROYAL · MANDAP · DESIGN",
    image: "",
    note: "A royal celebration, made personal."
  },
  {
    slug: "rose-medallion",
    name: "Rose Medallion",
    category: "RING · CEREMONY · MODERN",
    image: "",
    note: "A modern love, an unforgettable day."
  },
  {
    slug: "ivory-garden",
    name: "Ivory Garden",
    category: "BOTANICAL · SOFT · TIMELESS",
    image: "",
    note: "A little garden, a lifetime of love."
  },
  {
    slug: "saffron-vows",
    name: "Saffron Vows",
    category: "HERITAGE · FESTIVE · BOLD",
    image: "",
    note: "Tradition, joy, and a promise forever."
  },
  {
    slug: "pearl-palace",
    name: "Pearl Palace",
    category: "ROYAL · CLASSIC · ELEGANT",
    image: "",
    note: "An elegant beginning to your forever."
  },
  {
    slug: "lotus-letter",
    name: "Lotus Letter",
    category: "LOTUS · MINIMAL · SERENE",
    image: "",
    note: "A quiet, beautiful kind of forever."
  },
  {
    slug: "velvet-mehfil",
    name: "Velvet Mehfil",
    category: "EVENING · CELEBRATION · ROYAL",
    image: "",
    note: "A night of love, laughter, and light."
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

// Phone image preview and reusable design card.
function createPhonePreview(template) {
  const frame = node("div", "phone-frame");
  const screen = node("div", "phone-screen");
  const photo = node("img", "template-photo");

  photo.alt = "design here";
  photo.loading = "lazy";
  photo.decoding = "async";

  if (template.image) {
    photo.src = template.image;
  } else {
    photo.classList.add("is-empty");
    screen.appendChild(node("span", "design-placeholder", "design here"));
  }

  frame.appendChild(node("span", "phone-notch"));
  screen.appendChild(photo);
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

// Floating rose petals.
const petalLayer = document.querySelector(".petal-layer");
if (petalLayer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let index = 0; index < 22; index += 1) {
    const petal = node("span", "rose-petal");
    petal.style.left = ((index * 47) % 100) + "%";
    petal.style.setProperty("--petal-size", (10 + (index % 5) * 2) + "px");
    petal.style.setProperty("--petal-tall", (17 + (index % 6) * 2) + "px");
    petal.style.setProperty("--petal-time", (16 + (index % 9) * 2) + "s");
    petal.style.setProperty("--petal-delay", -((index * 1.7) % 23) + "s");
    petalLayer.appendChild(petal);
  }
}

// Home carousel controls.
const designTrack = document.querySelector("#designTrack");
if (designTrack) {
  templates.forEach((template) => designTrack.appendChild(createTemplateCard(template)));

  const viewport = document.querySelector("#designViewport");
  const previous = document.querySelector("#designPrev");
  const next = document.querySelector("#designNext");
  const refreshControls = () => {
    previous.disabled = viewport.scrollLeft <= 2;
    next.disabled = viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 2;
  };

  previous.addEventListener("click", () => viewport.scrollBy({ left: -viewport.clientWidth, behavior: "smooth" }));
  next.addEventListener("click", () => viewport.scrollBy({ left: viewport.clientWidth, behavior: "smooth" }));
  viewport.addEventListener("scroll", refreshControls, { passive: true });
  window.addEventListener("resize", refreshControls);
  refreshControls();
}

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
