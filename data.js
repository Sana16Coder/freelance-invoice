// js/data.js
export const STORAGE_KEYS = {
  CLIENTS: 'freelance_clients_v1',
  INVOICES: 'freelance_invoices_v1'
};

export function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    console.error('load error', e);
    return [];
  }
}

export function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function newId() {
  return Date.now().toString();
}
