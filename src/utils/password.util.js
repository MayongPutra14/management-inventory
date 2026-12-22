import bcrypt from "bcrypt";

// default salt rounds for bcrypt hashing
const SALT_ROUNDS = 10;

// hash plain text password before saving to database
export const hashPassword = async (plainPassword) => {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
};

// compare plain text password with stored hashed password
export const comparePassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};
