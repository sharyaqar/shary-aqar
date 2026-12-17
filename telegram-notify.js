/* Shari Aqar - Telegram lead notification (client hook)
   SECURITY: Never put a Telegram bot token in this file. This site is
   public and static (GitHub Pages), so anything here is visible to
   everyone. The token lives only as an encrypted secret in the
   Cloudflare Worker (cloudflare-worker/worker.js, deployed as
   shari-aqar-telegram). This URL is public and is not a secret. */
(function () {
  'use strict';
  var NOTIFY_URL = 'https://shary-aqar-telegram.sharyaqar.workers.dev/'; /* DISABLED until the Telegram Worker is deployed under the sharyaqar Cloudflare account with TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID as encrypted Worker secrets. Do not point this at the old account's worker: lead name/phone must not go to the old account. */
  if (!NOTIFY_URL) return;

  function fieldValue(id) {
    var el = document.getElementById(id);
    if (!el) return '';
    if (el.tagName === 'SELECT' && el.selectedOptions && el.selectedOptions[0]) {
      return el.selectedOptions[0].textContent.trim();
    }
    return String(el.value || '').trim();
  }

  function start() {
    var done = document.getElementById('leadDone');
    if (!done) return;
    var sent = false;
    // The lead gate un-hides #leadDone only after Firestore accepts the
    // lead, so notifying then means Telegram fires for saved leads only.
    new MutationObserver(function () {
      if (done.hidden) { sent = false; return; }
      if (sent) return;
      var payload = {
        name: fieldValue('leadName'),
        phone: fieldValue('leadPhone'),
        area: fieldValue('leadArea'),
        purpose: fieldValue('leadIntent'),
        budget: fieldValue('leadBudget'),
        notes: '',
        page: location.href,
        submittedAt: new Date().toISOString()
      };
      if (!payload.name || !payload.phone) return;
      sent = true;
      try {
        fetch(NOTIFY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(function () { /* notification must never break the lead flow */ });
      } catch (e) { /* ignore */ }
    }).observe(done, { attributes: true, attributeFilter: ['hidden'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
