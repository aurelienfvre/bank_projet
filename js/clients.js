import { clients } from './data.js';

export function createClient(firstName, lastName) {
  if (!firstName || typeof firstName !== 'string' || firstName.trim() === '') {
    throw new Error('Le prénom est requis et doit être une chaîne non vide');
  }

  if (!lastName || typeof lastName !== 'string' || lastName.trim() === '') {
    throw new Error('Le nom est requis et doit être une chaîne non vide');
  }

  const client = {
    id: crypto.randomUUID(),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    createdAt: new Date()
  };

  clients.push(client);
  console.log(`Client créé: ${client.firstName} ${client.lastName} (ID: ${client.id})`);

  return client;
}

export function findClientById(clientId) {
  return clients.find(client => client.id === clientId);
}

export function validateClientExists(clientId) {
  const client = findClientById(clientId);

  if (!client) {
    throw new Error(`Client avec l'ID ${clientId} introuvable`);
  }

  return client;
}
