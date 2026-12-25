const goal = 30000;
// Update this number when you confirm new donations. It is intentionally manual.
const raised = 0;
const pct = Math.min(100, Math.round((raised / goal) * 100));
document.getElementById('progressFill').style.width = pct + '%';
document.getElementById('raisedText').textContent = '₹' + raised.toLocaleString('en-IN') + ' raised';
document.getElementById('percentText').textContent = pct + '% funded';
document.getElementById('year').textContent = new Date().getFullYear();
let amount = 200;
const upiBase = 'upi://pay?pa=ashufragz0@ybl&pn=ASHIQ&cu=INR';
function updatePay(){ document.getElementById('upiPay').href = upiBase + '&am=' + amount; }
document.querySelectorAll('[data-amount]').forEach(btn => btn.addEventListener('click', () => {
  amount = Number(btn.dataset.amount);
  document.querySelectorAll('[data-amount]').forEach(b => b.classList.toggle('selected', b === btn));
  updatePay();
}));
document.getElementById('copyUpi').addEventListener('click', async () => {
  const btn = document.getElementById('copyUpi');
  try { await navigator.clipboard.writeText('ashufragz0@ybl'); btn.textContent = 'COPIED!'; }
  catch { btn.textContent = 'ashufragz0@ybl'; }
  setTimeout(() => btn.textContent = 'COPY', 1800);
});
updatePay();
