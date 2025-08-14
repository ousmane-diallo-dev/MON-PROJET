const Joi = require('joi');

const commandeValidator = Joi.object({
  client: Joi.string().required(),
  produits: Joi.array().items(
    Joi.object({
      produit: Joi.string().required(),
      quantite: Joi.number().min(1).required()
    })
  ).required(),
  total: Joi.number().min(0).required()
});

module.exports = { commandeValidator };
