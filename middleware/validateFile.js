const validateFileUpload = (req, res, next) => {
  if (!req.files || !req.files.imagen) {
    return res.status(400).json({ error: 'No se proporcionó ninguna imagen' });
  }

  const imagen = req.files.imagen;
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
  const maxSize = 5 * 1024 * 1024; // 5 MB

  if (!allowedTypes.includes(imagen.mimetype)) {
    return res.status(400).json({ 
      error: 'Tipo de archivo no permitido. Solo se aceptan imágenes (JPEG, PNG, GIF)' 
    });
  }

  if (imagen.size > maxSize) {
    return res.status(400).json({ 
      error: 'El archivo es demasiado grande. Tamaño máximo: 5 MB' 
    });
  }

  next();
};

module.exports = validateFileUpload;
