const CASE_STUDIES = [
  {
    id: "product",
    tab: "Product",
    domain: "Product / Household",
    image: "assets/case_examples/product_thermos.jpg",
    imageAlt: "A close-up photo of a metal thermos cup on a table.",
    question: "这个保温杯的内胆用的什么材质？",
    baselineAnswer: "无法确定",
    baselineOutputAnswer: "无法确定",
    baselineRationale: "图片中仅展示了保温杯的外观，没有提供关于内胆材质的标签或文字说明。",
    gold: "304不锈钢",
    datasetEvidence: "https://item.jd.com/10197819144921.html?pcdk=-Q6TBAGHWUnnU21VQjoGjy6TCyljdeguG1Jgnz76aZMm3WuBUkVVkmStpP68OZv1.3z6a.aI3x&spmTag=YTAyNDAuYjAwMzAxMy5jMDAwMDcyMTAua2V5d29yZF9lbnRlciU0MDE3Nzc1MjIwMDU3MzElMjMxNzc3NTE4NDExMjgxMTE5MDA1NDU5NCUyMzEwMTYwNTE4NDklMkNhMDI0MC5iMDAyNDkzLmMwMDAwNjkzNy5waWN0dXJlX3NlYXJjaCUyM2J1dHRvbiU0MDE3Nzc3NTIyNzMwNTIwJTIzMTc3NzUxODQxMTI4MTExOTAwNTQ1OTQlMjM4OTUxMDM0NDQlMkNhMDI0MC5iMDAzMDEzLmMwMDAwNzIxMC5rZXl3b3JkX2VudGVyJTQwMTc3NzUzMjA0NjAzNyUyMzE3Nzc1MTg0MTEyODExMTkwMDU0NTk0JTIzMTE0NDgzNjM1NiUyQ2EwMjQwLmIwMDI0OTMuYzAwMDA2OTM3LnBpY3R1cmVfc2VhcmNoJTIzYnV0dG9uJTQwMTc3NzUzMjEyNTI3NCUyMzE3Nzc1MTg0MTEyODExMTkwMDU0NTk0JTIzMTc5ODU4MTk1NyUyQ2EwMjQwLmIwMDMwMTMuYzAwMDA2MDg4LjElMjNza3VfY2FyZCU0MDE3Nzc1MzIxMzQ0NTAlMjMxNzc3NTE4NDExMjgxMTE5MDA1NDU5NCUyMzE2MTE0MjMwNTM",
    datasetEvidenceDisplay: "item.jd.com/10197819144921.html",
    baselineTrace: [
      {
        label: "Visual-only signal",
        text: "Sees a thermos cup, but no printed material label or model page is visible.",
      },
    ],
    searchTool: "reverse_image_search",
    searchInput: "image: thermos photo; engine=all; limit=10",
    searchResults: [
      {
        title: "JD product page",
        domain: "item.jd.com",
        snippet: "Parameter table contains the liner-material field.",
        image: "assets/evidence_results/product_jd_page.png",
      },
    ],
    fetchUrl: "https://item.jd.com/10197819144921.html",
    fetchDisplay: "item.jd.com/10197819144921.html",
    fetchNote: "Open the product page and inspect the material/specification area.",
    evidenceTitle: "Product specification",
    evidenceDomain: "item.jd.com",
    pageFields: [
      { label: "Section", value: "商品参数 / 规格" },
      { label: "内胆材质", value: "304不锈钢" },
      { label: "Used as answer", value: "304不锈钢" },
    ],
    agentAnswer: "304不锈钢",
  },
  {
    id: "nature",
    tab: "Nature",
    domain: "Nature / Animal",
    image: "assets/case_examples/nature_python.jpg",
    imageAlt: "A large patterned snake displayed next to a museum sign.",
    question: "这是什么动物？",
    baselineAnswer: "缅甸蟒",
    baselineOutputAnswer: "缅甸蟒",
    baselineRationale: "该蛇的体型粗壮，背部具有典型的深褐色网状斑纹，符合缅甸蟒（Python bivittatus）的形态特征。",
    gold: "网纹蟒",
    datasetEvidence: "https://baike.baidu.com/item/%E7%BD%91%E7%BA%B9%E8%9F%92/313403",
    datasetEvidenceDisplay: "baike.baidu.com/item/网纹蟒/313403",
    baselineTrace: [
      {
        label: "Visual-only signal",
        text: "Recognizes a large python, but maps it to a nearby common species.",
      },
    ],
    searchTool: "local_web_search",
    searchInput: 'query="大型蟒蛇 网状花纹 物种"; limit=10',
    searchResults: [
      {
        title: "网纹蟒 reference page",
        domain: "baike.baidu.com",
        snippet: "Species page describes the reticulated body pattern.",
        image: "assets/evidence_results/nature_baike_page.png",
      },
    ],
    fetchUrl: "https://baike.baidu.com/item/%E7%BD%91%E7%BA%B9%E8%9F%92/313403",
    fetchDisplay: "baike.baidu.com/item/网纹蟒/313403",
    fetchNote: "Fetch the species page and compare the diagnostic pattern with the image.",
    evidenceTitle: "Species reference",
    evidenceDomain: "baike.baidu.com",
    pageFields: [
      { label: "中文名", value: "网纹蟒" },
      { label: "Pattern", value: "网状 / reticulated markings" },
      { label: "Visual match", value: "body pattern + head shape" },
    ],
    agentAnswer: "网纹蟒",
  },
  {
    id: "transport",
    tab: "Transport",
    domain: "Transport / Car",
    image: "assets/case_examples/transport_f600.jpg",
    imageAlt: "Rear view of a black Dongfeng Fengxing minivan.",
    question: "What vehicle model is this?",
    baselineAnswer: "Dongfeng Fengxing Lingzhi F500",
    baselineOutputAnswer: "东风风行菱智F500",
    baselineRationale: "车尾标识明确显示了“东风风行”品牌以及“F500”车型型号。",
    gold: "Dongfeng Fengxing F600",
    datasetEvidence: "https://www.autohome.com.cn/cars/imglist-x-x-3792-39275-x-x-x-x-x-1.html#pvareaid=3454542",
    datasetEvidenceDisplay: "autohome.com.cn/cars/imglist...3792-39275",
    baselineTrace: [
      {
        label: "Visual-only signal",
        text: "Sees a Dongfeng Fengxing minivan from the rear.",
      },
    ],
    searchTool: "local_web_search",
    searchInput: 'query="Dongfeng Fengxing rear badge vertical tail lamp MPV"; limit=10',
    searchResults: [
      {
        title: "Fengxing F600 gallery",
        domain: "autohome.com.cn",
        snippet: "Gallery includes rear-view images with matching lamp and badge layout.",
        image: "assets/evidence_results/transport_autohome_page.png",
      },
    ],
    fetchUrl: "https://www.autohome.com.cn/cars/imglist-x-x-3792-39275-x-x-x-x-x-1.html#pvareaid=3454542",
    fetchDisplay: "autohome.com.cn/cars/imglist...3792-39275",
    fetchNote: "Fetch the image gallery and compare the rear badge and tail-lamp arrangement.",
    evidenceTitle: "Rear-view gallery",
    evidenceDomain: "autohome.com.cn",
    pageFields: [
      { label: "Series", value: "东风风行 / 风行F600" },
      { label: "Evidence", value: "rear badge + vertical tail lamps" },
      { label: "Used as answer", value: "Dongfeng Fengxing F600" },
    ],
    agentAnswer: "Dongfeng Fengxing F600",
  },
  {
    id: "culture",
    tab: "Culture",
    domain: "Culture / Artifact",
    image: "assets/case_examples/culture_tsuba.jpg",
    imageAlt: "A circular Japanese sword guard with an open center and decorative cutouts.",
    question: "What is the official title of this artifact or artwork?",
    baselineAnswer: "Tsuba with Eight Trigrams",
    baselineOutputAnswer: "Tsuba with Eight Trigrams",
    baselineRationale: "The artifact is a Japanese sword guard (tsuba) featuring the eight trigrams (bagua) design.",
    gold: "Sword Guard (Tsuba)",
    datasetEvidence: "https://www.metmuseum.org/art/collection/search/24624",
    datasetEvidenceDisplay: "metmuseum.org/art/collection/search/24624",
    baselineTrace: [
      {
        label: "Visual-only signal",
        text: "Recognizes a Japanese sword guard but invents a descriptive title.",
      },
    ],
    searchTool: "reverse_image_search",
    searchInput: "image: artifact photo; engine=all; limit=10",
    searchResults: [
      {
        title: "Met collection record",
        domain: "metmuseum.org",
        snippet: "Museum record exposes the official title field.",
        image: "assets/evidence_results/culture_met_page.png",
      },
    ],
    fetchUrl: "https://www.metmuseum.org/art/collection/search/24624",
    fetchDisplay: "metmuseum.org/art/collection/search/24624",
    fetchNote: "Fetch the museum record and read the exact title instead of a description.",
    evidenceTitle: "Museum collection record",
    evidenceDomain: "metmuseum.org",
    pageFields: [
      { label: "Title", value: "Sword Guard (Tsuba)" },
      { label: "Object name", value: "Sword guard (Tsuba)" },
      { label: "Medium", value: "Iron, copper" },
    ],
    agentAnswer: "Sword Guard (Tsuba)",
  },
];

