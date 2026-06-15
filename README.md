# harbour-acceptance-fixture

A tiny, **zero-dependency** Node HTTP app used as the real-network target for
the Harbour OS acceptance suite's `@network` GitHub git-install gate
(HAR-645).

It exists to be cloned over https and installed by the OS App Store end-to-end:

- `package.json` declares a valid entry point (`main` + `scripts.start`) so the
  App Store treats it as a runnable app, not a library.
- `server.js` uses only Node built-ins and listens on `process.env.PORT`, so the
  OS detects server-ready and opens a preview window — proving the app launches.

**Do not add dependencies.** The gate relies on a fast, predictable
`npm install --omit=dev` with nothing to resolve.
