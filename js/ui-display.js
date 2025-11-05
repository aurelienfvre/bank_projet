import { clients, accounts } from './data.js';
import { findClientById } from './clients.js';

export function displayClients() {
  const list = document.getElementById('clients-list');
  if (clients.length === 0) {
    list.innerHTML = '<p>Aucun client enregistré.</p>';
    return;
  }
  list.innerHTML = '<table><thead><tr><th>ID</th><th>Prénom</th><th>Nom</th><th>Date de création</th></tr></thead><tbody>' +
    clients.map(c => `<tr><td>${c.id}</td><td>${c.firstName}</td><td>${c.lastName}</td><td>${new Date(c.createdAt).toLocaleString()}</td></tr>`).join('') +
    '</tbody></table>';
}

export function displayAccounts() {
  const list = document.getElementById('accounts-list');
  if (accounts.length === 0) {
    list.innerHTML = '<p>Aucun compte enregistré.</p>';
    return;
  }
  list.innerHTML = '<table><thead><tr><th>ID Compte</th><th>Client</th><th>Nom du compte</th><th>Solde</th><th>Date de création</th></tr></thead><tbody>' +
    accounts.map(a => {
      const client = findClientById(a.clientId);
      const clientName = client ? `${client.firstName} ${client.lastName}` : 'Client introuvable';
      return `<tr><td>${a.id}</td><td>${clientName}</td><td>${a.name}</td><td>${a.balance.toFixed(2)} €</td><td>${new Date(a.createdAt).toLocaleString()}</td></tr>`;
    }).join('') +
    '</tbody></table>';
}

export function updateSelects() {
  document.querySelectorAll('#account-client-id').forEach(select => {
    select.innerHTML = '<option value="">Sélectionner un client</option>' +
      clients.map(c => `<option value="${c.id}">${c.firstName} ${c.lastName}</option>`).join('');
  });

  const accountSelectors = '#delete-account-id, #deposit-account-id, #withdraw-account-id, #transfer-from-account, #transfer-to-account';
  document.querySelectorAll(accountSelectors).forEach(select => {
    const placeholder = select.id.includes('delete') ? 'Sélectionner un compte' :
                       select.id.includes('from') ? 'Compte source' :
                       select.id.includes('to') ? 'Compte destination' : 'Sélectionner un compte';
    select.innerHTML = `<option value="">${placeholder}</option>` +
      accounts.map(a => {
        const client = findClientById(a.clientId);
        const clientName = client ? `${client.firstName} ${client.lastName}` : 'Client introuvable';
        return `<option value="${a.id}">${a.name} - ${clientName} (${a.balance.toFixed(2)} €)</option>`;
      }).join('');
  });
}
