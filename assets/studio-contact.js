/* LIONSIGN Studio: shared contact and analytics configuration.
   Set verified values only; no secrets belong in this public file. */
(() => {
  'use strict';
  const config = {
    email: 'kristina.rdsc@gmail.com',
    analyticsEndpoint: '' // verified owned GoatCounter endpoint https://<code>.goatcounter.com/count
  };
  document.querySelectorAll('[data-studio-email]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('mailto:')) link.setAttribute('href', href.replace(/^mailto:[^?]+/, 'mailto:' + config.email));
  });
  document.querySelectorAll('[data-studio-email-label]').forEach(label => {label.textContent = config.email;});
  // No third-party requests until an owned analytics endpoint is configured.
  if (!/^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/i.test(config.analyticsEndpoint)) return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  const section = location.pathname.startsWith('/giardino-del-fico') ? 'garden' : 'studio';
  const allowed = new Set(['email','messenger','facebook_fallback']);
  const script = document.createElement('script');
  script.async = true;
  script.dataset.goatcounter = config.analyticsEndpoint;
  script.dataset.goatcounterSettings = JSON.stringify({path:location.pathname,referrer:'',title:section});
  script.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(script);
  document.addEventListener('click', event => {
    const link = event.target.closest && event.target.closest('[data-contact-channel]');
    if (!link || !allowed.has(link.dataset.contactChannel)) return;
    const channel = link.dataset.contactChannel;
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({path:'contact-' + section + '-' + channel,title:'Contact: ' + section + ' / ' + channel,event:true,referrer:''});
    }
  });
})();
