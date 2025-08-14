const Produit = require('../models/Produit');

exports.creerProduit = async (req, res) => {
  try {
    const produit = await Produit.create(req.body);
    res.status(201).json(produit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.listerProduits = async (req, res) => {
  try {
    const { page = 1, limit = 10, tri = 'nom' } = req.query;
    const produits = await Produit.find()
      .sort(tri)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('categorie');
    res.json(produits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.detailProduit = async (req, res) => {
  try {
    const produit = await Produit.findById(req.params.id).populate('categorie');
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(produit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.modifierProduit = async (req, res) => {
  try {
    const produit = await Produit.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(produit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.supprimerProduit = async (req, res) => {
  try {
    const produit = await Produit.findByIdAndDelete(req.params.id);
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json({ message: 'Produit supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
