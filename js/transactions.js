import { TRANSACTION_TYPES } from './data.js';
import { validateAccountExists } from './accounts.js';

function validateAmount(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) {
    throw new Error('Le montant doit être un nombre');
  }

  if (amount <= 0) {
    throw new Error('Le montant doit être positif');
  }
}

function createTransaction(account, type, amount, description = '') {
  const transaction = {
    id: crypto.randomUUID(),
    type,
    amount,
    description,
    balanceAfter: account.balance,
    date: new Date()
  };

  account.transactions.push(transaction);
  return transaction;
}

export function deposit(accountId, amount) {
  validateAmount(amount);
  const account = validateAccountExists(accountId);

  account.balance += amount;
  createTransaction(
    account,
    TRANSACTION_TYPES.DEPOSIT,
    amount,
    `Dépôt de ${amount}€`
  );

  console.log(`Dépôt de ${amount}€ sur le compte ${accountId}. Nouveau solde: ${account.balance}€`);
  return account;
}

export function withdraw(accountId, amount) {
  validateAmount(amount);
  const account = validateAccountExists(accountId);

  if (account.balance < amount) {
    throw new Error(`Solde insuffisant sur le compte ${accountId}. Solde: ${account.balance}€, retrait demandé: ${amount}€`);
  }

  account.balance -= amount;
  createTransaction(
    account,
    TRANSACTION_TYPES.WITHDRAWAL,
    -amount,
    `Retrait de ${amount}€`
  );

  console.log(`Retrait de ${amount}€ du compte ${accountId}. Nouveau solde: ${account.balance}€`);
  return account;
}

export function transfer(fromAccountId, toAccountId, amount) {
  validateAmount(amount);

  if (fromAccountId === toAccountId) {
    throw new Error('Impossible de transférer de l\'argent vers le même compte');
  }

  const fromAccount = validateAccountExists(fromAccountId);
  const toAccount = validateAccountExists(toAccountId);

  if (fromAccount.balance < amount) {
    throw new Error(`Solde insuffisant sur le compte ${fromAccountId}. Solde: ${fromAccount.balance}€, transfert demandé: ${amount}€`);
  }

  fromAccount.balance -= amount;
  createTransaction(
    fromAccount,
    TRANSACTION_TYPES.TRANSFER,
    -amount,
    `Transfert de ${amount}€ vers le compte ${toAccountId}`
  );

  toAccount.balance += amount;
  createTransaction(
    toAccount,
    TRANSACTION_TYPES.TRANSFER,
    amount,
    `Transfert de ${amount}€ depuis le compte ${fromAccountId}`
  );

  console.log(`Transfert de ${amount}€ du compte ${fromAccountId} vers ${toAccountId}`);

  return { fromAccount, toAccount };
}

export { createTransaction };
