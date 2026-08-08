const fields = ['queries', 'minutes', 'hourly', 'rate', 'aiCost', 'setup'];
const fmt = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });
function val(id) { return Number(document.getElementById(id).value || 0); }
function money(n) { return 'PKR ' + fmt.format(Math.round(n)); }
function number(n, digits = 1) { return Number(n).toFixed(digits); }
function calculate() {
  const queries = val('queries');
  const minutes = val('minutes');
  const hourly = val('hourly');
  const rate = val('rate') / 100;
  const aiCost = val('aiCost');
  const setup = val('setup');
  const manualHours = (queries * minutes) / 60;
  const manualCost = manualHours * hourly;
  const hoursSaved = manualHours * rate;
  const grossSavings = hoursSaved * hourly;
  const netSavings = grossSavings - aiCost;
  const annualSavings = netSavings * 12;
  const payback = netSavings > 0 ? setup / netSavings : 0;
  const roi = setup > 0 ? ((annualSavings - setup) / setup) * 100 : 0;
  const fte = hoursSaved / 160;
  document.getElementById('manualHours').textContent = number(manualHours);
  document.getElementById('manualCost').textContent = money(manualCost);
  document.getElementById('hoursSaved').textContent = number(hoursSaved);
  document.getElementById('netSavings').textContent = money(netSavings);
  document.getElementById('annualSavings').textContent = money(annualSavings);
  document.getElementById('payback').textContent = netSavings > 0 ? number(payback) : 'No payback';
  document.getElementById('roi').textContent = number(roi, 0) + '%';
  document.getElementById('fte').textContent = number(fte, 2);
}
function setExample(values) {
  Object.entries(values).forEach(([id, value]) => { document.getElementById(id).value = value; });
  calculate();
}
fields.forEach(id => document.getElementById(id).addEventListener('input', calculate));
document.getElementById('telecomExample').addEventListener('click', () => setExample({queries:1800, minutes:8, hourly:700, rate:55, aiCost:12000, setup:75000}));
document.getElementById('emailExample').addEventListener('click', () => setExample({queries:650, minutes:12, hourly:500, rate:40, aiCost:8000, setup:45000}));
calculate();
