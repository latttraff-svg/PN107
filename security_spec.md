# Security Specification: Sengketa Tanah PN Salatiga

This document establishes the Attribute-Based Access Control (ABAC) and Zero-Trust validation layers for the simulation database.

## I. Data Invariants
1. A user's simulation state can ONLY be read, created, or updated by the authenticated owner whose UID strictly matches the document ID.
2. A user's simulation state document MUST contain all required fields (`userId`, `userAnswers`, `submittedAnswers`, `sandboxOptions`, `updatedAt`) to prevent "Update-Gaps".
3. Verdict logs are strictly immutable: once written, they can never be modified or deleted by clients.
4. Anonymous or unverified auth users are blocked from submitting or creating data. Only email-verified users (`request.auth.token.email_verified == true`) are permitted write access.
5. All temporal markers (`updatedAt`, `submittedAt`) must validate exactly against `request.time`.

---

## II. The "Dirty Dozen" Malicious Payloads

The following payloads represent exploits designed to bypass client-side boundaries. The Firestore security rules are constructed to block these of-course.

### 1. Identity Spoofing (Write other user's state)
Authenticating as `attacker_uid`, but writing to `/user_states/victim_uid`.
```json
{
  "userId": "victim_uid",
  "userAnswers": {},
  "submittedAnswers": {},
  "sandboxOptions": {},
  "updatedAt": "request.time"
}
```

### 2. Phantom Field Injection (Shadow Update)
Adding a ghost administrative flag `isAdmin: true` into the `user_states` document.
```json
{
  "userId": "attacker_uid",
  "userAnswers": {},
  "submittedAnswers": {},
  "sandboxOptions": {},
  "updatedAt": "request.time",
  "isAdmin": true
}
```

### 3. PII / Email Spoofing Attack
Attempting to bypass security by logging in with `email_verified: false` while imitating a legitimate participant.
```json
{
  "userId": "unverified_uid",
  "displayName": "Spoofed Verifier",
  "score": 85,
  "verdictKey": "strong",
  "verdictTitle": "Posisi Kuat Aman",
  "submittedAt": "request.time"
}
```

### 4. Malformed Key Injection in Map
Injecting non-string values or massive arrays into `userAnswers`.
```json
{
  "userId": "attacker_uid",
  "userAnswers": {
    "malicious_key": 999999999
  },
  "submittedAnswers": {},
  "sandboxOptions": {},
  "updatedAt": "request.time"
}
```

### 5. Temporal Fraud (Pre-recorded or Future Timestamp)
Providing an arbitrary client-side date instead of `request.time`.
```json
{
  "userId": "attacker_uid",
  "userAnswers": {},
  "submittedAnswers": {},
  "sandboxOptions": {},
  "updatedAt": "1974-12-12T00:00:00Z"
}
```

### 6. Invalid Identity in Fields (Owner mismatch)
Creating a UserState where the internal `userId` does not match the authenticated user UID.
```json
{
  "userId": "victim_uid",
  "userAnswers": {},
  "submittedAnswers": {},
  "sandboxOptions": {},
  "updatedAt": "request.time"
}
```

### 7. Resource Poisoning of Verdict IDs
Attempting to create a document under `/verdicts/` with a malicious ID consisting of 1.5KB of garbage characters (Denial of Wallet).
```
ID: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... [1.5KB long]
```

### 8. Value Type Poisoning
Attempting to save score as a boolean flag or a string payload to break leaderboard queries.
```json
{
  "userId": "attacker_uid",
  "displayName": "Malicious Spammer",
  "score": "ONE HUNDRED",
  "verdictKey": "strong",
  "verdictTitle": "Posisi Kuat",
  "submittedAt": "request.time"
}
```

### 9. State Mutability Hijacking (Update immutable verdict history)
An authenticated user trying to update their already submitted verdict record.
```json
{
  "score": 100
}
```

### 10. Direct Deletion of State Files
Attempting to clear progress state files of oneself or other users.
_Action: DELETE on `/user_states/user_uid`_

### 11. Blank State Shadow Creation
Creating a document with missing mandatory fields.
```json
{
  "userId": "attacker_uid",
  "updatedAt": "request.time"
}
```

### 12. Public List Harvesting Query Attack
An unauthenticated guest running a query to download and dump the entire `/verdicts` collection.
_Action: GET / LIST without authentication._

---

## III. Test Definition (firestore.rules.test.ts template)

```typescript
// For testing in local emulator:
// - Verify rules deny attackers writing to other user_states
// - Verify verified email is demanded
// - Verify mutation on verdicts is restricted
```
