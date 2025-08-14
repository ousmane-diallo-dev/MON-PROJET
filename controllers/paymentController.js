exports.effectuerPaiement = async (req, res) => {
  try {
    // Ici tu peux intégrer Stripe ou PayPal
    const { montant, commandeId, methode } = req.body;
    // Simulation paiement réussi
    res.json({ message: 'Paiement effectué avec succès', montant, commandeId, methode });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
