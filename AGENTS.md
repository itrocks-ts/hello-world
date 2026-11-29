# Developing features with it.rocks

- Read the [it.rocks handbook](node_modules/@itrocks/handbook/AGENTS.md) and follow its
  [application development guide](node_modules/@itrocks/handbook/docs/framework-usage/README.md) for the feature.
- Check the [it.rocks catalogue](https://it.rocks/) and the relevant package documentation before writing application code.
  Reuse framework modules and configuration for shared behaviour.
- Keep application actions in `app/` and declare their routes and access rules in `config.yaml`.
  Keep machine-specific settings and secrets in `local.yaml`, which Git ignores.
