const Utilisateur = require('../models/Utilisateur');
const jwt = require('jsonwebtoken');

const genererToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.inscription = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.create(req.body);
    const token = genererToken(utilisateur._id);
    res.status(201).json({ utilisateur, token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.connexion = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur || !(await utilisateur.comparerMotDePasse(motDePasse))) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }
    const token = genererToken(utilisateur._id);
    res.json({ utilisateur, token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
