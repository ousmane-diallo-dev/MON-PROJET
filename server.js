require('dotenv').config();
const express = require('express');
const connecterDB = require('./config/db');
const errorMiddleware = require('./middlewares/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/uploads', express.static('uploads'));
app.use('/uploads', express.static('uploads'));


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/produits', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/commandes', orderRoutes);
app.use('/api/paiements', paymentRoutes);
app.use('/api/contacts', contactRoutes);

// Gestion des erreurs
app.use(errorMiddleware);

// Lancer le serveur
const PORT = process.env.PORT || 5000;

connecterDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Serveur lancé sur le port http://localhost:${PORT}`));
});
