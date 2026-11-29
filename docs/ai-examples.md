# Address book examples

The two examples below show the same features as AI prompts and as changes you can make by hand.
The runnable address book is on the [`example` branch](https://github.com/itrocks-ts/hello-world/tree/example).

## Run the complete example

Clone the `example` branch into its own folder.

```bash
git clone --branch example --single-branch https://github.com/itrocks-ts/hello-world.git hello-world-example
cd hello-world-example
```

### Run in containers

With [Docker](https://docs.docker.com/learn/paths/get-started-with-docker-containers/) and
[Docker Compose](https://docs.docker.com/compose/) installed, run the following command.

```bash
docker compose up --build
```

Compose starts the application and MySQL and stores the contacts in a named volume.
The files `.dockerignore`, `Dockerfile`, `compose.yaml` and `docker/local.yaml` are only used for this setup.
You can omit them when running the application in other environments.

### Run with Node.js and MySQL

Set up MySQL and `local.yaml` using the [database setup guide](manual/address-book-database.md), then run:

```bash
npm install
npm run dev
```

### Try the address book

Open <http://localhost:3000> and choose **Address book** → **Contacts**.
To try a merge, follow the [deduplication walkthrough](manual/deduplication-icon.md#try-it) from step 2.
Press Ctrl+C to stop the application.

## Ask an AI coding agent

### Simple address book prompt

> Build a simple address book. Each contact has a name, a postal address and any number of phone numbers.
> Make the address book accessible from the menu.

The agent adds two small TypeScript models and declares that a contact owns its phone numbers. It installs the
framework packs, maps the contact route and adds the menu entry and its SVG icon. it.rocks provides the searchable
list, contact details, edit form and standard save and delete actions. The form edits phone numbers directly.

For the first use of MySQL, the agent asks for authorisation, proposes a database name and suggests the same name
for its account. Once approved, it creates both, grants the account all privileges on the application database,
and writes the connection settings to `local.yaml`.

![Standard contact edit form with two phone numbers](images/address-book.png)

[See the models and project files the agent generates](#build-the-address-book).

### Deduplication prompt

> Add a minimal deduplication action to the address book. From a contact's details, suggest a duplicate with the same
> name and address. Show which record will be removed and the combined phone numbers. Merge only after I confirm.
> Keep the contact I opened and keep each distinct number once.

The agent adds a **Deduplicate** action with a small SVG icon. The standard it.rocks confirmation dialog shows the
proposed merge. After confirmation, the action keeps the open contact, saves the distinct phone numbers and deletes
the duplicate in one transaction.

![Merge preview with the contact to keep and three distinct phone numbers](images/contact-deduplication.png)

[See the action and icon files the agent generates](#add-deduplication).

## Or build it manually

Start with the Hello World app on `main`. Set it up and run it once, then press Ctrl+C to stop its server.
[Hello World setup on `main`](https://github.com/itrocks-ts/hello-world/blob/main/README.md#quick-install-and-run).

Work from the project root and follow the pages in order. Each shows what to type, where to save it and how the
changes work.

### Build the address book

Create a contact with a name, postal address and any number of phone numbers, and make it accessible from the menu.

1. [Install the address book dependencies](manual/address-book-dependencies.md).
2. [Define the contact and phone number models](manual/address-book-models.md).
3. [Create and connect the MySQL database](manual/address-book-database.md).
4. [Configure the contact route and menu](manual/address-book-route-and-menu.md).
5. [Add the menu icon and run the address book](manual/address-book-menu-icon.md).

### Add deduplication

From a contact's details, show a possible duplicate with the same name and address. Keep the open contact and
each distinct phone number when the user confirms.

1. [Install the deduplication dependencies](manual/deduplication-dependencies.md).
2. [Register the action and its route](manual/deduplication-route.md).
3. [Implement the preview and merge](manual/deduplication-action.md).
4. [Add the action icon and try the merge](manual/deduplication-icon.md).
