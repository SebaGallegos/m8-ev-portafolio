// Base de datos en memoria para usuarios
const usuarios = [];
let nextId = 1;

// Tokens de refresco almacenados
const refreshTokens = new Set();

module.exports = {
  usuarios,
  getNextId: () => nextId++,
  refreshTokens
};
