import * as Joi from "joi";

export const carValidator = Joi.object({
    brand: Joi.string()
        .pattern(/^[A-Za-z0-9_-]{1,20}$/)
        .required()
        .messages({
            "string.empty": "Brand is required",
            "string.pattern.base": "Brand must contain only letters, numbers, _ and -"
        }),

    price: Joi.number()
        .min(0)
        .max(1000000)
        .required()
        .messages({
            "number.base": "Price must be a number",
            "number.min": "Min price is 0",
            "number.max": "Max price is 1000000",
            "any.required": "Price is required"
        }),

    year: Joi.number()
        .min(1990)
        .max(2024)
        .required()
        .messages({
            "number.base": "Year must be a number",
            "number.min": "Min year is 1990",
            "number.max": "Max year is 2024",
            "any.required": "Year is required"
        })
});