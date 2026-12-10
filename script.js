// Click counter
let count = 0;
const countEl = document.getElementById('count');
document.getElementById('clickBtn').addEventListener('click', () => {
  count++;
  countEl.textContent = count;
});

// Change the header colour
const colors = [
  'linear-gradient(135deg, #4f46e5, #06b6d4)',
  'linear-gradient(135deg, #f97316, #ec4899)',
  'linear-gradient(135deg, #10b981, #3b82f6)',
  'linear-gradient(135deg, #8b5cf6, #f43f5e)'
];
let i = 0;
document.getElementById('colorBtn').addEventListener('click', () => {
  i = (i + 1) % colors.length;
  document.querySelector('.hero').style.background = colors[i];
});
