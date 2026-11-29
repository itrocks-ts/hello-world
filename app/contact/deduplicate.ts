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
