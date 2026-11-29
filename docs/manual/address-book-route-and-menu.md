# Configure the contact route and menu

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

Open the `config.yaml` at the project root. In the Hello World starter, `routes` maps `/` to `/app/main`.
Remove that entry so the route declared by `@itrocks/home` takes effect. Add the `menu` block and contact route.

## Completed `config.yaml`

```yaml
access:
  free: '*'

menu:
  Address book:
    /contact: Contacts

routes:
  /contact: /app/example/contact
```

- `access.free: '*'` lets guests use all routes in this local tutorial and allows the standard container to show
  them the menu.
- `menu` adds an **Address book** heading with a **Contacts** link to `/contact`.
- `routes` points `/contact` at the module that exports `Contact`. The path refers to
  `app/example/contact.ts` without its extension. With the CRUD pack installed, the framework resolves the standard
  list, details, create, edit, save and delete actions from the model route.
- The root route `/` now comes from `@itrocks/home`. The application still starts through `app/main.ts` as
  configured by the `start` script.

[Back to the steps](../ai-examples.md#build-the-address-book)

[Next step — Add the menu icon and run the address book](address-book-menu-icon.md)
