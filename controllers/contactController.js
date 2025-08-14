const Contact = require('../models/Contact');
const envoyerEmail = require('../config/email');

exports.creerContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);

    // Envoi email à l'admin
    await envoyerEmail({
      to: process.env.ADMIN_EMAIL,
      sujet: `Nouveau message: ${contact.sujet}`,
      texte: `Vous avez reçu un message de ${contact.nom} (${contact.email}):\n\n${contact.message}`
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.listerContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
