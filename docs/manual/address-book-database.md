# Create and connect the MySQL database

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

This example uses a MySQL server running on the same machine as the app. If you need to install MySQL first,
follow the official installation instructions for your system.
[MySQL installation guide](https://dev.mysql.com/doc/refman/8.4/en/installing.html).

If you already have a database and an account for this tutorial, go to the `local.yaml` step and use their details.

Open the MySQL client as a database administrator. For a local `root` account with a password, run
`mysql -u root -p` in your terminal. If your Linux installation uses socket authentication for the administrator,
run `sudo mysql`. Once you see the `mysql>` prompt, run these statements. Choose a password for the application
account and substitute it for `replace-with-your-password`.

```sql
CREATE DATABASE address_book CHARACTER SET utf8mb4;
CREATE USER 'address_book'@'localhost' IDENTIFIED BY 'replace-with-your-password';
GRANT ALL PRIVILEGES ON `address\_book`.* TO 'address_book'@'localhost';
```

- `CREATE DATABASE` creates the database and selects `utf8mb4` so it can store Unicode names and addresses.
- `CREATE USER` creates the password-protected account for connections from the same machine.
- The grant lets the app read and write data and lets the schema maintainer create and alter tables. The backslash
  makes the underscore literal in `GRANT`, so the privileges apply only to `address_book`.
  [MySQL grant syntax](https://dev.mysql.com/doc/refman/8.4/en/grant.html).

Type `exit` to leave the MySQL prompt. In the project root, create `local.yaml` next to `config.yaml`. If you
already have a `local.yaml` for this project, add or update its `dataSource` section. Use the same password you
set in MySQL. If it contains a single quote, write that quote twice inside the single-quoted YAML value.

## Completed `local.yaml`

```yaml
dataSource:
  database: address_book
  engine: '@itrocks/mysql'
  host: localhost
  password: 'replace-with-your-password'
  user: address_book
```

`dataSource` sets the application's default storage. `engine` selects the MySQL adapter, `host` locates the
server, `database` selects the database, and `user` and `password` authenticate the application account.
Git ignores `local.yaml` so the connection credentials stay out of the repository.

Check the same credentials from your terminal. Enter the application password when prompted. Expect
`address_book` as the result.

```bash
mysql --protocol=TCP -h localhost -u address_book -p address_book -e 'SELECT DATABASE();'
```

[Back to the steps](../ai-examples.md#build-the-address-book)

[Next step — Configure the route and menu](address-book-route-and-menu.md)
