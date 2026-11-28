/* ---------- Переключение категорий меню ---------- */
(function menuTabs() {
  const tabs = document.querySelectorAll('[data-menu-tab]');
  const panels = document.querySelectorAll('[data-menu-panel]');
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.menuTab;

      tabs.forEach((t) => {
        t.classList.toggle('is-active', t === tab);
      });

      panels.forEach((panel) => {
        const isActive = panel.dataset.menuPanel === key;
        panel.classList.toggle('is-active', isActive);
      });
    });
  });
})();
