const crypto = require("crypto");
require("dotenv").config();

const SECRET = process.env.HASH_SECRET || "default_pepper";
const DEFAULT_ROUNDS = parseInt(process.env.HASH_ROUNDS) || 10;

/**
 * Generates a random salt
 * @returns {string} random salt in hex
 */
const generateSalt = () => {
  return crypto.randomBytes(16).toString("hex");
};

/**
 * Custom SHA-256 hashing with salt, pepper and multiple rounds
 * @param {string} password 
 * @param {string} salt 
 * @param {number} rounds 
 * @returns {string} hashed password
 */
const hashPassword = (password, salt, rounds = DEFAULT_ROUNDS) => {
  let hash = password + salt + SECRET;
  
  for (let i = 0; i < rounds; i++) {
    hash = crypto.createHash("sha256").update(hash).digest("hex");
  }
  
  return hash;
};

/**
 * Compares a plain text password with a stored hash
 * @param {string} plainPassword 
 * @param {string} salt 
 * @param {string} storedHash 
 * @param {number} rounds 
 * @returns {boolean}
 */
const verifyPassword = (plainPassword, salt, storedHash, rounds = DEFAULT_ROUNDS) => {
  const currentHash = hashPassword(plainPassword, salt, rounds);
  return currentHash === storedHash;
};

module.exports = {
  generateSalt,
  hashPassword,
  verifyPassword
};
