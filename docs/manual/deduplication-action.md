# Implement the preview and merge

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

Run `mkdir -p app/example/contact` from the project root and create `deduplicate.ts` in that directory.

## Completed `app/example/contact/deduplicate.ts`

```ts
import { Action }       from '@itrocks/action'
import { Need }         from '@itrocks/action'
import type { Request } from '@itrocks/action-request'
import { Confirm }      from '@itrocks/confirm'
import { escapeHtml }   from '@itrocks/form-controls'
import type { Mysql }   from '@itrocks/mysql'
import { Response }     from '@itrocks/request-response'
import { dataSource }   from '@itrocks/storage'
import { Contact }      from '../contact'
import { PhoneNumber }  from '../phone-number'

@Need('object')
export class Deduplicate extends Action<Contact>
{

	async html(request: Request<Contact>)
	{
		const confirm   = new Confirm<Contact>()
		const confirmed = request.request.method === 'POST' ? confirm.confirmed(request) : undefined
		request = confirmed ?? request

		const data = dataSource() as Mysql
		const keep = await data.searchOne(Contact, { id: request.ids[0] })
		if (!keep) {
			return new Response('Contact not found.', 404)
		}

		const matches = await data.search(Contact, { address: keep.address, name: keep.name })
		const duplicate = matches.find(contact =>
			(contact.id !== keep.id) && (!confirmed || (String(contact.id) === request.data.duplicateId))
		)
		if (!duplicate) {
			return new Response('No matching duplicate found.', 404)
		}

		const keptPhones      = await data.readCollection(keep, 'phoneNumbers', PhoneNumber)
		const duplicatePhones = await data.readCollection(duplicate, 'phoneNumbers', PhoneNumber)
		const numbers         = [...new Set([...keptPhones, ...duplicatePhones].map(phone => phone.number))]

		if (!confirmed) {
			const name = escapeHtml(keep.name)
			const list = numbers.map(escapeHtml).join(', ') || 'none'
			request.data.duplicateId = String(duplicate.id)
			return confirm.html(request,
				`Keep ${name} (#${keep.id}) and remove duplicate #${duplicate.id}.\nPhone numbers to keep are ${list}.`,
				'merge duplicates', 'main')
		}

		await data.transaction(async () => {
			const existing = new Map(keptPhones.map(phone => [phone.number, phone]))
			keep.phoneNumbers = numbers.map(number => existing.get(number) ?? Object.assign(new PhoneNumber(), { number }))
			await data.save(keep)
			await data.delete(duplicate)
		})
		return new Response('', 303, { location: '/contact' })
	}

}
```

- **Read the selected contact.** `Action<Contact>` associates the action with the model. `@Need('object')`
  declares that it requires an existing record. `html()` handles the browser request, and `request.ids[0]`
  identifies the open contact. The action reads it using the configured MySQL data source.
- **Find a match.** Search for the same name and address and exclude the open contact by ID. On confirmation,
  require the candidate ID saved with the preview. If the open contact or a matching duplicate is missing,
  return HTTP `404` with a message.
- **Collect the numbers.** `readCollection()` loads the owned phone records for each contact. `map()` extracts
  their number strings, and a `Set` keeps one of each identical string. Formatting differences such as spaces
  produce distinct values.
- **Show the preview.** Until a valid confirmation arrives, escape the name and phone numbers with `escapeHtml()`
  and pass the proposed change to `Confirm.html()`. Store `duplicateId` in the request so the confirmation
  targets the same candidate. `'merge duplicates'` labels the dialog and `'main'` targets the main page area
  when the form is submitted.
- **Apply the confirmed change.** On a `POST`, `Confirm.confirmed()` checks the confirmation and restores
  the original request data. The action runs the lookup again, reuses phone records already owned by the kept
  contact and creates records for the remaining numbers. The transaction saves the kept contact and deletes
  the duplicate together. The `303` response directs the browser back to `/contact` after the merge.

[Back to the steps](../ai-examples.md#add-deduplication)

[Next step — Add the action icon and try the merge](deduplication-icon.md)
