const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
  nom: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: '' },
  dateCreation: { type: Date, default: Date.now },
}, { timestamps: true 
});

module.exports = mongoose.model('Categorie', categorieSchema);
