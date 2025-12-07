const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { usuarios, refreshTokens } = require('../config/database');

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ 
        error: 'Se requieren username y password' 
      });
    }

    const usuario = usuarios.find(u => u.username === username);
    
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const passwordValido = await bcrypt.compare(password, usuario.password);
    
    if (!passwordValido) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { userId: usuario.id, username: usuario.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    const refreshToken = jwt.sign(
      { userId: usuario.id, username: usuario.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN }
    );

    refreshTokens.add(refreshToken);

    res.json({
      mensaje: 'Login exitoso',
      token,
      refreshToken,
      usuario: {
        id: usuario.id,
        username: usuario.username,
        nombre: usuario.nombre,
        email: usuario.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: 'Se requiere refresh token' });
    }

    if (!refreshTokens.has(refreshToken)) {
      return res.status(403).json({ error: 'Refresh token inválido' });
    }

    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

      const newToken = jwt.sign(
        { userId: decoded.userId, username: decoded.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      res.json({
        token: newToken
      });
    } catch (error) {
      refreshTokens.delete(refreshToken);
      return res.status(403).json({ error: 'Refresh token expirado o inválido' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

const logout = (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (refreshToken) {
      refreshTokens.delete(refreshToken);
    }

    res.json({ mensaje: 'Logout exitoso' });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

module.exports = {
  login,
  refresh,
  logout
};
