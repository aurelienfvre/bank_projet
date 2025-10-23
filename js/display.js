import { accounts } from './data.js';
import { clients } from './data.js';
import { validateAccountExists, getClientAccounts } from './accounts.js';
import { validateClientExists } from './clients.js';

export function displayBalance(accountId) {
  const account = validateAccountExists(accountId);
  const client = validateClientExists(account.clientId);

  console.log('\n================================');
  console.log('SOLDE DU COMPTE');
  console.log('================================');
  console.log(`Client: ${client.firstName} ${client.lastName}`);
  console.log(`Compte: ${account.name}`);
  console.log(`Solde: ${account.balance}€`);
  console.log('================================\n');
}

export function displayTransactionHistory(accountId) {
  const account = validateAccountExists(accountId);
  const client = validateClientExists(account.clientId);

  console.log('\n================================');
  console.log('HISTORIQUE DES TRANSACTIONS');
  console.log('================================');
  console.log(`Client: ${client.firstName} ${client.lastName}`);
  console.log(`Compte: ${account.name}`);
  console.log('================================');

  if (account.transactions.length === 0) {
    console.log('Aucune transaction');
  } else {
    account.transactions.forEach((transaction, index) => {
      const sign = transaction.amount >= 0 ? '+' : '';
      console.log(`\n${index + 1}. ${transaction.type.toUpperCase()}`);
      console.log(`   Date: ${transaction.date.toLocaleString('fr-FR')}`);
      console.log(`   Montant: ${sign}${transaction.amount}€`);
      console.log(`   Solde après: ${transaction.balanceAfter}€`);
      console.log(`   Description: ${transaction.description}`);
    });
  }

  console.log('\n================================\n');
}

export function displayClientTotal(clientId) {
  const client = validateClientExists(clientId);
  const clientAccounts = getClientAccounts(clientId);

  const total = clientAccounts.reduce((sum, account) => sum + account.balance, 0);

  console.log('\n================================');
  console.log('TOTAL CLIENT');
  console.log('================================');
  console.log(`Client: ${client.firstName} ${client.lastName}`);
  console.log(`Nombre de comptes: ${clientAccounts.length}`);
  console.log('--------------------------------');

  clientAccounts.forEach(account => {
    console.log(`${account.name}: ${account.balance}€`);
  });

  console.log('--------------------------------');
  console.log(`TOTAL: ${total}€`);
  console.log('================================\n');

  return total;
}

export function displayBankTotal() {
  const total = accounts.reduce((sum, account) => sum + account.balance, 0);

  console.log('\n================================');
  console.log('TOTAL BANQUE');
  console.log('================================');
  console.log(`Nombre de clients: ${clients.length}`);
  console.log(`Nombre de comptes: ${accounts.length}`);
  console.log(`TOTAL des dépôts: ${total}€`);
  console.log('================================\n');

  return total;
}
