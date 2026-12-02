"use strict";

(() => {
  const title = document.getElementById("site-title");
  const description = document.getElementById("site-description");
  const footer = document.getElementById("footer-label");
  const categories = document.getElementById("categories");
  const search = document.getElementById("search");
  const counter = document.getElementById("counter");
  const empty = document.getElementById("empty");

  // Keep the configured title intact while separating the editorial headline.
  const [lead, ...rest] = String(siteConfig.title).trim().split(/\s+/);
  const mainTitle = document.createElement("span");
  mainTitle.className = "title-main";
  mainTitle.textContent = lead;
  const subTitle = document.createElement("span");
  subTitle.className = "title-rest";
  subTitle.textContent = rest.join(" ");
  title.replaceChildren(mainTitle, document.createTextNode(" "), subTitle);
  description.textContent = siteConfig.description;
  footer.textContent = siteConfig.title;
  document.title = `${siteConfig.title} · Panel de accesos`;
  document.getElementById("year").textContent = new Date().getFullYear();

  const normalize = (value) => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
  const element = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };

  function vectorIcon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const attributes = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.7", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", focusable: "false" };
    Object.entries(attributes).forEach(([key, value]) => svg.setAttribute(key, value));
    // Only the local, trusted Lucide registry supplies SVG markup; links.js never supplies markup.
    const key = Object.hasOwn(accessIcons, name) ? name : "arrow-up-right";
    svg.innerHTML = accessIcons[key];
    return svg;
  }

  function makeCard(link) {
    let href;
    try {
      const parsed = new URL(link.url);
      if (parsed.protocol !== "https:") throw new Error("Se requiere HTTPS");
      href = parsed.href;
    } catch {
      return null;
    }
    const card = element("a", "access-card");
    card.href = href;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute("aria-label", `${link.name}: ${link.description || ""} (abre en una pestaña nueva)`);
    const icon = element("span", "card-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.append(vectorIcon(link.icon));
    const name = element("span", "card-name", link.name);
    const external = element("span", "external-icon");
    external.setAttribute("aria-hidden", "true");
    external.append(vectorIcon("arrow-up-right"));
    card.append(icon, name, external);
    return card;
  }

  function render(query = "") {
    const needle = normalize(query);
    const fragment = document.createDocumentFragment();
    let count = 0;
    siteConfig.categories.forEach((category, index) => {
      const matching = category.links.filter((link) => normalize(`${link.name} ${link.description || ""} ${category.name} ${category.description || ""}`).includes(needle));
      if (!matching.length) return;
      const section = element("section", "category");
      const heading = element("div", "category-heading");
      const label = element("h2", "category-title");
      label.id = `category-${index}`;
      label.textContent = category.name;
      const categoryNumber = element("span", "category-number", String(index + 1).padStart(2, "0"));
      categoryNumber.setAttribute("aria-hidden", "true");
      section.setAttribute("aria-labelledby", label.id);
      const cards = element("div", "card-grid");
      matching.forEach((link) => {
        const card = makeCard(link);
        if (card) { cards.append(card); count++; }
      });
      if (cards.childElementCount) {
        const categoryCount = element("span", "category-count", `${String(cards.childElementCount).padStart(2, "0")} ${cards.childElementCount === 1 ? "acceso" : "accesos"}`);
        categoryCount.setAttribute("aria-hidden", "true");
        heading.append(categoryNumber, label, categoryCount);
        section.append(heading, cards);
        fragment.append(section);
      }
    });
    categories.replaceChildren(fragment);
    counter.textContent = `${count} ${count === 1 ? "acceso disponible" : "accesos disponibles"}`;
    empty.hidden = count !== 0;
  }

  search.addEventListener("input", () => render(search.value));
  render();
})();
