import { clients, accounts } from './data.js';

export function saveToLocalStorage() {
  localStorage.setItem('bank_clients', JSON.stringify(clients));
  localStorage.setItem('bank_accounts', JSON.stringify(accounts));
}

export function loadFromLocalStorage() {
  const savedClients = localStorage.getItem('bank_clients');
  const savedAccounts = localStorage.getItem('bank_accounts');
  if (savedClients) {
    clients.length = 0;
    clients.push(...JSON.parse(savedClients));
  }
  if (savedAccounts) {
    accounts.length = 0;
    accounts.push(...JSON.parse(savedAccounts));
  }
}
