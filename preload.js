// Preload script for secure communication
// Currently minimal but can be extended if needed
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Add any secure APIs here if needed
});