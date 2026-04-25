const tabButtons = Array.from(document.querySelectorAll("[data-tab]"));
const tabPanels = Array.from(document.querySelectorAll("[data-panel]"));

function activateTab(targetTab, { focusButton = false } = {}) {
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === targetTab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;

    if (focusButton && isActive) {
      button.focus();
    }
  });

  tabPanels.forEach((panel) => {
    const isActive = panel.dataset.panel === targetTab;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });

  if (window.location.hash !== `#${targetTab}`) {
    history.replaceState(null, "", `#${targetTab}`);
  }
}

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => activateTab(button.dataset.tab));

  button.addEventListener("keydown", (event) => {
    const isHorizontalKey = event.key === "ArrowRight" || event.key === "ArrowLeft";

    if (!isHorizontalKey) {
      return;
    }

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + tabButtons.length) % tabButtons.length;
    activateTab(tabButtons[nextIndex].dataset.tab, { focusButton: true });
  });
});

const initialTab = window.location.hash.replace("#", "");
const hasMatchingTab = tabButtons.some((button) => button.dataset.tab === initialTab);

if (hasMatchingTab) {
  activateTab(initialTab);
}

const typographySubtabLists = Array.from(
  document.querySelectorAll("[data-typography-tablist]")
);

typographySubtabLists.forEach((tablist) => {
  const subtabButtons = Array.from(
    tablist.querySelectorAll("[data-typography-tab]")
  );
  const typographyPanel = tablist.closest("[data-panel='typography']");

  if (!typographyPanel || subtabButtons.length === 0) {
    return;
  }

  const subtabPanels = Array.from(
    typographyPanel.querySelectorAll("[data-typography-panel]")
  );

  function activateTypographySubtab(targetTab, { focusButton = false } = {}) {
    subtabButtons.forEach((button) => {
      const isActive = button.dataset.typographyTab === targetTab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;

      if (focusButton && isActive) {
        button.focus();
      }
    });

    subtabPanels.forEach((panel) => {
      const isActive = panel.dataset.typographyPanel === targetTab;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  }

  subtabButtons.forEach((button, index) => {
    button.addEventListener("click", () =>
      activateTypographySubtab(button.dataset.typographyTab)
    );

    button.addEventListener("keydown", (event) => {
      const isHorizontalKey =
        event.key === "ArrowRight" || event.key === "ArrowLeft";

      if (!isHorizontalKey) {
        return;
      }

      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex =
        (index + direction + subtabButtons.length) % subtabButtons.length;

      activateTypographySubtab(subtabButtons[nextIndex].dataset.typographyTab, {
        focusButton: true,
      });
    });
  });

  const initialSubtab =
    subtabButtons.find((button) => button.classList.contains("is-active")) ??
    subtabButtons[0];

  if (initialSubtab) {
    activateTypographySubtab(initialSubtab.dataset.typographyTab);
  }
});
