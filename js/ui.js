import { loadFromLocalStorage } from './storage.js';
import { initHandlers, refreshUI } from './ui-handlers.js';

loadFromLocalStorage();
initHandlers();
refreshUI();
