(function(){
  function $(id){ return document.getElementById(id); }

  function mostrar(){
    let n = navigator;
    let elName = $('nav-name');
    let elVersion = $('nav-version');
    let elLang = $('nav-lang');
    let elCookies = $('nav-cookies');
    let elAgent = $('nav-agent');
    let elMsg = $('nav-msg');

    if (elName) elName.textContent = n.appName || '-';
    if (elVersion) elVersion.textContent = n.appVersion || '-';

    let lang = n.language || n.userLanguage || '-';
    if (elLang) elLang.textContent = lang;

    if (elCookies) elCookies.textContent = n.cookieEnabled ? 'Sí' : 'No';
    if (elAgent) elAgent.textContent = n.userAgent || '-';

    let ua = n.userAgent || '';
    let msg = (ua.indexOf('Chrome') !== -1 && ua.indexOf('Edg') === -1) ? 'Parece que estás usando Chrome.' : '';
    if (elMsg) elMsg.textContent = msg;
  }

  document.addEventListener('DOMContentLoaded', mostrar);
})();
