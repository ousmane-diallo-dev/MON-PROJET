const Joi = require('joi');

const contactValidator = Joi.object({
  nom: Joi.string().required(),
  email: Joi.string().email().required(),
  sujet: Joi.string().required(),
  message: Joi.string().required()
});

module.exports = { contactValidator };
