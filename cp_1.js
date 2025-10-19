// Character Count
const comments = document.getElementById('comments');
const charCount = document.getElementById('char-count');

function updateCount() {
  charCount.textContent = `${comments.value.length} / ${comments.maxLength}`;
}

comments.addEventListener('input', updateCount);
updateCount();

// Tooltips
const fields = document.querySelectorAll('#name, #email, #comments');
const tips = new Map([
  [document.getElementById('name'), 'Enter your full name.'],
  [document.getElementById('email'), 'Use a valid email like randomperson@example.com.'],
  [document.getElementById('comments'), 'Max 300 characters.']
]);


const tooltip = document.createElement('div');
tooltip.style.position = 'fixed';
tooltip.style.padding = '6px 10px';
tooltip.style.borderRadius = '6px';
tooltip.style.background = '#111827';
tooltip.style.color = '#e5e7eb';
tooltip.style.fontSize = '0.85rem';
tooltip.style.opacity = '0';
tooltip.style.transition = 'opacity .15s';
tooltip.style.pointerEvents = 'none';
document.body.appendChild(tooltip);

fields.forEach(field => {
  field.addEventListener('mouseover', e => {
    const text = tips.get(field);
    if (!text) return;
    tooltip.textContent = text;
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top = `${e.clientY - 20}px`;
    tooltip.style.opacity = '1';
  });
  field.addEventListener('mousemove', e => {
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top = `${e.clientY - 20}px`;
  });
  field.addEventListener('mouseout', () => {
    tooltip.style.opacity = '0';
  });
});

// Validation + Rendering
const form = document.getElementById('feedback-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const display = document.getElementById('feedback-display');

function emailValid(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function setError(field, msg) {
  let el = field.parentElement.querySelector('.error-inline');
  if (!el) {
    el = document.createElement('small');
    el.className = 'error-inline';
    el.style.color = '#f43f5e';
    el.style.display = 'block';
    el.style.marginTop = '6px';
    field.parentElement.appendChild(el);
  }
  el.textContent = msg || '';
}

function clearErrors() {
  form.querySelectorAll('.error-inline').forEach(e => (e.textContent = ''));
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, ch => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'
  }[ch]));
}

form.addEventListener('submit', e => {
  e.preventDefault();
  clearErrors();

  let ok = true;

  if (!nameInput.value.trim()) {
    setError(nameInput, 'Name is required.');
    ok = false;
  }

  if (!emailInput.value.trim()) {
    setError(emailInput, 'Email is required.');
    ok = false;
  } else if (!emailValid(emailInput.value)) {
    setError(emailInput, 'Enter a valid email.');
    ok = false;
  }

  if (!comments.value.trim()) {
    setError(comments, 'Please add a comment.');
    ok = false;
  }

  if (!ok) return;

  const card = document.createElement('article');
  card.style.background = '#0b1220';
  card.style.border = '1px solid #1f2937';
  card.style.borderRadius = '12px';
  card.style.padding = '14px';
  card.style.color = '#e5e7eb';
  card.innerHTML = `
    <div style="color:#94a3b8; font-size:.9rem; margin-bottom:8px;">
      <strong>${escapeHtml(nameInput.value)}</strong> • <em>${escapeHtml(emailInput.value)}</em>
    </div>
    <p style="margin:0;">${escapeHtml(comments.value).replace(/\n/g, '<br>')}</p>
  `;
  display.prepend(card);

  form.reset();
  updateCount();
  tooltip.style.opacity = '0';
});