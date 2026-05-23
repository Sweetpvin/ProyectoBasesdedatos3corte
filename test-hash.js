const { generateSalt, hashPassword, verifyPassword } = require("./utils/hash");

console.log("--- TEST: CUSTOM HASHING LOGIC ---");

const testPassword = "MySecurePassword2026";
console.log(`Original Password: ${testPassword}`);

// 1. Generate Salt
const salt = generateSalt();
console.log(`Generated Salt: ${salt}`);

// 2. Hash Password
const hash = hashPassword(testPassword, salt);
console.log(`Generated Hash: ${hash}`);

// 3. Verify Correct Password
const isMatch = verifyPassword(testPassword, salt, hash);
console.log(`Verification (Correct Password): ${isMatch ? "SUCCESS" : "FAILED"}`);

// 4. Verify Wrong Password
const isWrongMatch = verifyPassword("WrongPassword", salt, hash);
console.log(`Verification (Wrong Password): ${!isWrongMatch ? "SUCCESS (Rejected)" : "FAILED (Accepted wrong password)"}`);

if (isMatch && !isWrongMatch) {
  console.log("\n✅ Hashing logic verified successfully!");
} else {
  console.error("\n❌ Hashing logic failed verification.");
  process.exit(1);
}
