import * as Joi from 'joi';
import { IsEmail } from 'sequelize-typescript';

export const createUserSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().required(),
    password: Joi.string().required(),
    roles: Joi.string().required(),
})

export const updateUserSchema = Joi.object({
    id: Joi.string().required(),
    name: Joi.string().optional(),
    email: Joi.string().optional(),
    password: Joi.string().optional(),
    roles: Joi.string().optional(),
})