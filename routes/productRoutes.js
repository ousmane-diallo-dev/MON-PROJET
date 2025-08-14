const express = require('express');
const {
  creerProduit,
  listerProduits,
  detailProduit,
  modifierProduit,
  supprimerProduit
} = require('../controllers/productController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validateMiddleware');
const { produitValidator } = require('../validators/productValidator');

const router = express.Router();

router.get('/', listerProduits);
router.get('/:id', detailProduit);
router.post('/', auth, role(['admin']), validate(produitValidator), creerProduit);
router.put('/:id', auth, role(['admin']), validate(produitValidator), modifierProduit);
router.delete('/:id', auth, role(['admin']), supprimerProduit);

module.exports = router;
