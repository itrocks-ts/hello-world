# Install the deduplication dependencies

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

Start with the working address book from the [first five steps](../ai-examples.md#build-the-address-book).
Open the root `package.json` and add the four packages below to `dependencies`. Use the full file to check
where the entries and commas go.

## Completed `package.json`

```json
{
  "author": {
    "name": "Baptiste Pillot",
    "email": "baptiste@pillot.fr"
  },
  "description": "A minimal Hello World application built with the it.rocks framework",
  "name": "hello-world",
  "dependencies": {
    "@itrocks/action-pack": "latest",
    "@itrocks/business-pack": "latest",
    "@itrocks/confirm": "latest",
    "@itrocks/crud-pack": "latest",
    "@itrocks/form-controls": "latest",
    "@itrocks/framework": "latest",
    "@itrocks/home": "latest",
    "@itrocks/mysql": "latest",
    "@itrocks/mysql-maintainer": "latest",
    "@itrocks/request-response": "latest"
  },
  "devDependencies": {
    "@itrocks/handbook": "latest",
    "nodemon": "^3.1.14",
    "sass": "^1.95"
  },
  "scripts": {
    "build": "tsc && sass --no-source-map app:app",
    "dev": "nodemon --watch app --ext ts,html,scss --ignore '**/*.d.ts' --signal SIGINT --exec \"npm run build && npm start\"",
    "start": "node app/main"
  },
  "version": "0.3.0"
}
```

- `@itrocks/action-pack` brings in `@itrocks/action` for custom actions and buttons, `@itrocks/action-request`
  for the request type and `@itrocks/storage` for access to the configured data source.
- `@itrocks/confirm` provides the confirmation dialog and restores the original request after confirmation.
- `@itrocks/form-controls` supplies `escapeHtml()` for displaying contact data as text in the dialog.
- `@itrocks/request-response` supplies `Response` for the error messages and the redirect after a merge.

Run `npm install` from the project root.

[Back to the steps](../ai-examples.md#add-deduplication)

[Next step — Register the action and its route](deduplication-route.md)
