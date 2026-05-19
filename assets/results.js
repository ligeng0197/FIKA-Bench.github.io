function initResultChartTooltips() {
  const tooltip = document.getElementById("chartTooltip");
  const bars = document.querySelectorAll(".chart-bar");
  if (!tooltip || bars.length === 0) return;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const positionTooltip = (bar, clientX = null, clientY = null) => {
    const rect = bar.getBoundingClientRect();
    const x = clientX ?? rect.left + rect.width / 2;
    const y = clientY ?? rect.top + 8;
    tooltip.style.left = `${clamp(x, 24, window.innerWidth - 24)}px`;
    tooltip.style.top = `${clamp(y, 48, window.innerHeight - 16)}px`;
  };

  const showTooltip = (bar, event = null) => {
    tooltip.textContent = bar.dataset.fullName || bar.textContent.trim();
    tooltip.classList.add("is-visible");
    tooltip.setAttribute("aria-hidden", "false");
    bar.classList.add("is-hovered");
    positionTooltip(bar, event?.clientX, event?.clientY);
  };

  const hideTooltip = (bar) => {
    tooltip.classList.remove("is-visible");
    tooltip.setAttribute("aria-hidden", "true");
    bar.classList.remove("is-hovered");
  };

  bars.forEach((bar) => {
    bar.tabIndex = 0;
    bar.addEventListener("mouseenter", (event) => showTooltip(bar, event));
    bar.addEventListener("mousemove", (event) => positionTooltip(bar, event.clientX, event.clientY));
    bar.addEventListener("mouseleave", () => hideTooltip(bar));
    bar.addEventListener("focus", () => showTooltip(bar));
    bar.addEventListener("blur", () => hideTooltip(bar));
  });
}

initResultChartTooltips();
