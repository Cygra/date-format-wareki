## 0.2.0

- Correct era boundaries and use local calendar dates consistently.
- Reject impossible dates and dates outside the specified era. Callers relying on automatic date rollover should handle errors.
- Align CommonJS and ES module exports with TypeScript declarations.
- Add the Japanese converter, English documentation and package discovery metadata.

**0.1.1**

- Fix era boundaries from Meiji through Reiwa and validate local calendar dates.
- Reject invalid and out-of-era dates and accept 元 for the first year.
- Correct CommonJS, ESM and TypeScript package exports.

**0.1.0**

- init
