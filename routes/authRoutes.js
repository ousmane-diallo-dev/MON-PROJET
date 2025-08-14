const express = require('express');
const { inscription, connexion } = require('../controllers/authController');
const validate = require('../middlewares/validateMiddleware');
const { registerValidator, loginValidator } = require('../validators/authValidator');
const upload = require('../middlewares/upload'); // Multer

const router = express.Router();

// Route d'inscription avec photo
router.post(
  '/inscription',
  upload.single('photoProfil'),         // <-- Multer pour le fichier
  validate(registerValidator),          // <-- Validation des champs
  inscription                           // <-- Controller
);

router.post('/connexion', validate(loginValidator), connexion);

module.exports = router;
