// Contact form: saves the message into the Supabase table compass_feedback
// with the public "publishable" key (it can only add website messages).
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.cf-status');
  var button = form.querySelector('button[type=submit]');
  var url = (form.dataset.url || '').replace(/\/+$/, '');
  var key = form.dataset.key || '';
  var started = Date.now();

  function say(text, kind) { status.textContent = text; status.className = 'cf-status ' + (kind || ''); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim(), email = f.email.value.trim(), message = f.message.value.trim();
    if (!name) return say('Please add your name.', 'err');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say('Please check your email address.', 'err');
    if (message.length < 3) return say('Please write a message.', 'err');
    if (f.website.value || Date.now() - started < 2500) { say('Thank you. Your message is on its way.', 'ok'); form.reset(); return; }  // likely a bot
    if (!url || !key) return say('The form is not switched on yet. Please try again soon.', 'err');

    button.disabled = true; say('Sending…');
    fetch(url + '/rest/v1/compass_feedback', {
      method: 'POST',
      headers: { 'apikey': key, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
      body: JSON.stringify({ source: 'website', kind: f.kind.value, name: name, email: email,
                             message: message, page: location.pathname })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.reset(); started = Date.now();
      say('Thank you, ' + name.split(' ')[0] + '. Your message is in and I will reply by email.', 'ok');
    }).catch(function () {
      say('Sorry, the message could not be sent just now. Please try again in a minute.', 'err');
    }).finally(function () { button.disabled = false; });
  });
})();
