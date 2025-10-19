const comments = document.getElementById('comments');
const charCount = document.getElementById('char-count');

function updateCount() {
  charCount.textContent = `${comments.value.length} / ${comments.maxLength}`;
}

comments.addEventListener('input', updateCount);

updateCount();

const fields = document.querySelectorAll('#name, #email, #comments');
const tips = new Map([
  [document.getElementById('name'), 'Enter your full name.'],
  [document.getElementById('email'), 'Use a valid email like name@example.com.'],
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