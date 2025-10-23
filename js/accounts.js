import { accounts } from './data.js';
import { validateClientExists } from './clients.js';

export function createAccount(clientId, accountName = 'Compte courant') {
  validateClientExists(clientId);

  if (!accountName || typeof accountName !== 'string' || accountName.trim() === '') {
    throw new Error('Le nom du compte doit être une chaîne non vide');
  }

  const account = {
    id: crypto.randomUUID(),
    clientId,
    name: accountName.trim(),
    balance: 0,
    transactions: [],
    createdAt: new Date()
  };

  accounts.push(account);
  console.log(`Compte créé: ${account.name} pour le client ${clientId} (ID compte: ${account.id})`);

  return account;
}

export function findAccountById(accountId) {
  return accounts.find(account => account.id === accountId);
}

export function validateAccountExists(accountId) {
  const account = findAccountById(accountId);

  if (!account) {
    throw new Error(`Compte avec l'ID ${accountId} introuvable`);
  }

  return account;
}

export function getClientAccounts(clientId) {
  validateClientExists(clientId);
  return accounts.filter(account => account.clientId === clientId);
}

export function deleteAccount(accountId) {
  const account = validateAccountExists(accountId);

  if (account.balance !== 0) {
    throw new Error(`Impossible de supprimer le compte ${accountId}: le solde doit être à 0 (solde actuel: ${account.balance}€)`);
  }

  const index = accounts.findIndex(acc => acc.id === accountId);
  accounts.splice(index, 1);

  console.log(`Compte ${accountId} supprimé avec succès`);
  return true;
}
