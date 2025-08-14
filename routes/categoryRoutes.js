const express = require('express');
const {
  creerCategorie,
  listerCategories,
  detailCategorie,
  modifierCategorie,
  supprimerCategorie
} = require('../controllers/categoryController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validateMiddleware');
const { categorieValidator } = require('../validators/categoryValidator');

const router = express.Router();

router.get('/', listerCategories);
router.get('/:id', detailCategorie);
router.post('/', auth, role(['admin']), validate(categorieValidator), creerCategorie);
router.put('/:id', auth, role(['admin']), validate(categorieValidator), modifierCategorie);
router.delete('/:id', auth, role(['admin']), supprimerCategorie);

module.exports = router;
