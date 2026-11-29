# Define the contact and phone number models

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

From the project root, run `mkdir -p app/example`. Create the two TypeScript files below in that directory.

## Completed `app/example/contact.ts`

```ts
import { Representative } from '@itrocks/class-view'
import { Component }      from '@itrocks/composition'
import { Store }          from '@itrocks/store'
import { PhoneNumber }    from './phone-number'

@Representative('name')
@Store()
export class Contact
{

	address = ''

	name = ''

	@Component()
	phoneNumbers!: PhoneNumber[]

}
```

## Completed `app/example/phone-number.ts`

```ts
import { Representative } from '@itrocks/class-view'
import { Composite }      from '@itrocks/composition'
import { Store }          from '@itrocks/store'
import { Contact }        from './contact'

@Representative('number')
@Store()
export class PhoneNumber
{

	@Composite()
	contact!: Contact

	number = ''

}
```

- `@Store()` marks each class for persistence. `@Representative('name')` and `@Representative('number')`
  tell it.rocks which property to display when it needs a short label for a record.
- `name`, `address` and `number` start as empty strings. Storing a phone number as text preserves leading zeroes,
  spaces and symbols such as `+`.
- `phoneNumbers` is an array of `PhoneNumber` objects. `@Component()` marks those rows as parts of the contact
  so the standard contact form can edit them inline.
- `@Composite()` on `PhoneNumber.contact` points back to the owning contact. The `!` on the relationship fields
  tells TypeScript that they are assigned when the framework loads or builds the object.
- `export` makes the classes available to other files. The `./` imports refer to files in the same directory.

[Back to the steps](../ai-examples.md#build-the-address-book)

[Next step — Connect MySQL](address-book-database.md)
