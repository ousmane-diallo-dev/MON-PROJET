const Joi = require('joi');

const categorieValidator = Joi.object({
  nom: Joi.string().required(),
  description: Joi.string().optional()
});

module.exports = { categorieValidator };
