// Character Count
const form = document.getElementById('feedback-form');
const display = document.getElementById('feedback-display');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const comments = document.getElementById('comments');
const charCount = document.getElementById('char-count');

function updateCount() {
  charCount.textContent = `${comments.value.length} / ${comments.maxLength}`;
}
updateCount();

// Validation Helpers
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
  return s.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
}

// Tooltips
function getTip(el) {
  if (el === nameInput) return 'Enter your full name.';
  if (el === emailInput) return 'Use a valid email like randomperson@example.com.';
  if (el === comments) return 'Max 300 characters.';
  return '';
}

const tooltip = document.createElement('div');
tooltip.style.position = 'fixed';
tooltip.style.padding = '6px 10px';
tooltip.style.borderRadius = '6px';
tooltip.style.background = '#111827';
tooltip.style.color = '#e5e7eb';
tooltip.style.fontSize = '0.85rem';
tooltip.style.opacity = '0';
tooltip.style.transition = 'opacity .12s, transform .12s';
tooltip.style.pointerEvents = 'none';
tooltip.style.transform = 'translate(-50%, -16px)';
document.body.appendChild(tooltip);

function showTip(text, x, y) {
  if (!text) return;
  tooltip.textContent = text;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y - 16}px`;
  tooltip.style.opacity = '1';
  tooltip.style.transform = 'translate(-50%, -18px)';
}
function hideTip() {
  tooltip.style.opacity = '0';
  tooltip.style.transform = 'translate(-50%, -16px)';
}

// Event Delegation for Form Fields
form.addEventListener('input', (e) => {
  if (e.target === comments) updateCount();
});

form.addEventListener('mouseover', (e) => {
  const t = e.target;
  if (t === nameInput || t === emailInput || t === comments) {
    showTip(getTip(t), e.clientX, e.clientY);
  }
});

form.addEventListener('mousemove', (e) => {
  if (tooltip.style.opacity === '1') {
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top = `${e.clientY - 16}px`;
  }
});

form.addEventListener('mouseout', (e) => {
  const t = e.target;
  if (t === nameInput || t === emailInput || t === comments) hideTip();
});

// Form Submission & Validation & Feedback Rendering
form.addEventListener('submit', (e) => {
  e.preventDefault();
  e.stopPropagation();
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
  hideTip();
});

// Stop Propagation & Background Handler
form.addEventListener('click', (e) => {
  e.stopPropagation();
});

document.addEventListener('click', (e) => {
  if (!form.contains(e.target)) {
    clearErrors();
    hideTip();
  }
});