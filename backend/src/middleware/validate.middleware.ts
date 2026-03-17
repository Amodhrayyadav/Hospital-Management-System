import { NextFunction, Request, Response } from "express";
import { ObjectSchema } from "joi";
import { StatusCodes } from "http-status-codes";

export const validateBody = (schema: ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Validation error",
        errors: error.details.map((detail) => detail.message)
      });
    }
    req.body = value;
    next();
  };
};
