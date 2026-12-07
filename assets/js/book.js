// Consultation request form: saves into the Supabase table compass_feedback
// as kind "consultation", with the extra fields folded into the message.
// Name and email can be prefilled from the address: /book/?name=...&email=...
(function () {
  var form = document.getElementById('book-form');
  if (!form) return;
  var status = form.querySelector('.cf-status');
  var button = form.querySelector('button[type=submit]');
  var url = (form.dataset.url || '').replace(/\/+$/, '');
  var key = form.dataset.key || '';
  var started = Date.now();
  var q = new URLSearchParams(location.search);
  var from = q.get('from') === 'app' ? 'app' : '';
  if (q.get('name')) form.elements.name.value = q.get('name').slice(0, 120);
  if (q.get('email')) form.elements.email.value = q.get('email').slice(0, 200);
  if (from) document.body.classList.add('embedded');
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  function say(text, kind) { status.textContent = text; status.className = 'cf-status ' + (kind || ''); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim(), email = f.email.value.trim();
    var when = f.when.value.trim(), note = f.message.value.trim();
    if (!name) return say('Please add your name.', 'err');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say('Please check your email address.', 'err');
    if (!when) return say('Please say which days and times suit you.', 'err');
    if (note.length < 3) return say('Please say what you would like to look at.', 'err');
    if (f.website.value || Date.now() - started < 2500) { say('Thank you. Your request is on its way.', 'ok'); form.reset(); return; }  // likely a bot
    if (!url || !key) return say('Booking is not switched on yet. Please try again soon.', 'err');

    var message = [
      'Preferred times: ' + when + (tz ? ' (their time zone: ' + tz + ')' : ''),
      'How: ' + f.mode.value,
      'Birth: ' + [f.dob.value || 'date ?', f.tob.value || 'time ?', f.pob.value.trim() || 'place ?'].join(', '),
      '',
      note
    ].join('\n');

    button.disabled = true; say('Sending…');
    fetch(url + '/rest/v1/compass_feedback', {
      method: 'POST',
      headers: { 'apikey': key, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
      body: JSON.stringify({ source: 'website', kind: 'consultation', name: name, email: email,
                             message: message, page: location.pathname + (from ? ' (from app)' : '') })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.reset(); started = Date.now();
      say('Thank you, ' + name.split(' ')[0] + '. Your request is in and I will reply by email with a time.', 'ok');
    }).catch(function () {
      say('Sorry, the request could not be sent just now. Please try again in a minute.', 'err');
    }).finally(function () { button.disabled = false; });
  });
})();