window.CASE_STUDIES = CASE_STUDIES;

const CASE_REPRESENTATIVE_IMAGES = {
  product: "assets/evidence_results/product_jd_representative.png",
};

function caseEsc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function caseResultOf(caseItem) {
  return caseItem.searchResults[0];
}

function caseRepresentativeImageOf(caseItem) {
  return CASE_REPRESENTATIVE_IMAGES[caseItem.id] || caseResultOf(caseItem).image;
}

function caseContainsCjk(text) {
  return /[\u3400-\u9fff]/.test(text);
}

function caseQuestionLabel(caseItem) {
  return caseContainsCjk(caseItem.question) ? "问题" : "Question";
}

function caseBaselineOutputAnswer(caseItem) {
  return caseItem.baselineOutputAnswer || caseItem.baselineAnswer;
}

function caseBaselineRationale(caseItem) {
  return caseItem.baselineRationale || caseItem.baselineTrace[0].text;
}

function caseDatasetEvidenceOf(caseItem) {
  return {
    full: caseItem.datasetEvidence || caseItem.fetchUrl,
    display: caseItem.datasetEvidenceDisplay || caseItem.fetchDisplay || caseItem.datasetEvidence || caseItem.fetchUrl,
  };
}

function caseFacts(caseItem) {
  return caseItem.pageFields
    .map((field) => `
      <div class="fact-row">
        <span>${caseEsc(field.label)}</span>
        <strong>${caseEsc(field.value)}</strong>
      </div>
    `)
    .join("");
}

