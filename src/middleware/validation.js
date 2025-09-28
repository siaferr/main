const Joi = require('joi');

const validateProducto = (req, res, next) => {
  const schema = Joi.object({
    nombre: Joi.string().min(1).max(255).required(),
    precio: Joi.number().positive().required(),
    descripcion: Joi.string().allow('').optional()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = { validateProducto };