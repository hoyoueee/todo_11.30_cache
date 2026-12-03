(() => {
  'use strict';
  const keys = ['vllm', 'sglang'];
  const tabs = [...document.querySelectorAll('[data-framework]')];
  const panels = keys.map(key => document.getElementById(`panel-${key}`));
  const positions = {vllm: 0, sglang: 0};
  let active = null;
  let pendingScroll;
  function targetFromHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ''; }
    if (keys.includes(id)) return {key: id, anchor: null};
    const anchor = id ? document.getElementById(id) : null;
    const panel = anchor && anchor.closest('[role="tabpanel"]');
    return {key: panel ? panel.id.replace('panel-', '') : 'vllm', anchor};
  }
  function activate(key, anchor = null) {
    if (!keys.includes(key)) return;
    cancelAnimationFrame(pendingScroll);
    const changed = active !== key;
    if (active && changed) positions[active] = window.scrollY;
    active = key;
    tabs.forEach(tab => {
      const selected = tab.dataset.framework === key;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.id !== `panel-${key}`; });
    document.title = `${key === 'vllm' ? 'vLLM' : 'SGLang'} · Hybrid Cache 存储图解`;
    if (changed || anchor) pendingScroll = requestAnimationFrame(() => {
      if (anchor) anchor.scrollIntoView({block: 'start'});
      else window.scrollTo({top: positions[key], behavior: 'instant'});
    });
  }
  function select(key) {
    if (key !== active || location.hash !== `#${key}`) history.pushState(null, '', `#${key}`);
    activate(key);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.framework));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      select(tabs[next].dataset.framework);
    });
  });
  window.addEventListener('hashchange', () => {const target = targetFromHash(); activate(target.key, target.anchor);});
  document.querySelector('.framework-tabs').hidden = false;
  const header = document.querySelector('.site-header');
  const updateHeader = () => document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
  updateHeader();
  if ('ResizeObserver' in window) new ResizeObserver(updateHeader).observe(header);
  else window.addEventListener('resize', updateHeader);
  const initial = targetFromHash();
  activate(initial.key, initial.anchor);
})();
