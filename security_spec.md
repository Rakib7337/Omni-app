# OmniDownloader Firestore Security Specification

## 1. Access Model
- **Public Visitors (unauthenticated)**: Can ONLY `create` a strictly validated document in `/feedback/{feedbackId}`. Cannot `read`, `list`, `update`, or `delete` any document in Firestore.
- **Verified Admins** (`request.auth != null && request.auth.token.email_verified == true` matching owner emails `rh349210@gmail.com` or `rhpro111@gmail.com`): Can `read`, `list`, `update`, and `delete` feedback records for triage.

## 2. Data Invariants for `/feedback/{feedbackId}`
1. **Strict Field Allowlist**: Only `name`, `email`, `topic`, `message`, `lang`, `status`, `createdAt` may be present (`hasAll` + `hasOnly`).
2. **Document ID Validation**: `feedbackId` matches `^[a-zA-Z0-9_-]+$` and length `1..128`.
3. **Bounded String Sizes & Types**:
   - `name`: string, 2..80 chars
   - `email`: string, 5..120 chars, matches `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`
   - `topic`: string, 2..100 chars
   - `message`: string, 15..1500 chars
4. **Enumerations & Forced Server Fields**:
   - `lang`: `'bn'` or `'en'`
   - `status`: must equal `'new'` on creation (prevents spoofing triage state)
   - `createdAt`: must be a `timestamp` equal to `request.time` (prevents client clock tampering)
5. **PII Isolation**: No public `get` or `list` allowed anywhere on `/feedback/{feedbackId}`.

## 3. Dirty Dozen Attack Scenarios (Must Be Rejected)
1. Unauthenticated `get` / `list` on `/feedback` (PII scraping).
2. Unauthenticated `update` or `delete` on `/feedback/{id}`.
3. Creating `/feedback/{id}` with extra injected field (`isAdmin: true` or `role: "admin"`).
4. Creating `/feedback/{id}` with `status: "resolved"` instead of `"new"`.
5. Creating `/feedback/{id}` with forged past/future `createdAt` timestamp (not `request.time`).
6. Creating `/feedback/{id}` with missing required field (e.g., omitting `email` or `topic`).
7. Creating `/feedback/{id}` with malformed `email` (e.g., `"not-an-email"`).
8. Creating `/feedback/{id}` with oversized `message` (> 1500 chars) or `name` (> 80 chars).
9. Creating `/feedback/{id}` with too-short `message` (< 15 chars) or `name` (< 2 chars).
10. Creating `/feedback/{id}` with invalid `lang` (e.g., `"fr"`).
11. Unverified-email user attempting admin `read` with spoofed email claim.
12. Accessing any undeclared collection (e.g., `/users/{id}`, `/settings/{id}`) via default-deny catch-all.
