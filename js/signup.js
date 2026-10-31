/* MailerLite sign-up for irvasquez.com (form "Website signup", group SITCH Readers) */
(function () {
  var ACTION = 'https://assets.mailerlite.com/jsonp/2756587/forms/202785974066873397/subscribe';
  var forms = document.querySelectorAll('form[data-ml]');
  if (!forms.length) return;
  try { fetch('https://assets.mailerlite.com/jsonp/2756587/forms/202785974066873397/takel').catch(function () {}); } catch (e) {}
  forms.forEach(function (form) {
    var msg = form.querySelector('[data-ml-msg]') || form.parentElement.querySelector('[data-ml-msg]') || document.createElement('p');
    var email = form.querySelector('input[type=email]');
    var btn = form.querySelector('button[type=submit]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!email.value || !email.checkValidity()) {
        msg.textContent = 'Please enter a valid email address.';
        email.focus();
        return;
      }
      var data = new FormData();
      data.append('fields[email]', email.value.trim());
      data.append('ml-submit', '1');
      data.append('anticsrf', 'true');
      btn.disabled = true;
      msg.textContent = 'Signing you up…';
      fetch(ACTION, { method: 'POST', body: data, mode: 'no-cors' })
        .then(function () {
          msg.textContent = 'Almost there! Check your inbox and click the link to confirm.';
        })
        .catch(function () {
          msg.textContent = form.hasAttribute('data-unlock') ? '' : 'Something went wrong. Please try again in a moment.';
        })
        .then(function () {
          var addr = email.value.trim();
          form.reset();
          document.dispatchEvent(new CustomEvent('ml:subscribed', { detail: { email: addr, form: form } }));
        })
        .then(function () { btn.disabled = false; });
    });
  });
})();
