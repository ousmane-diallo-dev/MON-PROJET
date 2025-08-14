const express = require('express');
const {
  creerCommande,
  listerCommandes,
  detailCommande,
  modifierCommande,
  supprimerCommande
} = require('../controllers/orderController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validateMiddleware');
const { commandeValidator } = require('../validators/orderValidator');

const router = express.Router();

router.get('/', auth, role(['admin']), listerCommandes);
router.get('/:id', auth, detailCommande);
router.post('/', auth, validate(commandeValidator), creerCommande);
router.put('/:id', auth, role(['admin']), modifierCommande);
router.delete('/:id', auth, role(['admin']), supprimerCommande);

module.exports = router;
