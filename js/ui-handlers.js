import { createClient } from './clients.js';
import { createAccount, deleteAccount } from './accounts.js';
import { deposit, withdraw, transfer } from './transactions.js';
import { displayClients, displayAccounts, updateSelects } from './ui-display.js';
import { saveToLocalStorage } from './storage.js';

function refreshUI() {
  displayClients();
  displayAccounts();
  updateSelects();
  saveToLocalStorage();
}

function handleForm(formId, handler) {
  document.getElementById(formId).addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await handler(e);
      refreshUI();
    } catch (error) {
      alert('Erreur : ' + error.message);
    }
  });
}

export function initHandlers() {
  handleForm('create-client-form', () => {
    createClient(
      document.getElementById('client-firstname').value,
      document.getElementById('client-lastname').value
    );
    alert('Client créé avec succès !');
    document.getElementById('create-client-form').reset();
  });

  handleForm('create-account-form', () => {
    createAccount(
      document.getElementById('account-client-id').value,
      document.getElementById('account-name').value
    );
    alert('Compte créé avec succès !');
    document.getElementById('create-account-form').reset();
    document.getElementById('account-name').value = 'Compte courant';
  });

  handleForm('delete-account-form', () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce compte ?')) return;
    deleteAccount(document.getElementById('delete-account-id').value);
    alert('Compte supprimé avec succès !');
    document.getElementById('delete-account-form').reset();
  });

  handleForm('deposit-form', () => {
    deposit(
      document.getElementById('deposit-account-id').value,
      parseFloat(document.getElementById('deposit-amount').value)
    );
    alert('Dépôt effectué avec succès !');
    document.getElementById('deposit-form').reset();
  });

  handleForm('withdraw-form', () => {
    withdraw(
      document.getElementById('withdraw-account-id').value,
      parseFloat(document.getElementById('withdraw-amount').value)
    );
    alert('Retrait effectué avec succès !');
    document.getElementById('withdraw-form').reset();
  });

  handleForm('transfer-form', () => {
    transfer(
      document.getElementById('transfer-from-account').value,
      document.getElementById('transfer-to-account').value,
      parseFloat(document.getElementById('transfer-amount').value)
    );
    alert('Transfert effectué avec succès !');
    document.getElementById('transfer-form').reset();
  });
}

export { refreshUI };
