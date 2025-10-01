import * as Joi from 'joi';

export const configValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .required(),

  MONGO_URI: Joi.string().uri().required(),

  MONGO_DB: Joi.string().required(),

  AUTO_INDEX: Joi.boolean().default(false),

  PORT: Joi.number().default(3000),
});