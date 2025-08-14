const Joi = require('joi');

const produitValidator = Joi.object({
  nom: Joi.string().required(),
  description: Joi.string().required(),
  prix: Joi.number().min(0).required(),
  stock: Joi.number().min(0).required(),
  categorie: Joi.string().required(),
  image: Joi.any().optional()
});

module.exports = { produitValidator };
