window.prototypeBuild = {"version":"2.0.0"};
(function () {
  const info = window.prototypeBuild;
  const preview = info.environment === 'preview';
  const de = true;
  const short = info.version.replace(/\.0$/, '');
  let observer, cleanup;
  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }
  window.mountPrototypeVersion = function (dock) {
    if (!dock) return;
    if (cleanup) cleanup();
    if (observer) observer.disconnect();
    const version = element('div', 'prototype-version');
    const label = 'Version ' + short;
    if (!preview) version.append(element('p', 'prototype-version-label', label));
    else {
      const button = element('button', 'prototype-version-toggle', 'v' + short + ' · Preview · ' + (info.build || (de ? 'unbekannt' : 'unknown')));
      button.type = 'button';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', 'prototype-build-details');
      const arrow = element('span', 'prototype-chevron');
      arrow.setAttribute('aria-hidden', 'true');
      button.append(arrow);
      const panel = element('div', 'prototype-build-panel');
      panel.id = 'prototype-build-details';
      panel.hidden = true;
      panel.append(element('h2', '', de ? 'Build-Informationen' : 'Build information'));
      const unknown = de ? 'Nicht verfügbar' : 'Unavailable';
      const fields = [['Version', info.version], [de?'Umgebung':'Environment','Preview'],['Branch',info.branch || unknown],['Build',info.build || unknown]];
      const list = element('dl');
      for (const [key,value] of fields) {
        const row = element('div'); row.append(element('dt','',key),element('dd','',value)); list.append(row);
      }
      panel.append(list);
      const copy = element('button', 'prototype-copy', de ? 'Build-Informationen kopieren' : 'Copy build information');
      copy.type = 'button';
      const status = element('p', 'prototype-copy-status'); status.setAttribute('role','status');
      panel.append(copy,status);
      const setOpen = (open, focus=false) => {
        panel.hidden=!open; button.setAttribute('aria-expanded',String(open)); if (!open) status.textContent=''; if(focus)button.focus();
      };
      button.addEventListener('click',()=>setOpen(panel.hidden));
      copy.addEventListener('click',async()=>{
        const value = "Mindful Journal"+' | '+fields.map(([k,v])=>k+': '+v).join(' | ');
        try { await navigator.clipboard.writeText(value); status.textContent=de?'Kopiert.':'Copied.'; }
        catch (_) { status.textContent=de?'Kopieren nicht möglich. Die Angaben lassen sich markieren.':'Could not copy. You can select the details.'; }
      });
      const outside = e => { if (!panel.hidden && !version.contains(e.target)) setOpen(false); };
      const escape = e => {if(e.key==='Escape'&&!panel.hidden){e.preventDefault();setOpen(false,true)}};
      document.addEventListener('click',outside); document.addEventListener('keydown',escape);
      cleanup=()=>{document.removeEventListener('click',outside);document.removeEventListener('keydown',escape)};
      version.append(button,panel);
    }
    dock.append(version);
    const measure=()=>document.documentElement.style.setProperty('--prototype-dock-height', Math.ceil(dock.getBoundingClientRect().height)+'px');
    measure();
    if (window.ResizeObserver) { observer = new ResizeObserver(measure); observer.observe(dock); }
  };
})();
