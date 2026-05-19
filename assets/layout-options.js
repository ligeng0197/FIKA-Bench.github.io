const OPTION_CASES = window.CASE_STUDIES || [];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function resultOf(caseItem) {
  return caseItem.searchResults[0];
}

const REPRESENTATIVE_IMAGES = {
  product: "assets/evidence_results/product_jd_representative.png",
};

function representativeImageOf(caseItem) {
  return REPRESENTATIVE_IMAGES[caseItem.id] || resultOf(caseItem).image;
}

function containsCjk(text) {
  return /[\u3400-\u9fff]/.test(text);
}

function questionLabel(caseItem) {
  return containsCjk(caseItem.question) ? "问题" : "Question";
}

function baselineOutputAnswer(caseItem) {
  return caseItem.baselineOutputAnswer || caseItem.baselineAnswer;
}

function baselineRationale(caseItem) {
  return caseItem.baselineRationale || caseItem.baselineTrace[0].text;
}

function facts(caseItem) {
  return caseItem.pageFields
    .map((field) => `
      <div class="fact-row">
        <span>${esc(field.label)}</span>
        <strong>${esc(field.value)}</strong>
      </div>
    `)
    .join("");
}

function datasetEvidenceOf(caseItem) {
  return {
    full: caseItem.datasetEvidence || caseItem.fetchUrl,
    display: caseItem.datasetEvidenceDisplay || caseItem.fetchDisplay || caseItem.datasetEvidence || caseItem.fetchUrl,
  };
}

function compactEvidence(caseItem) {
  const evidence = datasetEvidenceOf(caseItem);
  return `
    <div class="question-evidence">
      <div>
        <span>Gold answer</span>
        <strong>${esc(caseItem.gold)}</strong>
      </div>
      <div>
        <span>Dataset evidence</span>
        <strong title="${esc(evidence.full)}">${esc(evidence.display)}</strong>
      </div>
    </div>
  `;
}

function modelLine(type, name, icon) {
  return `
    <div class="model-line">
      <img src="${esc(icon)}" alt="" aria-hidden="true">
      <div>
        <span>${esc(type)}</span>
        <strong>${esc(name)}</strong>
      </div>
    </div>
  `;
}

function failPanel(caseItem) {
  return `
    <div class="fail-panel">
      ${modelLine("Closed-set model", "Gemini-3.1-Flash-Lite", "assets/logos/gemini_icon_2025.png")}
      <strong>${esc(caseItem.baselineAnswer)}</strong>
      <span class="judge">incorrect under strict judge</span>
      <small>gold: ${esc(caseItem.gold)}</small>
    </div>
  `;
}

function answerPanel(caseItem) {
  return `
    <div class="answer-panel">
      ${modelLine("Agent with web evidence", "OpenClaw + Qwen3-VL", "assets/logos/openclaw_icon.png")}
      <strong class="answer-strong">${esc(caseItem.agentAnswer)}</strong>
      <span class="judge">correct under strict judge</span>
    </div>
  `;
}

function flatAgentAnswer(caseItem) {
  return `
    <div class="flat-agent-answer">
      ${modelLine("Agent with web evidence", "OpenClaw + Qwen3-VL", "assets/logos/openclaw_icon.png")}
      <strong>${esc(caseItem.agentAnswer)}</strong>
      <span class="judge">correct under strict judge</span>
    </div>
  `;
}

function modelAnswerBox(value, statusText, toneClass = "") {
  return `
    <div class="model-answer-box ${toneClass}">
      <span class="mini-label">Model answer</span>
      <strong>${esc(value)}</strong>
      ${statusText ? `<small>${esc(statusText)}</small>` : ""}
    </div>
  `;
}

