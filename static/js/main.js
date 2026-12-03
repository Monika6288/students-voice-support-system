// StudentVoice — Main JavaScript

// Mobile menu toggle
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const auth  = document.querySelector('.nav-auth');
  if (links) {
    const isOpen = links.style.display === 'flex';
    links.style.cssText = isOpen
      ? ''
      : 'display:flex;flex-direction:column;position:fixed;top:64px;left:0;right:0;background:rgba(10,77,104,0.97);backdrop-filter:blur(16px);padding:1.5rem 2.5rem;gap:1rem;border-bottom:1px solid rgba(255,255,255,0.1);z-index:99;';
    if (auth) auth.style.cssText = isOpen
      ? ''
      : 'display:flex;flex-direction:column;position:fixed;top:' + (64 + links.querySelectorAll('li').length * 44 + 30) + 'px;left:0;right:0;background:rgba(10,77,104,0.97);padding:0 2.5rem 1.5rem;z-index:99;gap:0.5rem;';
  }
}

// Auto-dismiss alerts
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.alert').forEach(alert => {
    setTimeout(() => {
      alert.style.transition = 'opacity 0.4s, transform 0.4s';
      alert.style.opacity = '0';
      alert.style.transform = 'translateX(20px)';
      setTimeout(() => alert.remove(), 400);
    }, 5000);
  });

  // Animate elements on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeUp 0.6s ease both';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .step-card, .suggestion-card, .board-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // Character counter for textareas
  document.querySelectorAll('textarea.form-input').forEach(ta => {
    const maxLen = ta.getAttribute('maxlength');
    if (maxLen) {
      const counter = document.createElement('div');
      counter.style.cssText = 'text-align:right;font-size:0.75rem;color:#5a8a96;margin-top:3px;';
      counter.textContent = `0 / ${maxLen}`;
      ta.parentNode.appendChild(counter);
      ta.addEventListener('input', () => {
        counter.textContent = `${ta.value.length} / ${maxLen}`;
      });
    }
  });

  // File input display
  document.querySelectorAll('input[type="file"].form-file').forEach(input => {
    const label = document.createElement('div');
    label.style.cssText = 'margin-top:0.4rem;font-size:0.82rem;color:#5a8a96;';
    input.parentNode.appendChild(label);
    input.addEventListener('change', () => {
      label.textContent = input.files[0] ? `📎 ${input.files[0].name}` : '';
    });
  });

  // Priority colour update
  const prioritySelect = document.querySelector('select[name="priority"]');
  if (prioritySelect) {
    const colors = { low: '#088395', medium: '#0369a1', high: '#92400e', urgent: '#991b1b' };
    prioritySelect.addEventListener('change', () => {
      prioritySelect.style.color = colors[prioritySelect.value] || '';
      prioritySelect.style.fontWeight = '600';
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Ticket ID auto-uppercase
  const ticketInput = document.querySelector('input[name="ticket_id"]');
  if (ticketInput) {
    ticketInput.addEventListener('input', () => {
      const pos = ticketInput.selectionStart;
      ticketInput.value = ticketInput.value.toUpperCase();
      ticketInput.setSelectionRange(pos, pos);
    });
  }
});

// CSRF helper
function getCookie(name) {
  return document.cookie.split('; ').find(r => r.startsWith(name + '='))?.split('=')[1] || '';
}