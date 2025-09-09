import Joi from "joi";

export const createItemSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  description: Joi.string().allow("").max(1000).default(""),
  tags: Joi.array().items(Joi.string().min(1)).default([]),
});

export const updateItemSchema = Joi.object({
  title: Joi.string().min(1).max(100),
  description: Joi.string().allow("").max(1000),
  done: Joi.boolean(),
  tags: Joi.array().items(Joi.string().min(1)),
}).min(1);
