// Unsubscribe page: turns off the app's email alerts for the token in the link (?t=...).
// Calls the Supabase function compass_alerts_unsubscribe, which only switches alerts off.
// It waits for a button press so that mail scanners that open links do not unsubscribe people.
(function () {
  var form = document.getElementById('unsubscribe-form');
  if (!form) return;
  var status = form.querySelector('.cf-status');
  var button = form.querySelector('button[type=submit]');
  var url = (form.dataset.url || '').replace(/\/+$/, '');
  var key = form.dataset.key || '';
  var token = new URLSearchParams(location.search).get('t') || '';

  function say(text, kind) { status.textContent = text; status.className = 'cf-status ' + (kind || ''); }

  if (!/^[0-9a-f]{32}$/.test(token)) {
    button.disabled = true;
    say('This link is not complete. Please use the unsubscribe link at the bottom of one of our emails, or switch alerts off in the app.', 'err');
    return;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    button.disabled = true; say('Unsubscribing…');
    fetch(url + '/rest/v1/rpc/compass_alerts_unsubscribe', {
      method: 'POST',
      headers: { 'apikey': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_token: token })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (done) {
      if (done === true) { say('Done. You will not get any more email alerts.', 'ok'); button.hidden = true; }
      else { say('We could not find these alerts. They may already be switched off.', 'err'); button.disabled = false; }
    }).catch(function () {
      say('Sorry, that did not work just now. Please try again in a minute.', 'err');
      button.disabled = false;
    });
  });
})();