function caseCompactEvidence(caseItem) {
  const evidence = caseDatasetEvidenceOf(caseItem);
  return `
    <div class="question-evidence">
      <div>
        <span>Gold answer</span>
        <strong>${caseEsc(caseItem.gold)}</strong>
      </div>
      <div>
        <span>Dataset evidence</span>
        <strong title="${caseEsc(evidence.full)}">${caseEsc(evidence.display)}</strong>
      </div>
    </div>
  `;
}

function caseModelLine(type, name, icon) {
  return `
    <div class="model-line">
      <img src="${caseEsc(icon)}" alt="" aria-hidden="true">
      <div>
        <span>${caseEsc(type)}</span>
        <strong>${caseEsc(name)}</strong>
      </div>
    </div>
  `;
}

function caseInlineStepTitle(number, title) {
  return `
    <div class="step-title">
      <b>${number}</b>
      <h3>${caseEsc(title)}</h3>
    </div>
  `;
}

function caseModelAnswerBox(value, statusText, toneClass = "") {
  return `
    <div class="model-answer-box ${toneClass}">
      <span class="mini-label">Model answer</span>
      <strong>${caseEsc(value)}</strong>
      ${statusText ? `<small>${caseEsc(statusText)}</small>` : ""}
    </div>
  `;
}

