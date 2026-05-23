# Security Implementation: Custom Hashing

This project implements a custom security layer for user authentication, avoiding standard libraries like `bcrypt` to fulfill academic requirements for "hashing propio" (own hashing).

## Technical Specifications

### 1. Algorithm
We use **SHA-256** (Secure Hash Algorithm 2) as the base cryptographic primitive. It produces a 256-bit (32-byte) hash value, typically rendered as a 64-digit hexadecimal number.

### 2. Salt
Every user has a unique, randomly generated **Salt** (16 bytes, hex encoded).
- **Purpose**: Prevents Rainbow Table attacks. Even if two users have the same password, their stored hashes will be completely different.
- **Storage**: The salt is stored in the database alongside the hashed password.

### 3. Pepper (Internal Secret)
We use a **Pepper** (`HASH_SECRET`) stored in the server's environment variables.
- **Purpose**: Adds an extra layer of security. Even if the database is compromised, the hashes cannot be cracked without the secret pepper from the server configuration.

### 4. Key Stretching (Rounds)
We implement multiple rounds of hashing (Iterative Hashing).
- **Current configuration**: 12 rounds.
- **Logic**: `hash = SHA256( ... SHA256( password + salt + pepper ) ... )`
- **Purpose**: Increases the computational cost of brute-force attacks.

## Implementation Flow
1. **Registration**: 
   - Receive `password`.
   - Generate `salt`.
   - Compute `hash = SHA256_Iterated(password, salt, pepper, rounds)`.
   - Store `hash` and `salt` in MySQL.
2. **Login**:
   - Retrieve `salt` and `stored_hash` for the given email.
   - Compute `current_hash = SHA256_Iterated(input_password, salt, pepper, rounds)`.
   - Compare `current_hash === stored_hash`.
