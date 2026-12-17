# happy-Task

Small CommonJS utility for rendering a read-only HTML task list.

- Maintained by Budi Tucker (Solo).
- Node.js 18+. No dependencies or build step.
- Titles are escaped as text. Checkboxes are disabled intentionally.
- No storage, browser globals, or file access.

## Use

```js
const { renderTasks } = require('./index.js');

const html = renderTasks([
  { title: 'Ship something small', done: true },
  { title: 'Take a break' }
]);
```

Returns an HTML section with a completion count and labeled checkboxes.
Each task needs a non-blank string `title`; optional `done` must be a boolean.
Invalid input throws `TypeError`. Input is not modified.

## Test

```sh
node test.js
```

Tests are deterministic and use no files, network, or clock.
