# Mini Banque - Commandes de test

Ouvrez index.html puis ouvrez la console (F12)

## Tests manuels

### Créer des clients

```javascript
const client1 = bank.createClient('Jean', 'Dupont')
const client2 = bank.createClient('Marie', 'Martin')
const client3 = bank.createClient('Paul', 'Bernard')
```

### Voir les clients

```javascript
bank.clients
```

### Créer des comptes

```javascript
const compte1 = bank.createAccount(client1.id, 'Compte courant')
const compte2 = bank.createAccount(client1.id, 'Compte épargne')
const compte3 = bank.createAccount(client2.id, 'Compte courant')
const compte4 = bank.createAccount(client3.id, 'Compte courant')
```

### Voir les comptes

```javascript
bank.accounts
```

### Faire des dépôts

```javascript
bank.deposit(compte1.id, 1000)
bank.deposit(compte2.id, 5000)
bank.deposit(compte3.id, 2000)
bank.deposit(compte4.id, 3000)
```

### Afficher un solde

```javascript
bank.displayBalance(compte1.id)
```

### Faire des retraits

```javascript
bank.withdraw(compte1.id, 200)
bank.withdraw(compte3.id, 500)
```

### Faire un transfert

```javascript
bank.transfer(compte1.id, compte2.id, 300)
```

### Afficher l'historique

```javascript
bank.displayTransactionHistory(compte1.id)
```

### Afficher le total d'un client

```javascript
bank.displayClientTotal(client1.id)
```

### Afficher le total de la banque

```javascript
bank.displayBankTotal()
```

### Appliquer des intérêts (BONUS)

```javascript
bank.applyInterest(compte2.id, 1.5)
```

### Appliquer des intérêts à tous les comptes (BONUS)

```javascript
bank.applyInterestToAllAccounts(1.5)
```

### Appliquer des frais (BONUS)

```javascript
bank.applyFee(compte1.id, 2)
```

### Appliquer des frais à tous les comptes (BONUS)

```javascript
bank.applyFeeToAllAccounts(2)
```

### Supprimer un compte vide

```javascript
const compteTemp = bank.createAccount(client1.id, 'Compte temporaire')
bank.deleteAccount(compteTemp.id)
```

### Tester la suppression d'un compte avec solde (erreur)

```javascript
bank.deleteAccount(compte1.id)
```

## Tests d'erreurs

### Retrait avec solde insuffisant

```javascript
bank.withdraw(compte1.id, 999999)
```

### Dépôt sur compte inexistant

```javascript
bank.deposit('compte-inexistant', 100)
```

### Montant négatif

```javascript
bank.deposit(compte1.id, -100)
```

### Montant invalide

```javascript
bank.deposit(compte1.id, "abc")
```

### Client avec prénom vide

```javascript
bank.createClient('', 'Test')
```

### Transfert vers le même compte

```javascript
bank.transfer(compte1.id, compte1.id, 100)
```

### Compte pour client inexistant

```javascript
bank.createAccount('client-inexistant', 'Test')
```

### Frais supérieurs au solde

```javascript
const compteTest = bank.createAccount(client1.id, 'Test')
bank.deposit(compteTest.id, 5)
bank.applyFee(compteTest.id, 10)
```

## Commandes utiles

### Réinitialiser

```javascript
bank.clients.length = 0
bank.accounts.length = 0
```

### Chercher un client

```javascript
bank.findClientById(client1.id)
```

### Chercher un compte

```javascript
bank.findAccountById(compte1.id)
```

### Voir tous les comptes d'un client

```javascript
bank.getClientAccounts(client1.id)
```

## Scénario complet à copier-coller

```javascript
const c1 = bank.createClient('Alice', 'Dubois')
const c2 = bank.createClient('Bob', 'Martin')

const a1 = bank.createAccount(c1.id, 'Compte courant')
const a2 = bank.createAccount(c1.id, 'Livret A')
const a3 = bank.createAccount(c2.id, 'Compte courant')

bank.deposit(a1.id, 1500)
bank.deposit(a2.id, 10000)
bank.deposit(a3.id, 3000)

bank.withdraw(a1.id, 500)
bank.transfer(a1.id, a2.id, 200)

bank.displayBalance(a1.id)
bank.displayTransactionHistory(a1.id)
bank.displayClientTotal(c1.id)
bank.displayBankTotal()

bank.applyInterest(a2.id, 1.5)
bank.applyFee(a1.id, 2)

bank.displayBankTotal()
```
