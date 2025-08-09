// js/utils.js
export const $ = (sel) => document.querySelector(sel);
export const $$ = (sel) => Array.from(document.querySelectorAll(sel));

export function formatCurrency(n) {
  const num = Number(n) || 0;
  return num.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
}

export function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}