function caseGeminiPanel(caseItem) {
  return `
    <div class="agent-gemini-panel">
      ${caseModelLine("Closed-set model", "Gemini-3.1-Flash-Lite", "assets/logos/gemini_icon_2025.png")}
      <div class="gemini-substeps">
        <section>
          <span class="mini-label">1. Output rationale</span>
          <p>${caseEsc(caseBaselineRationale(caseItem))}</p>
        </section>
        ${caseModelAnswerBox(caseBaselineOutputAnswer(caseItem), "incorrect under strict judge", "gemini-answer-box")}
      </div>
    </div>
  `;
}

function caseAgentSubsteps(caseItem) {
  const result = caseResultOf(caseItem);
  const representative = caseRepresentativeImageOf(caseItem);
  return `
    <div class="agent-substeps compact">
      <section class="agent-substep">
        ${caseInlineStepTitle(1, "Visual signal")}
        <p>${caseEsc(caseItem.baselineTrace[0].text)}</p>
      </section>
      <section class="agent-substep search-substep">
        ${caseInlineStepTitle(2, caseItem.searchTool)}
        <span class="tool-chip">${caseEsc(caseItem.searchInput)}</span>
        <div class="representative-pair">
          <div class="evidence-shot representative-shot"><img src="${caseEsc(representative)}" alt=""></div>
          <div class="representative-copy">
            <span class="mini-label">Representative result</span>
            <p><strong>${caseEsc(result.title)}</strong><br>${caseEsc(result.domain)} · ${caseEsc(result.snippet)}</p>
          </div>
        </div>
      </section>
      <section class="agent-substep">
        ${caseInlineStepTitle(3, "web_fetch")}
        <a class="url-chip" href="${caseEsc(caseItem.fetchUrl)}">${caseEsc(caseItem.fetchDisplay)}</a>
        <div class="fact-list">${caseFacts(caseItem)}</div>
      </section>
      <section class="agent-substep answer-substep">
        ${caseInlineStepTitle(4, "Model answer")}
        <span class="mini-label">Model answer</span>
        <strong class="agent-direct-answer">${caseEsc(caseItem.agentAnswer)}</strong>
        <small>correct under strict judge</small>
      </section>
    </div>
  `;
}

function renderProjectCaseBoard(caseItem) {
  return `
    <div class="case-flow-controls" aria-label="Case reveal stages">
      <button type="button" class="case-flow-step is-active" data-stage="input"><span>1</span>Input</button>
      <button type="button" class="case-flow-step" data-stage="gemini"><span>2</span>Gemini</button>
      <button type="button" class="case-flow-step" data-stage="agent"><span>3</span>Agent</button>
    </div>
    <div class="agent-board agent-board-dense-match stage-input">
      <div class="agent-board-header">
        <div class="case-photo">
          <img src="${caseEsc(caseItem.image)}" alt="${caseEsc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel centered-domain">
          <span class="question-label">${caseEsc(caseQuestionLabel(caseItem))}</span>
          <span class="domain-pill">${caseEsc(caseItem.domain)}</span>
          <strong class="question-text">${caseEsc(caseItem.question)}</strong>
          ${caseCompactEvidence(caseItem)}
        </div>
        ${caseGeminiPanel(caseItem)}
      </div>
      <section class="agent-row">
        <div class="agent-row-head">
          ${caseModelLine("Agent with web evidence", "OpenClaw + Qwen3-VL", "assets/logos/openclaw_icon.png")}
          <span>OpenClaw agent evidence trace</span>
        </div>
        ${caseAgentSubsteps(caseItem)}
      </section>
    </div>
  `;
}

let caseFlowTimers = [];
const CASE_FLOW_STAGES = ["input", "gemini", "agent"];
const CASE_FLOW_STAGE_DELAY = 2600;

function clearCaseFlowTimers() {
  caseFlowTimers.forEach((timer) => window.clearTimeout(timer));
  caseFlowTimers = [];
}

