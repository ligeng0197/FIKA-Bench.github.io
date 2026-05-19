const TAXONOMY = [
  {
    id: "culture",
    name: "Culture",
    zh: "文化",
    count: 93,
    color: "#c13f3a",
    subcategories: [
      { id: "artifact", name: "Artifact", zh: "文物", count: 44 },
      { id: "landmark", name: "Landmark", zh: "地标", count: 36 },
      { id: "venue", name: "Venue", zh: "场馆", count: 10 },
      { id: "character", name: "Character", zh: "人物", count: 3 },
    ],
  },
  {
    id: "transport",
    name: "Transport",
    zh: "交通",
    count: 80,
    color: "#315d8d",
    subcategories: [
      { id: "aircraft", name: "Aircraft", zh: "飞机", count: 43 },
      { id: "car", name: "Car", zh: "汽车", count: 31 },
      { id: "electric-vehicle", name: "Electric Vehicle", zh: "电车", count: 5 },
      { id: "motorcycle", name: "Motorcycle", zh: "机车", count: 1 },
    ],
  },
  {
    id: "nature",
    name: "Nature",
    zh: "自然",
    count: 72,
    color: "#2f745c",
    subcategories: [
      { id: "plant", name: "Plant", zh: "植物", count: 46 },
      { id: "animal", name: "Animal", zh: "动物", count: 17 },
      { id: "mineral", name: "Mineral", zh: "矿物", count: 9 },
    ],
  },
  {
    id: "product",
    name: "Product",
    zh: "商品",
    count: 66,
    color: "#a86f20",
    subcategories: [
      { id: "equipment", name: "Equipment", zh: "器材", count: 15 },
      { id: "apparel", name: "Apparel", zh: "服饰", count: 15 },
      { id: "household", name: "Household", zh: "日用", count: 11 },
      { id: "electronics", name: "Electronics", zh: "数码", count: 9 },
      { id: "infrastructure", name: "Infrastructure", zh: "设施", count: 9 },
      { id: "food", name: "Food", zh: "食品", count: 7 },
    ],
  },
];

const TOTAL = TAXONOMY.reduce((sum, item) => sum + item.count, 0);
const SVG_NS = "http://www.w3.org/2000/svg";

function polarToCartesian(cx, cy, radius, angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleRad),
    y: cy + radius * Math.sin(angleRad),
  };
}

function donutPath(cx, cy, innerRadius, outerRadius, startAngle, endAngle) {
  const outerStart = polarToCartesian(cx, cy, outerRadius, endAngle);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, startAngle);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 1 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ");
}

function mixColor(hex, ratio) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const mix = (channel) => Math.round(channel + (255 - channel) * ratio);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

function formatShare(count) {
  return `${((count / TOTAL) * 100).toFixed(2)}% of the benchmark`;
}

function setActive(selector) {
  document.querySelectorAll(".taxonomy-ring, .taxonomy-subring").forEach((node) => {
    node.classList.toggle("is-active", node.dataset.key === selector);
  });
}

function renderDetails(category, subcategory = null) {
  const name = document.getElementById("taxonomyName");
  const summary = document.getElementById("taxonomySummary");
  const count = document.getElementById("taxonomyCount");
  const share = document.getElementById("taxonomyShare");
  const subcats = document.getElementById("taxonomySubcats");
  const selected = subcategory || category;

  name.textContent = `${selected.name} / ${selected.zh}`;
  count.textContent = selected.count;
  share.textContent = formatShare(selected.count);
  summary.textContent = subcategory
    ? `${subcategory.count} samples in ${category.name} / ${category.zh}.`
    : `${category.count} samples across ${category.subcategories.map((item) => item.name).join(", ")}.`;

  subcats.innerHTML = "";
  category.subcategories.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "subcat-item";
    const dot = document.createElement("span");
    dot.className = "subcat-dot";
    dot.style.background = mixColor(category.color, 0.12 + index * 0.09);
    const label = document.createElement("span");
    label.className = "subcat-name";
    label.textContent = `${item.name} / ${item.zh}`;
    const value = document.createElement("span");
    value.className = "subcat-count";
    value.textContent = item.count;
    row.append(dot, label, value);
    subcats.append(row);
  });

  setActive(subcategory ? `${category.id}:${subcategory.id}` : category.id);
}

function addSegment(parent, options) {
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", donutPath(320, 320, options.innerRadius, options.outerRadius, options.start, options.end));
  path.setAttribute("fill", options.fill);
  path.setAttribute("class", options.className);
  path.setAttribute("tabindex", "0");
  path.setAttribute("role", "button");
  path.setAttribute("aria-label", options.label);
  path.dataset.key = options.key;
  path.addEventListener("mouseenter", options.onSelect);
  path.addEventListener("focus", options.onSelect);
  path.addEventListener("click", options.onSelect);
  path.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      options.onSelect();
    }
  });
  parent.append(path);
}

function addSvgText(parent, options) {
  const label = document.createElementNS(SVG_NS, "text");
  label.setAttribute("x", options.x);
  label.setAttribute("y", options.y);
  label.setAttribute("text-anchor", "middle");
  label.setAttribute("dominant-baseline", "middle");
  label.setAttribute("class", options.className);
  label.textContent = options.text;
  parent.append(label);
}

function renderChart() {
  const root = document.getElementById("taxonomySegments");
  if (!root) {
    return;
  }

  let angle = -90;
  const categoryGap = 1.2;
  const subGap = 0.45;
  const categoryLabels = [];
  const subcategoryLabels = [];

  TAXONOMY.forEach((category) => {
    const span = (category.count / TOTAL) * 360;
    const categoryStart = angle + categoryGap / 2;
    const categoryEnd = angle + span - categoryGap / 2;

    let subAngle = categoryStart;
    category.subcategories.forEach((subcategory, index) => {
      const subSpan = ((categoryEnd - categoryStart) * subcategory.count) / category.count;
      const subStart = subAngle + subGap / 2;
      const subEnd = subAngle + subSpan - subGap / 2;
      addSegment(root, {
        innerRadius: 222,
        outerRadius: 302,
        start: subStart,
        end: subEnd,
        fill: mixColor(category.color, 0.08 + index * 0.08),
        className: "taxonomy-subring",
        key: `${category.id}:${subcategory.id}`,
        label: `${subcategory.name} / ${subcategory.zh}`,
        onSelect: () => renderDetails(category, subcategory),
      });
      if (subcategory.count >= 10) {
        const midAngle = (subStart + subEnd) / 2;
        const pos = polarToCartesian(320, 320, 264, midAngle);
        subcategoryLabels.push({
          x: pos.x,
          y: pos.y,
          text: subcategory.name,
          className: "taxonomy-sub-label",
        });
      }
      subAngle += subSpan;
    });

    addSegment(root, {
      innerRadius: 112,
      outerRadius: 210,
      start: categoryStart,
      end: categoryEnd,
      fill: category.color,
      className: "taxonomy-ring",
      key: category.id,
      label: `${category.name} / ${category.zh}`,
      onSelect: () => renderDetails(category),
    });
    const categoryMid = (categoryStart + categoryEnd) / 2;
    const namePos = polarToCartesian(320, 320, 160, categoryMid);
    categoryLabels.push({
      x: namePos.x,
      y: namePos.y,
      text: category.name,
      className: "taxonomy-label",
    });
    angle += span;
  });

  categoryLabels.forEach((item) => addSvgText(root, item));
  subcategoryLabels.forEach((item) => addSvgText(root, item));
  renderDetails(TAXONOMY[0]);
}

renderChart();
