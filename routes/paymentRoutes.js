const express = require('express');
const { inscription, connexion } = require('../controllers/authController');
const validate = require('../middlewares/validateMiddleware');
const { registerValidator, loginValidator } = require('../validators/authValidator');

const router = express.Router();

router.post('/inscription', validate(registerValidator), inscription);
router.post('/connexion', validate(loginValidator), connexion);

module.exports = router;
