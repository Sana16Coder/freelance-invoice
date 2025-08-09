// js/invoices.js
import { STORAGE_KEYS, load, save, newId } from './data.js';
import { $, formatCurrency } from './utils.js';

let invoices = load(STORAGE_KEYS.INVOICES);

const clientSelect = $('#invoice-client');
const form = $('#invoice-form');
const tbody = $('#invoices-tbody');

function fillClients() {
  const clients = load(STORAGE_KEYS.CLIENTS);
  if (!clients.length) {
    clientSelect.innerHTML = `<option>— No clients —</option>`;
    return;
  }
  clientSelect.innerHTML = clients.map(c =>
    `<option value="${c.id}">${c.name}${c.company ? ' ('+c.company+')' : ''}</option>`
  ).join('');
}

function showInvoices() {
  invoices = load(STORAGE_KEYS.INVOICES);
  if (!invoices.length) {
    tbody.innerHTML = `<tr><td colspan="6">No invoices yet</td></tr>`;
    return;
  }
  const clientNames = Object.fromEntries(load(STORAGE_KEYS.CLIENTS).map(c => [c.id, c.name]));
  tbody.innerHTML = invoices.map(inv => `
    <tr>
      <td>${escape(inv.clientId ? clientNames[inv.clientId] : 'Unknown')}</td>
      <td>${escape(inv.title)}</td>
      <td>${formatCurrency(inv.amount)}</td>
      <td>${escape(inv.date)}</td>
      <td>${inv.paid ? 'Yes' : 'No'}</td>
      <td>
        <button class="toggle-paid" data-id="${inv.id}">${inv.paid ? 'Mark Unpaid' : 'Mark Paid'}</button>
        <button class="delete" data-id="${inv.id}">Delete</button>
      </td>
    </tr>
  `).join('');
}

function escape(s = '') {
  return String(s).replace(/[&<>"']/g, ch =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch])
  );
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = {
    id: newId(),
    clientId: clientSelect.value,
    title: $('#invoice-title').value.trim(),
    description: $('#invoice-desc').value.trim(),
    amount: parseFloat($('#invoice-amount').value) || 0,
    date: $('#invoice-date').value,
    paid: $('#invoice-paid').checked,
    createdAt: new Date().toISOString()
  };
  if (!data.clientId) return alert('Choose a client.');
  if (!data.title) return alert('Title is required.');
  invoices.push(data);
  save(STORAGE_KEYS.INVOICES, invoices);
  form.reset();
  showInvoices();
});

tbody.addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (e.target.classList.contains('toggle-paid')) {
    invoices = invoices.map(inv => inv.id === id ? { ...inv, paid: !inv.paid } : inv);
  } else if (e.target.classList.contains('delete')) {
    if (!confirm('Delete invoice?')) return;
    invoices = invoices.filter(inv => inv.id !== id);
  }
  save(STORAGE_KEYS.INVOICES, invoices);
  showInvoices();
});

fillClients();
showInvoices();
