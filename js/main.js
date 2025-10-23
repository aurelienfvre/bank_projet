import * as clientsModule from './clients.js';
import * as accountsModule from './accounts.js';
import * as transactionsModule from './transactions.js';
import * as displayModule from './display.js';
import * as bonusModule from './bonus.js';
import * as dataModule from './data.js';

window.bank = {
  createClient: clientsModule.createClient,
  findClientById: clientsModule.findClientById,
  createAccount: accountsModule.createAccount,
  deleteAccount: accountsModule.deleteAccount,
  findAccountById: accountsModule.findAccountById,
  getClientAccounts: accountsModule.getClientAccounts,
  deposit: transactionsModule.deposit,
  withdraw: transactionsModule.withdraw,
  transfer: transactionsModule.transfer,
  displayBalance: displayModule.displayBalance,
  displayTransactionHistory: displayModule.displayTransactionHistory,
  displayClientTotal: displayModule.displayClientTotal,
  displayBankTotal: displayModule.displayBankTotal,
  applyInterest: bonusModule.applyInterest,
  applyFee: bonusModule.applyFee,
  applyInterestToAllAccounts: bonusModule.applyInterestToAllAccounts,
  applyFeeToAllAccounts: bonusModule.applyFeeToAllAccounts,
  clients: dataModule.clients,
  accounts: dataModule.accounts
};

console.log('Mini Banque chargée !');
console.log('Toutes les fonctions sont disponibles via l\'objet "bank"');
console.log('Exemple: bank.createClient("Jean", "Dupont")');
