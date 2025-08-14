const roleMiddleware = (roles) => (req, res, next) => {
  if (!roles.includes(req.utilisateur.role)) {
    return res.status(403).json({ message: 'Accès refusé' });
  }
  next();
};

module.exports = roleMiddleware;
