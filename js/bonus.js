import { accounts, TRANSACTION_TYPES } from './data.js';
import { validateAccountExists } from './accounts.js';
import { createTransaction } from './transactions.js';

export function applyInterest(accountId, rate) {
  if (typeof rate !== 'number' || rate < 0) {
    throw new Error('Le taux d\'intérêt doit être un nombre positif');
  }

  const account = validateAccountExists(accountId);
  const interestAmount = Math.round((account.balance * rate / 100) * 100) / 100;

  if (interestAmount > 0) {
    account.balance += interestAmount;
    createTransaction(
      account,
      TRANSACTION_TYPES.INTEREST,
      interestAmount,
      `Intérêts annuels à ${rate}%`
    );

    console.log(`Intérêts de ${interestAmount}€ appliqués au compte ${accountId} (taux: ${rate}%). Nouveau solde: ${account.balance}€`);
  }

  return account;
}

export function applyFee(accountId, fee) {
  if (typeof fee !== 'number' || fee < 0) {
    throw new Error('Les frais doivent être un nombre positif');
  }

  const account = validateAccountExists(accountId);

  if (account.balance < fee) {
    throw new Error(`Solde insuffisant pour prélever les frais de ${fee}€. Solde actuel: ${account.balance}€`);
  }

  account.balance -= fee;
  createTransaction(
    account,
    TRANSACTION_TYPES.FEE,
    -fee,
    `Frais de tenue de compte mensuel`
  );

  console.log(`Frais de ${fee}€ prélevés sur le compte ${accountId}. Nouveau solde: ${account.balance}€`);
  return account;
}

export function applyInterestToAllAccounts(rate) {
  console.log(`\nApplication des intérêts de ${rate}% à tous les comptes...`);
  accounts.forEach(account => {
    try {
      applyInterest(account.id, rate);
    } catch (error) {
      console.error(`Erreur lors de l'application des intérêts au compte ${account.id}: ${error.message}`);
    }
  });
}

export function applyFeeToAllAccounts(fee) {
  console.log(`\nApplication des frais de ${fee}€ à tous les comptes...`);
  accounts.forEach(account => {
    try {
      applyFee(account.id, fee);
    } catch (error) {
      console.error(`Erreur lors de l'application des frais au compte ${account.id}: ${error.message}`);
    }
  });
}
