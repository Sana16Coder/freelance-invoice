// js/main.js
import { STORAGE_KEYS, load } from './data.js';
import { formatCurrency, $ } from './utils.js';

function updateStats() {
  const clients = load(STORAGE_KEYS.CLIENTS);
  const invoices = load(STORAGE_KEYS.INVOICES);
  $('#total-clients').textContent = clients.length;
  $('#total-invoices').textContent = invoices.length;
  const totalValue = invoices.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  $('#total-value').textContent = formatCurrency(totalValue);
  const paid = invoices.filter(i => i.paid).length;
  const unpaid = invoices.length - paid;
  $('#paid-unpaid').textContent = `${paid} / ${unpaid}`;
}

async function loadRandomQuote() {
  try {
    const res = await fetch('data/quotes.json');
    if (!res.ok) throw new Error('quotes fetch failed');
    const quotes = await res.json();
    if (!Array.isArray(quotes) || !quotes.length) throw new Error('no quotes');
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    $('#quote-text').textContent = q.text || '—';
    $('#quote-author').textContent = q.author ? `— ${q.author}` : '— Unknown';
  } catch (e) {
    console.warn('quote load error', e);
    $('#quote-text').textContent = 'Keep going — you’re doing great!';
    $('#quote-author').textContent = '';
  }
}

updateStats();
loadRandomQuote();