function geminiPanel(caseItem, compact = false) {
  return `
    <div class="agent-gemini-panel${compact ? " compact" : ""}">
      ${modelLine("Closed-set model", "Gemini-3.1-Flash-Lite", "assets/logos/gemini_icon_2025.png")}
      <div class="gemini-substeps">
        <section>
          <span class="mini-label">1. Output rationale</span>
          <p>${esc(baselineRationale(caseItem))}</p>
        </section>
        ${modelAnswerBox(baselineOutputAnswer(caseItem), "incorrect under strict judge", "gemini-answer-box")}
      </div>
    </div>
  `;
}

function agentSubsteps(caseItem, mode = "balanced") {
  const result = resultOf(caseItem);
  const representative = representativeImageOf(caseItem);
  const useLargeEvidence = mode === "evidence-first";
  const useCompact = mode === "compact";
  return `
    <div class="agent-substeps ${useLargeEvidence ? "large-evidence" : ""} ${useCompact ? "compact" : ""}">
      <section class="agent-substep">
        ${inlineStepTitle(1, "Visual signal")}
        <p>${esc(caseItem.baselineTrace[0].text)}</p>
      </section>
      <section class="agent-substep search-substep">
        ${inlineStepTitle(2, caseItem.searchTool)}
        <span class="tool-chip">${esc(caseItem.searchInput)}</span>
        <div class="representative-pair">
          <div class="evidence-shot representative-shot"><img src="${esc(representative)}" alt=""></div>
          <div class="representative-copy">
            <span class="mini-label">Representative result</span>
            <p><strong>${esc(result.title)}</strong><br>${esc(result.domain)} · ${esc(result.snippet)}</p>
          </div>
        </div>
      </section>
      <section class="agent-substep">
        ${inlineStepTitle(3, "web_fetch")}
        <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
        <div class="fact-list">${facts(caseItem)}</div>
      </section>
      <section class="agent-substep answer-substep">
        ${inlineStepTitle(4, "Model answer")}
        <span class="mini-label">Model answer</span>
        <strong class="agent-direct-answer">${esc(caseItem.agentAnswer)}</strong>
        <small>correct under strict judge</small>
      </section>
    </div>
  `;
}

function agentBoardHeader(caseItem, variant = "plain") {
  const includeAgent = variant === "peer";
  return `
    <div class="agent-board-header ${includeAgent ? "peer-header" : ""}">
      <div class="case-photo">
        <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
      </div>
      <div class="question-panel centered-domain">
        <span class="question-label">${esc(questionLabel(caseItem))}</span>
        <span class="domain-pill">${esc(caseItem.domain)}</span>
        <strong class="question-text">${esc(caseItem.question)}</strong>
        ${compactEvidence(caseItem)}
      </div>
      ${geminiPanel(caseItem, variant === "dense-ultra")}
      ${includeAgent ? `
        <div class="agent-peer-result">
          ${modelLine("Agent with web evidence", "OpenClaw + Qwen3-VL", "assets/logos/openclaw_icon.png")}
          <strong>${esc(caseItem.agentAnswer)}</strong>
          <span class="judge">correct under strict judge</span>
        </div>
      ` : ""}
    </div>
  `;
}

function renderAgentBoard(caseItem, variant) {
  const labels = {
    "dense-match": "OpenClaw agent evidence trace",
    "dense-wide-input": "OpenClaw agent evidence trace",
    "dense-wide-evidence": "OpenClaw agent evidence trace",
    "dense-ultra": "OpenClaw agent evidence trace",
  };
  return `
    <div class="agent-board agent-board-${variant}">
      ${agentBoardHeader(caseItem, variant)}
      <section class="agent-row">
        <div class="agent-row-head">
          ${modelLine("Agent with web evidence", "OpenClaw + Qwen3-VL", "assets/logos/openclaw_icon.png")}
          <span>${esc(labels[variant] || labels["dense-match"])}</span>
        </div>
        ${agentSubsteps(caseItem, variant === "dense-wide-evidence" ? "evidence-first" : "compact")}
      </section>
    </div>
  `;
}

function inlineStepTitle(number, title) {
  return `
    <div class="step-title">
      <b>${number}</b>
      <h3>${esc(title)}</h3>
    </div>
  `;
}

function renderLegacyTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-board">
      <div class="timeline-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </div>
      <div class="timeline-steps">
        <section class="step-card" data-step="1">
          <h3>Visual-only signal</h3>
          <p>${esc(caseItem.baselineTrace[0].text)}</p>
        </section>
        <section class="step-card" data-step="2">
          <h3>${esc(caseItem.searchTool)}</h3>
          <span class="tool-chip">${esc(caseItem.searchInput)}</span>
          <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
          <p>${esc(result.title)} · ${esc(result.snippet)}</p>
        </section>
        <section class="step-card" data-step="3">
          <h3>web_fetch</h3>
          <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
          <div class="fact-list">${facts(caseItem)}</div>
        </section>
        <section class="step-card" data-step="4">
          <h3>Strict answer</h3>
          ${answerPanel(caseItem)}
        </section>
      </div>
    </div>
  `;
}

function renderBalancedTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-board timeline-balanced">
      <div class="timeline-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </div>
      <div class="timeline-steps">
        <section class="step-card" data-step="1">
          <h3>Visual-only signal</h3>
          <p>${esc(caseItem.baselineTrace[0].text)}</p>
        </section>
        <section class="step-card" data-step="2">
          <h3>${esc(caseItem.searchTool)}</h3>
          <span class="tool-chip">${esc(caseItem.searchInput)}</span>
          <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
          <p>${esc(result.title)} · ${esc(result.snippet)}</p>
        </section>
        <section class="step-card" data-step="3">
          <h3>web_fetch</h3>
          <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
          <div class="fact-list">${facts(caseItem)}</div>
        </section>
        <section class="step-card" data-step="4">
          <h3>Strict answer</h3>
          ${answerPanel(caseItem)}
        </section>
      </div>
    </div>
  `;
}

function renderInlineTitleTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-board timeline-inline">
      <div class="timeline-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel centered-domain">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </div>
      <div class="timeline-steps">
        <section class="step-card step-inline">
          ${inlineStepTitle(1, "Visual-only signal")}
          <p>${esc(caseItem.baselineTrace[0].text)}</p>
        </section>
        <section class="step-card step-inline">
          ${inlineStepTitle(2, caseItem.searchTool)}
          <span class="tool-chip">${esc(caseItem.searchInput)}</span>
          <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
          <p>${esc(result.title)} · ${esc(result.snippet)}</p>
        </section>
        <section class="step-card step-inline">
          ${inlineStepTitle(3, "web_fetch")}
          <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
          <div class="fact-list">${facts(caseItem)}</div>
        </section>
        <section class="step-card step-inline step-answer-flat">
          ${inlineStepTitle(4, "Strict answer")}
          ${flatAgentAnswer(caseItem)}
        </section>
      </div>
    </div>
  `;
}

function renderRepresentativeTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-board timeline-inline timeline-representative">
      <div class="timeline-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel centered-domain">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </div>
      <div class="timeline-steps">
        <section class="step-card step-inline">
          ${inlineStepTitle(1, "Visual-only signal")}
          <p>${esc(caseItem.baselineTrace[0].text)}</p>
        </section>
        <section class="step-card step-inline representative-search">
          ${inlineStepTitle(2, caseItem.searchTool)}
          <span class="tool-chip">${esc(caseItem.searchInput)}</span>
          <div class="representative-pair">
            <div class="evidence-shot representative-shot"><img src="${esc(representativeImageOf(caseItem))}" alt=""></div>
            <div class="representative-copy">
              <span class="mini-label">Page representative</span>
              <p><strong>${esc(result.title)}</strong><br>${esc(result.domain)} · ${esc(result.snippet)}</p>
            </div>
          </div>
        </section>
        <section class="step-card step-inline">
          ${inlineStepTitle(3, "web_fetch")}
          <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
          <div class="fact-list">${facts(caseItem)}</div>
        </section>
        <section class="step-card step-inline step-answer-flat">
          ${inlineStepTitle(4, "Strict answer")}
          ${flatAgentAnswer(caseItem)}
        </section>
      </div>
    </div>
  `;
}

function renderModelBalanceTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-board timeline-inline timeline-model-balance">
      <div class="balance-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel centered-domain">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        <div class="balance-result fail-panel">
          ${modelLine("Closed-set model", "Gemini-3.1-Flash-Lite", "assets/logos/gemini_icon_2025.png")}
          <strong>${esc(caseItem.baselineAnswer)}</strong>
          <span class="judge">incorrect under strict judge</span>
          <small>gold: ${esc(caseItem.gold)}</small>
        </div>
        <div class="balance-result balance-agent">
          ${modelLine("Agent with web evidence", "OpenClaw + Qwen3-VL", "assets/logos/openclaw_icon.png")}
          <strong>${esc(caseItem.agentAnswer)}</strong>
          <span class="judge">correct under strict judge</span>
        </div>
      </div>
      <div class="timeline-steps balance-steps">
        <section class="step-card step-inline">
          ${inlineStepTitle(1, "Visual-only signal")}
          <p>${esc(caseItem.baselineTrace[0].text)}</p>
        </section>
        <section class="step-card step-inline">
          ${inlineStepTitle(2, caseItem.searchTool)}
          <span class="tool-chip">${esc(caseItem.searchInput)}</span>
          <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
        </section>
        <section class="step-card step-inline">
          ${inlineStepTitle(3, "web_fetch")}
          <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
          <div class="fact-list">${facts(caseItem)}</div>
        </section>
        <section class="step-card step-inline step-answer-flat">
          ${inlineStepTitle(4, "Evidence-grounded answer")}
          <strong class="flat-big-answer">${esc(caseItem.agentAnswer)}</strong>
        </section>
      </div>
    </div>
  `;
}

function renderHomepageCompactTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-board timeline-inline timeline-home-compact">
      <div class="home-compact-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel centered-domain">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </div>
      <div class="home-compact-steps">
        <section class="step-card step-inline">
          ${inlineStepTitle(1, "Visual-only signal")}
          <p>${esc(caseItem.baselineTrace[0].text)}</p>
        </section>
        <section class="step-card step-inline compact-search">
          ${inlineStepTitle(2, caseItem.searchTool)}
          <div class="compact-tool-line">
            <span class="tool-chip">${esc(caseItem.searchInput)}</span>
            <span>${esc(result.title)} · ${esc(result.domain)}</span>
          </div>
          <div class="evidence-shot"><img src="${esc(representativeImageOf(caseItem))}" alt=""></div>
        </section>
        <section class="step-card step-inline compact-fetch">
          ${inlineStepTitle(3, "web_fetch")}
          <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
          <div class="fact-list">${facts(caseItem)}</div>
        </section>
        <section class="step-card step-inline step-answer-flat compact-final">
          ${inlineStepTitle(4, "Strict answer")}
          ${flatAgentAnswer(caseItem)}
        </section>
      </div>
    </div>
  `;
}

function renderEvidenceForwardTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-evidence-board">
      <div class="timeline-evidence-context">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </div>
      <div class="timeline-evidence-main">
        <section class="step-card search-dominant" data-step="2">
          <div class="step-card-head">
            <h3>${esc(caseItem.searchTool)}</h3>
            <span class="tool-chip">${esc(caseItem.searchInput)}</span>
          </div>
          <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
          <p>${esc(result.title)} · ${esc(result.domain)} · ${esc(result.snippet)}</p>
        </section>
        <div class="evidence-side-steps">
          <section class="step-card" data-step="1">
            <h3>Visual-only failure</h3>
            <p>${esc(caseItem.baselineTrace[0].text)}</p>
          </section>
          <section class="step-card" data-step="3">
            <h3>web_fetch</h3>
            <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
            <div class="fact-list">${facts(caseItem)}</div>
          </section>
          <section class="step-card" data-step="4">
            <h3>Strict answer</h3>
            ${answerPanel(caseItem)}
          </section>
        </div>
      </div>
    </div>
  `;
}

function renderCompactTimeline(caseItem) {
  const result = resultOf(caseItem);
  return `
    <div class="timeline-strip-board">
      <section class="strip-input">
        <div class="case-photo">
          <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
        </div>
        <div class="question-panel">
          <span class="domain-pill">${esc(caseItem.domain)}</span>
          <strong class="question-text">${esc(caseItem.question)}</strong>
        </div>
        ${failPanel(caseItem)}
      </section>
      <section class="step-card strip-search" data-step="2">
        <h3>${esc(caseItem.searchTool)}</h3>
        <span class="tool-chip">${esc(caseItem.searchInput)}</span>
        <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
        <p>${esc(result.title)} · ${esc(result.snippet)}</p>
      </section>
      <section class="step-card strip-fetch" data-step="3">
        <h3>web_fetch</h3>
        <a class="url-chip" href="${esc(caseItem.fetchUrl)}">${esc(caseItem.fetchDisplay)}</a>
        <div class="fact-list">${facts(caseItem)}</div>
      </section>
      <section class="step-card strip-answer" data-step="4">
        <h3>Strict answer</h3>
        ${answerPanel(caseItem)}
      </section>
    </div>
  `;
}

function renderFourCaseTimelines() {
  return `
    <div class="mini-timeline-list">
      ${OPTION_CASES.map((caseItem) => {
        const result = resultOf(caseItem);
        return `
          <section class="mini-timeline-row">
            <div class="case-photo">
              <img src="${esc(caseItem.image)}" alt="${esc(caseItem.imageAlt)}">
            </div>
            <div class="mini-row-question">
              <span class="domain-pill">${esc(caseItem.domain)}</span>
              <strong class="question-text">${esc(caseItem.question)}</strong>
            </div>
            <div class="mini-row-fail">
              <span class="mini-label">Gemini</span>
              <strong>${esc(caseItem.baselineAnswer)}</strong>
              <small>gold: ${esc(caseItem.gold)}</small>
            </div>
            <div class="mini-row-search">
              <span class="tool-chip">${esc(caseItem.searchTool)}</span>
              <div class="evidence-shot"><img src="${esc(result.image)}" alt=""></div>
            </div>
            <div class="mini-row-facts">
              <span class="mini-label">Fetched evidence</span>
              <div class="fact-list">${facts(caseItem)}</div>
            </div>
            <div class="mini-row-answer">
              <span class="mini-label">Agent</span>
              <strong>${esc(caseItem.agentAnswer)}</strong>
              <small>correct</small>
            </div>
          </section>
        `;
      }).join("")}
    </div>
  `;
}

function renderOptions(caseItem) {
  document.getElementById("candidateA").innerHTML = renderAgentBoard(caseItem, "dense-match");
  document.getElementById("candidateB").innerHTML = renderAgentBoard(caseItem, "dense-wide-input");
  document.getElementById("candidateC").innerHTML = renderAgentBoard(caseItem, "dense-wide-evidence");
  document.getElementById("candidateD").innerHTML = renderAgentBoard(caseItem, "dense-ultra");

  document.querySelectorAll(".option-tab").forEach((button) => {
    const active = button.dataset.caseId === caseItem.id;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function initOptions() {
  const tabs = document.getElementById("optionCaseTabs");
  if (!tabs || OPTION_CASES.length === 0) return;

  OPTION_CASES.forEach((caseItem, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-tab";
    button.dataset.caseId = caseItem.id;
    button.setAttribute("aria-selected", String(index === 0));
    button.textContent = caseItem.tab;
    button.addEventListener("click", () => renderOptions(caseItem));
    tabs.append(button);
  });

  renderOptions(OPTION_CASES[0]);
}

initOptions();
