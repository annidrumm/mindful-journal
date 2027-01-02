window.prototypeBuild = {"version":"2.0.0"};
window.createPrototypeVersion = function () {
  const info = window.prototypeBuild;
  const footer = document.createElement('p');
  footer.className = 'prototype-version';
  const label = document.createElement('span');
  label.textContent = 'Version ' + info.version.replace(/\.0$/, '') + (info.environment === 'preview' ? ' · Preview' : '');
  footer.append(label);
  if (info.environment === 'preview') {
    const details = document.createElement('span');
    details.textContent = 'Branch: ' + (info.branch || '—') + ' · Build: ' + (info.build || '—');
    footer.append(details);
  }
  return footer;
};
