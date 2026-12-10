# SecureBank — Application Security Control Lab

`APPSEC / SECURE DESIGN / REGRESSION TESTING`

A local educational project comparing an intentionally insecure historical React banking mockup with testable defensive controls. All accounts and transactions are fictional. No real banking, database, session authentication or persistence exists.

> Do not deploy publicly. The historical project uses an old Next.js dependency. Dependency updates, full build and browser integration are outside this change.

## Run the local lab

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

Visit http://localhost:3000. Select one of four fictional scenarios. The local route evaluates the request using a fixed server-side actor. No actual balance changes occur. Test with:

```bash
node --test controls.test.mjs
```

## Evidence and remediation matrix

| Historical pattern | Defensive demonstration |
|---|---|
| Client-side login and identity | Fixed server fixture and ownership check; production needs verified sessions |
| Transfer arithmetic without validation | Positive decimal amount parsed to integer cents and balance checked |
| Raw message HTML | New UI renders plain React text |
| Credentials and input included in logs | Allowlisted audit object with action, outcome and reason only |
| Base64 token in browser storage | No token generated or stored by new simulation |

The old code constructed a SQL string but did not execute database queries; it is not proof of SQL injection. The legacy source is retained as a non-routed text file in [lab/legacy-page.jsx.txt](lab/legacy-page.jsx.txt). The original Git history remains intact.

## Boundaries

The API uses a single fixed fictional identity, not authentication. It is stateless, accepts bounded JSON and returns a simulated decision rather than executing transfers. Audit objects are examples, not persisted audit logs. Tests exercise the pure control model; they are not end-to-end, penetration, or dependency-security tests. No production security claims are made.

**Author:** [Abinesh S.](https://github.com/MadlyAbi)
