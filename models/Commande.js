const mongoose = require('mongoose');

const commandeSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  produits: [
    {
      produit: { type: mongoose.Schema.Types.ObjectId, ref: 'Produit', required: true },
      quantite: { type: Number, required: true, min: 1 }
    }
  ],
  total: { type: Number, required: true },
  statut: { type: String, enum: ['en_attente', 'en_cours', 'livree', 'annulee'], default: 'en_attente' },
}, { timestamps: true });

// Middleware pour calculer le total automatiquement avant enregistrement
commandeSchema.pre('save', async function(next) {
  if (this.produits && this.produits.length > 0) {
    let total = 0;
    for (const item of this.produits) {
      // Récupère le prix du produit depuis la DB
      const Produit = mongoose.model('Produit');
      const produitDoc = await Produit.findById(item.produit);
      if (produitDoc) total += produitDoc.prix * item.quantite;
    }
    this.total = total;
  }
  next();
});

module.exports = mongoose.model('Commande', commandeSchema);
