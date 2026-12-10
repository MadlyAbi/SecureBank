# SecureBank

`APPLICATION SECURITY / EDUCATIONAL LAB`

A deliberately insecure banking-themed web application created to explore application security concepts. Built with Next.js, React and Tailwind CSS.

> **Local lab only.** Do not deploy this application publicly or use real accounts, credentials or financial data.

## Learning objectives

- Understand weak authentication and access-control design.
- Explore input handling and sensitive-data exposure risks.
- Relate application weaknesses to appropriate defensive controls.
- Practice documenting findings and remediation recommendations.

These are the intended learning areas. Individual vulnerability claims require source review and validation; this README does not claim that every OWASP category is implemented.

## Local setup

With Node.js and npm installed, use an isolated development environment:

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://localhost:3000`.

The repository uses an older Next.js dependency. Treat it as an historical training project; dependency and runtime compatibility have not been verified in this documentation update.

## Defensive considerations

For a real application, enforce authorization server-side, avoid embedding secrets in client code, validate untrusted input, use parameterized database queries where applicable, and implement appropriate logging and security headers.

**Author:** [Abinesh S.](https://github.com/MadlyAbi)
