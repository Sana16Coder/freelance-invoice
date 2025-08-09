// js/clients.js
import { STORAGE_KEYS, load, save, newId } from './data.js';
import { $, isValidEmail } from './utils.js';

// Form and table elements
const form = $('#client-form');
const idInput = $('#client-id');
const nameInput = $('#client-name');
const emailInput = $('#client-email');
const companyInput = $('#client-company');
const notesInput = $('#client-notes');
const submitBtn = $('#client-submit');
const cancelBtn = $('#client-cancel');
const tbody = $('#clients-tbody');

// Data
let clients = load(STORAGE_KEYS.CLIENTS);
let editingId = null;

// Show all clients in the table
function showClients() {
  if (!clients.length) {
    tbody.innerHTML = `<tr><td colspan="4">No clients yet</td></tr>`;
    return;
  }
  tbody.innerHTML = clients.map(c => `
    <tr>
      <td>${safe(c.name)}</td>
      <td>${safe(c.email)}</td>
      <td>${safe(c.company)}</td>
      <td>
        <button data-id="${c.id}" class="edit-btn">Edit</button>
        <button data-id="${c.id}" class="delete-btn">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Prevent unsafe HTML from breaking page
function safe(str = '') {
  return str.replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

// Reset form fields
function clearForm() {
  form.reset();
  idInput.value = '';
  editingId = null;
  submitBtn.textContent = 'Add Client';
  cancelBtn.style.display = 'none';
}

// Add or edit client
form.addEventListener('submit', e => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const company = companyInput.value.trim();
  const notes = notesInput.value.trim();

  if (!name) return alert('Name is required');
  if (!isValidEmail(email)) return alert('Valid email is required');

  if (editingId) {
    clients = clients.map(c =>
      c.id === editingId ? { ...c, name, email, company, notes } : c
    );
  } else {
    clients.push({ id: newId(), name, email, company, notes, createdAt: new Date().toISOString() });
  }

  save(STORAGE_KEYS.CLIENTS, clients);
  clearForm();
  showClients();
});

// Cancel edit mode
cancelBtn.addEventListener('click', clearForm);

// Handle edit/delete buttons
tbody.addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('edit-btn')) {
    const client = clients.find(c => c.id === id);
    if (!client) return;
    editingId = id;
    idInput.value = id;
    nameInput.value = client.name;
    emailInput.value = client.email;
    companyInput.value = client.company;
    notesInput.value = client.notes;
    submitBtn.textContent = 'Save';
    cancelBtn.style.display = '';
  }

  if (e.target.classList.contains('delete-btn')) {
    if (confirm('Delete this client?')) {
      clients = clients.filter(c => c.id !== id);
      save(STORAGE_KEYS.CLIENTS, clients);
      showClients();
    }
  }
});

// First load
showClients();
