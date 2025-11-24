import jwt, { JwtPayload, Secret, SignOptions } from "jsonwebtoken";
import config from "../config";

const generateToken = (
  payload: Record<string, unknown>,
  secret: Secret,
  expiresIn: string
) => {
  const token = jwt.sign(payload, secret, {
    algorithm: "HS256",
    expiresIn,
  } as SignOptions); // Explicitly type the options object
  return token;
};

const verifyToken = (token: string, secret: Secret) => {
  return jwt.verify(token, secret) as JwtPayload;
};

const createPasswordResetToken = (payload: object) => {
  // Ensure the secret is a string and handle undefined case
  const resetPassSecret = config.jwt.reset_pass_secret ?? "default-secret"; // Fallback if undefined
  return jwt.sign(payload, resetPassSecret, {
    algorithm: "HS256",
    expiresIn: config.jwt.reset_pass_token_expires_in,
  } as SignOptions); // Explicitly type the options object
};

export const jwtHelpers = {
  generateToken,
  verifyToken,
  createPasswordResetToken,
};
