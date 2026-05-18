# paperts-feature-bridge

A small helper module for PaperTS that provides a fetch-like API for plugins.

## Current features

- `fetch(url, options)`
  - Runs the request through Bukkit's scheduler and returns a response-like object.
  - Supports:
    - `json(success, error)`
    - `text(success, error)`

## Usage

```javascript
const bridge = require("paperts-feature-bridge");

bridge.fetch("https://api.ipify.org?format=json").json(
  (data) => {
    console.log(data.ip);
  },
  (error) => {
    console.error(error);
  }
);
```

## Notes

- This module currently only documents and supports `fetch`.
- The callback is delivered back on the Bukkit main thread.
- Keep your plugin code simple and call the bridge from your command or event handler.

## Future features

Planned features can be added here later, such as:
- request headers
- custom HTTP methods
- timeouts and abort support
- response status helpers
