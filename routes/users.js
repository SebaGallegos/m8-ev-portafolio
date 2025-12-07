const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const validateFileUpload = require('../middleware/validateFile');

router.post('/usuarios', userController.crearUsuario);

router.get('/usuarios/:id', authMiddleware, userController.obtenerUsuario);

router.put('/usuarios/:id', authMiddleware, userController.actualizarUsuario);

router.delete('/usuarios/:id', authMiddleware, userController.eliminarUsuario);

router.post('/usuarios/:id/imagen', authMiddleware, validateFileUpload, userController.subirImagen);

module.exports = router;
