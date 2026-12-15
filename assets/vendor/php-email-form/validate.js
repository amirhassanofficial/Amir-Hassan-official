/**
* PHP Email Form Validation - v3.9
* URL: https://bootstrapmade.com/php-email-form/
* Author: BootstrapMade.com
*/
(function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach( function(e) {
    e.addEventListener('submit', function(event) {
      event.preventDefault();

      let thisForm = this;

      // WhatsApp mode: open a WhatsApp chat with the message pre-filled
      let whatsapp = thisForm.getAttribute('data-whatsapp');
      if (whatsapp) {
        let get = (n) => ((thisForm.querySelector('[name="' + n + '"]') || {}).value || '').trim();
        let text = 'New message from the Amir Hassan website\n\n' +
          'Name: ' + get('name') + '\n' +
          'Email: ' + get('email') + '\n' +
          'Subject: ' + get('subject') + '\n\n' +
          get('message');
        let url = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(text);
        thisForm.querySelector('.error-message').classList.remove('d-block');
        // No 'noopener' feature here: it makes window.open return null even on success
        let win = window.open(url, '_blank');
        if (win) { win.opener = null; } else { window.location.href = url; }
        thisForm.querySelector('.sent-message').classList.add('d-block');
        thisForm.reset();
        return;
      }

      let action = thisForm.getAttribute('action');
      let recaptcha = thisForm.getAttribute('data-recaptcha-site-key');
      
      if( ! action ) {
        displayError(thisForm, 'The form action property is not set!');
        return;
      }
      thisForm.querySelector('.loading').classList.add('d-block');
      thisForm.querySelector('.error-message').classList.remove('d-block');
      thisForm.querySelector('.sent-message').classList.remove('d-block');

      let formData = new FormData( thisForm );

      if ( recaptcha ) {
        if(typeof grecaptcha !== "undefined" ) {
          grecaptcha.ready(function() {
            try {
              grecaptcha.execute(recaptcha, {action: 'php_email_form_submit'})
              .then(token => {
                formData.set('recaptcha-response', token);
                php_email_form_submit(thisForm, action, formData);
              })
            } catch(error) {
              displayError(thisForm, error);
            }
          });
        } else {
          displayError(thisForm, 'The reCaptcha javascript API url is not loaded!')
        }
      } else {
        php_email_form_submit(thisForm, action, formData);
      }
    });
  });

  function php_email_form_submit(thisForm, action, formData) {
    fetch(action, {
      method: 'POST',
      body: formData,
      headers: {'X-Requested-With': 'XMLHttpRequest'}
    })
    .then(response => {
      if( response.ok ) {
        return response.text();
      } else {
        throw new Error(`${response.status} ${response.statusText} ${response.url}`); 
      }
    })
    .then(data => {
      thisForm.querySelector('.loading').classList.remove('d-block');
      // FormSubmit (formsubmit.co) replies with JSON: {"success":"true", "message": "..."}
      let json = null;
      try { json = JSON.parse(data); } catch (e) {}
      if (json && String(json.success) !== 'true') {
        throw new Error(json.message || 'Form submission failed. Please try again.');
      }
      if (data.trim() == 'OK' || json) {
        thisForm.querySelector('.sent-message').classList.add('d-block');
        thisForm.reset(); 
      } else {
        throw new Error(data ? data : 'Form submission failed and no error message returned from: ' + action); 
      }
    })
    .catch((error) => {
      displayError(thisForm, error);
    });
  }

  function displayError(thisForm, error) {
    thisForm.querySelector('.loading').classList.remove('d-block');
    thisForm.querySelector('.error-message').innerHTML = error;
    thisForm.querySelector('.error-message').classList.add('d-block');
  }

})();
