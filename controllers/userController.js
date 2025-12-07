const bcrypt = require('bcryptjs');
const path = require('path');
const { usuarios, getNextId } = require('../config/database');

const crearUsuario = async (req, res) => {
  try {
    const { username, password, nombre, email } = req.body;

    if (!username || !password || !nombre || !email) {
      return res.status(400).json({ 
        error: 'Se requieren todos los campos: username, password, nombre, email' 
      });
    }

    const usuarioExistente = usuarios.find(u => u.username === username || u.email === email);
    
    if (usuarioExistente) {
      return res.status(409).json({ 
        error: 'Ya existe un usuario con ese username o email' 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const nuevoUsuario = {
      id: getNextId(),
      username,
      password: hashedPassword,
      nombre,
      email,
      imagenPerfil: null,
      createdAt: new Date()
    };

    usuarios.push(nuevoUsuario);

    const { password: _, ...usuarioSinPassword } = nuevoUsuario;

    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      usuario: usuarioSinPassword
    });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

const obtenerUsuario = (req, res) => {
  try {
    const { id } = req.params;
    
    const usuario = usuarios.find(u => u.id === parseInt(id));
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const { password, ...usuarioSinPassword } = usuario;

    res.json({ usuario: usuarioSinPassword });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, password } = req.body;

    const usuario = usuarios.find(u => u.id === parseInt(id));
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (parseInt(id) !== req.userId) {
      return res.status(403).json({ 
        error: 'No tienes permiso para actualizar este perfil' 
      });
    }

    if (email && email !== usuario.email) {
      const emailExistente = usuarios.find(u => u.email === email && u.id !== parseInt(id));
      if (emailExistente) {
        return res.status(409).json({ error: 'El email ya está en uso' });
      }
      usuario.email = email;
    }

    if (nombre) {
      usuario.nombre = nombre;
    }

    if (password) {
      usuario.password = await bcrypt.hash(password, 10);
    }

    usuario.updatedAt = new Date();

    const { password: _, ...usuarioSinPassword } = usuario;

    res.json({
      mensaje: 'Usuario actualizado exitosamente',
      usuario: usuarioSinPassword
    });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

const eliminarUsuario = (req, res) => {
  try {
    const { id } = req.params;

    const usuarioIndex = usuarios.findIndex(u => u.id === parseInt(id));
    
    if (usuarioIndex === -1) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (parseInt(id) !== req.userId) {
      return res.status(403).json({ 
        error: 'No tienes permiso para eliminar este perfil' 
      });
    }

    usuarios.splice(usuarioIndex, 1);

    res.json({ mensaje: 'Usuario eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

const subirImagen = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = usuarios.find(u => u.id === parseInt(id));
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (parseInt(id) !== req.userId) {
      return res.status(403).json({ 
        error: 'No tienes permiso para actualizar este perfil' 
      });
    }

    const imagen = req.files.imagen;
    const extension = path.extname(imagen.name);
    const nombreArchivo = `perfil_${usuario.id}_${Date.now()}${extension}`;
    const uploadPath = path.join(__dirname, '../uploads', nombreArchivo);

    await imagen.mv(uploadPath);

    const imagenUrl = `/uploads/${nombreArchivo}`;
    usuario.imagenPerfil = imagenUrl;
    usuario.updatedAt = new Date();

    const { password: _, ...usuarioSinPassword } = usuario;

    res.json({
      mensaje: 'Imagen de perfil actualizada exitosamente',
      usuario: usuarioSinPassword
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al subir la imagen' });
  }
};

module.exports = {
  crearUsuario,
  obtenerUsuario,
  actualizarUsuario,
  eliminarUsuario,
  subirImagen
};