function setCaseFlowStage(root, stage) {
  const board = root.querySelector(".agent-board");
  if (!board) return;

  board.classList.toggle("stage-input", stage === "input");
  board.classList.toggle("stage-gemini", stage === "gemini");
  board.classList.toggle("stage-agent", stage === "agent");

  root.querySelectorAll(".case-flow-step").forEach((button) => {
    const active = button.dataset.stage === stage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function scheduleCaseFlowStage(root, currentIndex) {
  const timer = window.setTimeout(() => {
    const nextIndex = (currentIndex + 1) % CASE_FLOW_STAGES.length;
    setCaseFlowStage(root, CASE_FLOW_STAGES[nextIndex]);
    scheduleCaseFlowStage(root, nextIndex);
  }, CASE_FLOW_STAGE_DELAY);

  caseFlowTimers = [timer];
}

function initCaseFlow(root) {
  clearCaseFlowTimers();
  setCaseFlowStage(root, "input");

  root.querySelectorAll(".case-flow-step").forEach((button) => {
    button.addEventListener("click", () => {
      clearCaseFlowTimers();
      setCaseFlowStage(root, button.dataset.stage);
    });
  });

  scheduleCaseFlowStage(root, 0);
}

function updateCaseTabState(caseId) {
  document.querySelectorAll(".case-tab").forEach((button) => {
    const isActive = button.dataset.caseId === caseId;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

function renderSimpleTrace(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";
  items.forEach((entry) => {
    const section = document.createElement("section");

    const label = document.createElement("span");
    label.className = "trace-label";
    label.textContent = entry.label;

    const text = document.createElement("p");
    text.textContent = entry.text;

    section.append(label, text);
    container.append(section);
  });
}

function renderSearchResults(results) {
  const container = document.getElementById("caseSearchResults");
  if (!container) return;

  container.innerHTML = "";
  results.forEach((result) => {
    const article = document.createElement("article");
    article.className = "search-result";

    const image = document.createElement("img");
    image.src = result.image;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = result.title;

    const domain = document.createElement("span");
    domain.textContent = result.domain;

    const snippet = document.createElement("p");
    snippet.textContent = result.snippet;

    body.append(title, domain, snippet);
    article.append(image, body);
    container.append(article);
  });
}

function renderPageFields(fields) {
  const container = document.getElementById("casePageFields");
  if (!container) return;

  container.innerHTML = "";
  fields.forEach((field) => {
    const row = document.createElement("div");
    row.className = "page-field";

    const label = document.createElement("span");
    label.textContent = field.label;

    const value = document.createElement("strong");
    value.textContent = field.value;

    row.append(label, value);
    container.append(row);
  });
}

function renderCase(caseItem) {
  const board = document.getElementById("caseBoard");
  if (board) {
    board.innerHTML = renderProjectCaseBoard(caseItem);
    updateCaseTabState(caseItem.id);
    initCaseFlow(board);
    return;
  }

  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };

  const image = document.getElementById("caseImage");
  if (image) {
    image.src = caseItem.image;
    image.alt = caseItem.imageAlt;
  }

  const fetchUrl = document.getElementById("caseFetchUrl");
  if (fetchUrl) {
    fetchUrl.href = caseItem.fetchUrl;
    fetchUrl.textContent = caseItem.fetchDisplay;
    fetchUrl.title = caseItem.fetchUrl;
  }

  setText("caseDomain", caseItem.domain);
  setText("caseQuestion", caseItem.question);
  setText("caseBaselineAnswer", caseItem.baselineAnswer);
  setText("caseGold", `gold: ${caseItem.gold}`);
  setText("caseSearchTool", caseItem.searchTool);
  setText("caseSearchInput", caseItem.searchInput);
  setText("caseFetchNote", caseItem.fetchNote);
  setText("caseEvidenceTitle", caseItem.evidenceTitle);
  setText("caseEvidenceDomain", caseItem.evidenceDomain);
  setText("caseAgentAnswer", caseItem.agentAnswer);

  renderSimpleTrace("caseBaselineTrace", caseItem.baselineTrace);
  renderSearchResults(caseItem.searchResults);
  renderPageFields(caseItem.pageFields);

  updateCaseTabState(caseItem.id);
}

function initCaseSwitcher() {
  const tabs = document.getElementById("caseTabs");
  if (!tabs) return;

  tabs.innerHTML = "";
  CASE_STUDIES.forEach((caseItem, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "case-tab";
    button.dataset.caseId = caseItem.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(index === 0));
    button.textContent = caseItem.tab;
    button.addEventListener("click", () => renderCase(caseItem));
    tabs.append(button);
  });

  renderCase(CASE_STUDIES[0]);
}

initCaseSwitcher();
