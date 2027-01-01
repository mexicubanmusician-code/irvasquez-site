/* MailerLite ARC sign-up for irvasquez.com — feeds the ARC Readers group ONLY.
   Separate from js/signup.js ("Website signup" form -> SITCH Readers group).

   Form: "ARC Signup — irvasquez.com" (MailerLite account 2756587), assigned to
   the ARC Readers group only, Name + Email fields, double opt-in on.
   Form ID 208428387754051538 wired in below Dec 31, 2026. */
(function () {
  var ACTION = 'https://assets.mailerlite.com/jsonp/2756587/forms/208428387754051538/subscribe';
  var TAKEL = 'https://assets.mailerlite.com/jsonp/2756587/forms/208428387754051538/takel';
  var ES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
  var TXT = ES ? {
    badEmail: 'Escribe un correo electrónico válido.',
    badName: 'Escribe tu nombre.',
    sending: 'Apartando tu lugar…',
    done: '¡Ya casi! Revisa tu correo y haz clic en el enlace para confirmar.',
    fail: 'Algo salió mal. Inténtalo de nuevo en un momento.'
  } : {
    badEmail: 'Please enter a valid email address.',
    badName: 'Please enter your name.',
    sending: 'Saving your spot…',
    done: 'Almost there! Check your inbox and click the link to confirm.',
    fail: 'Something went wrong. Please try again in a moment.'
  };
  var forms = document.querySelectorAll('form[data-ml-arc]');
  if (!forms.length) return;
  try { fetch(TAKEL).catch(function () {}); } catch (e) {}
  forms.forEach(function (form) {
    var msg = form.querySelector('[data-ml-arc-msg]') || document.createElement('p');
    var name = form.querySelector('input[type=text]');
    var email = form.querySelector('input[type=email]');
    var btn = form.querySelector('button[type=submit]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!name.value || !name.value.trim()) { msg.textContent = TXT.badName; name.focus(); return; }
      if (!email.value || !email.checkValidity()) { msg.textContent = TXT.badEmail; email.focus(); return; }
      var data = new FormData();
      data.append('fields[name]', name.value.trim());
      data.append('fields[email]', email.value.trim());
      data.append('ml-submit', '1');
      data.append('anticsrf', 'true');
      btn.disabled = true;
      msg.textContent = TXT.sending;
      fetch(ACTION, { method: 'POST', body: data, mode: 'no-cors' })
        .then(function () { msg.textContent = TXT.done; })
        .catch(function () { msg.textContent = TXT.fail; })
        .then(function () { form.reset(); btn.disabled = false; });
    });
  });
})();
