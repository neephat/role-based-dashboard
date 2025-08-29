# Role-Based Dashboard (Final) - Seed JSON + Signups

This project seeds users from `src/data/users.json`. Signups append to runtime users list (persisted to localStorage as `registeredUsers`). Admin dashboard reads from the combined list so new signups appear immediately.

## Run
```bash
npm install
npm start
```

## Routes
- /login/admin, /signup/admin
- /login/merchant, /signup/merchant
- /login/member, /signup/member
- /dashboard/admin, /dashboard/merchant, /dashboard/member
