# Install the address book dependencies

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

Open `package.json` at the project root. Update `dependencies`, `devDependencies` and `scripts` to match the
example below. Keep your project's own `author`, `description`, `name` and `version`.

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
    "@itrocks/business-pack": "latest",
    "@itrocks/crud-pack": "latest",
    "@itrocks/framework": "latest",
    "@itrocks/home": "latest",
    "@itrocks/mysql": "latest",
    "@itrocks/mysql-maintainer": "latest"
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

- `@itrocks/framework` starts the application from `app/main.ts`.
- `@itrocks/business-pack` brings in the decorators for storing models, naming records and describing relationships.
- `@itrocks/crud-pack` provides the searchable list, details, create and edit forms, save and delete actions.
- `@itrocks/home` supplies the application shell, menu and default home page.
- `@itrocks/mysql` connects the application to MySQL. `@itrocks/mysql-maintainer` creates or updates tables on demand
  from the models.
- `latest` asks npm to install the package version currently tagged `latest`.
- In `devDependencies`, the handbook supplies the framework guides. Sass compiles stylesheets and nodemon watches
  source files during development. The `^` on those two version ranges allows compatible updates.
- `build` compiles TypeScript with `tsc` and then turns SCSS under `app/` into CSS beside its source.
  `--no-source-map` skips generating maps for the CSS.
- `start` runs the compiled `app/main.js`. `dev` rebuilds and restarts the app when TypeScript, HTML or SCSS under
  `app/` changes. It ignores generated TypeScript declarations and uses `SIGINT` to stop the previous process.

From the project root, install what you declared.

```bash
npm install
```

[Back to the steps](../ai-examples.md#build-the-address-book)

[Next step — Define the models](address-book-models.md)
