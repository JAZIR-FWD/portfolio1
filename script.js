// Basic interactivity: mobile menu + contact form demo + year update

document.addEventListener('DOMContentLoaded', () => {
  // year
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // hamburger toggle (simple)
  const ham = document.getElementById('hamburger');
  ham && ham.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
    ham.classList.toggle('open');
  });

  // contact form (demo: does not send email — replace with your backend or email service)
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const clearBtn = document.getElementById('clearBtn');
  const status = document.getElementById('formStatus');

  sendBtn && sendBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill all fields.';
      return;
    }

    // Simulate send
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';

    setTimeout(() => {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send message';
      status.textContent = 'Thanks — message sent (demo). Replace with your API.';
      form.reset();
    }, 900);
  });

  clearBtn && clearBtn.addEventListener('click', () => {
    form.reset();
    status.textContent = '';
  });
});
