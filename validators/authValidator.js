const Joi = require('joi');

const registerValidator = Joi.object({
  nom: Joi.string().required().min(3),
  email: Joi.string().email().required(),
  motDePasse: Joi.string().min(6).required(),
  role: Joi.string().valid('client', 'admin').optional(),
  photoProfil: Joi.string().uri().optional()
});

const loginValidator = Joi.object({
  email: Joi.string().email().required(),
  motDePasse: Joi.string().required()
});

module.exports = { registerValidator, loginValidator };
