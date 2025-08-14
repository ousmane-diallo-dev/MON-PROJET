const express = require('express');
const { creerContact, listerContacts } = require('../controllers/contactController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validateMiddleware');
const { contactValidator } = require('../validators/contactValidator');

const router = express.Router();

router.post('/', validate(contactValidator), creerContact);
router.get('/', auth, role(['admin']), listerContacts);

module.exports = router;
