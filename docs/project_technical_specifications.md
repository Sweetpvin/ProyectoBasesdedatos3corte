# Technical Documentation: Security, NoSQL & ETL

## 1. Custom Hashing Algorithm (Security)
To meet the academic requirement of "hashing propio" (own hashing) without using external libraries like `bcrypt`, we implemented an iterative cryptographic process based on **SHA-256**.

### 1.1 Implementation Details
- **Algorithm**: SHA-256 (Secure Hash Algorithm 2) via Node.js native `crypto` module.
- **Salt**: 16-byte cryptographically secure random hexadecimal string per user.
- **Pepper**: A global secret key (`HASH_SECRET`) stored only on the server.
- **Key Stretching**: 12 rounds of recursive hashing to increase brute-force resistance.

### 1.2 Justification
The decision to use **iterative hashing** combined with **salt** and **pepper** was made to mitigate:
- **Rainbow Table Attacks**: Individual salts ensure identical passwords result in different hashes.
- **Database Leaks**: The pepper (stored in `.env`) ensures that even if the database is leaked, the hashes cannot be easily computed without the server-side secret.
- **Brute Force**: Multiple rounds (12) add a significant time delay for each attempt, making offline cracking computationally expensive.

---

## 2. NoSQL Design (Query Driven Design)
The NoSQL implementation uses **Firebase Firestore** to capture user interaction data for real-time analytics and Big Data processing.

### 2.1 Methodology: Query Driven Design
Following the QDD approach, we designed the collection based on the primary query needs: *"Track all user interactions (clicks, views) to identify purchasing patterns."*

### 2.2 Model Decision: Embedded Schema
We chose an **Embedded Model** (Denormalized) instead of a referenced one.
- **Justification**: In Big Data and real-time analytics, write speed and read performance are prioritized over consistency. By embedding metadata (product name, price, platform, user-agent) within each event document, we avoid costly "joins" or multiple document lookups, allowing for immediate visualization and faster processing.
- **Data Collected**: `eventType`, `productName`, `price`, `timestamp`, `userAgent`, `platform`.

---

## 3. ETL Process (Extraction, Transformation, Loading)
The ETL module synchronizes high-volume unstructured data from NoSQL to a structured MySQL database for business reporting.

### 3.1 Workflow
1. **Extraction**: Retrieve tracking events from the `events` collection in Firebase Firestore.
2. **Transformation**:
   - **Filtering**: Only 'purchase_click' events are selected for financial reporting.
   - **Type Casting**: Strings are converted to Decimals (price) and ISO strings to MySQL-compatible `DATETIME`.
   - **Deduplication**: Uses `firebase_id` and `ON DUPLICATE KEY UPDATE` to prevent redundant records.
3. **Loading**: Data is inserted into the `sales` table in MySQL.

### 3.2 Integration
The process is triggered via a button in the `/admin.html` dashboard, ensuring that data is only moved to the relational model when required by administrative users, optimizing database resources.
