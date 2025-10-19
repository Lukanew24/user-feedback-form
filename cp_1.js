const comments = document.getElementById('comments');
const charCount = document.getElementById('char-count');

function updateCount() {
  charCount.textContent = `${comments.value.length} / ${comments.maxLength}`;
}

comments.addEventListener('input', updateCount);

updateCount();