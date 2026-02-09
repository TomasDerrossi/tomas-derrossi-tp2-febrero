const Joi = require('joi');

// Esquema validación producto
const productoSchema = Joi.object({
  id: Joi.string().uuid().optional(),
  producto: Joi.string().trim().min(1).required().messages({
    'string.empty': 'El nombre del producto no puede estar vacío',
    'any.required': 'El nombre del producto es requerido'
  }),
  stockAmount: Joi.number().integer().min(0).required().messages({
    'number.base': 'El stock debe ser un número',
    'number.integer': 'El stock debe ser un número entero',
    'number.min': 'El stock no puede ser negativo',
    'any.required': 'El stock es requerido'
  }),
  fechaIngreso: Joi.date().iso().optional().default(() => new Date().toISOString().split('T')[0])
});

// Esquema actualización
const productoUpdateSchema = Joi.object({
  producto: Joi.string().trim().min(1).optional().messages({
    'string.empty': 'El nombre del producto no puede estar vacío'
  }),
  stockAmount: Joi.number().integer().min(0).optional().messages({
    'number.base': 'El stock debe ser un número',
    'number.integer': 'El stock debe ser un número entero',
    'number.min': 'El stock no puede ser negativo'
  }),
  fechaIngreso: Joi.date().iso().optional()
}).min(1).messages({
  'object.min': 'Debe proporcionar al menos un campo para actualizar'
});

// Esquema incremento stock
const stockIncrementSchema = Joi.object({
  increment: Joi.number().integer().min(1).required().messages({
    'number.base': 'El incremento debe ser un número',
    'number.integer': 'El incremento debe ser un número entero',
    'number.min': 'El incremento mínimo es 1',
    'any.required': 'El incremento es requerido'
  })
});

module.exports = {
  productoSchema,
  productoUpdateSchema,
  stockIncrementSchema
};