# Register the action and its route

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

In `app/example/contact.ts`, import `ActionFlow` and add it above the existing class decorators.
In the root `config.yaml`, add `/contact/deduplicate` under `routes`.

## Completed `app/example/contact.ts`

```ts
import { ActionFlow }     from '@itrocks/action'
import { Representative } from '@itrocks/class-view'
import { Component }      from '@itrocks/composition'
import { Store }          from '@itrocks/store'
import { PhoneNumber }    from './phone-number'

@ActionFlow('output', 'deduplicate', { target: '#modal' })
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

In `@ActionFlow('output', 'deduplicate', { target: '#modal' })`, `output` is the contact details screen
and `deduplicate` is the action it offers. The `target` option opens the response in the framework's modal element.

## Completed `config.yaml`

```yaml
access:
  free: '*'

container:
  styleSheets:
    - /app/example/menu/menu.css

menu:
  Address book:
    /contact: Contacts

routes:
  /contact: /app/example/contact
  /contact/deduplicate: /app/example/contact/deduplicate
```

The new route points to `app/example/contact/deduplicate.ts`, which you will create in the next step.
The action operates on the contact selected from its details screen. Finish the action before trying the button.

[Back to the steps](../ai-examples.md#add-deduplication)

[Next step — Implement the merge](deduplication-action.md)
