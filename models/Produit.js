const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  prix: { type: Number, required: true, min: 0 },
  stock: { type: Number, default: 0, min: 0 },
  categorie: { type: mongoose.Schema.Types.ObjectId, ref: 'Categorie', required: true },
  image: { type: String, default:'' },
  dateCreation: { type: Date, default: Date.now },
}, { timestamps: true 

});


module.exports = mongoose.model('Produit', produitSchema);
