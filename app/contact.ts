import { ActionFlow }     from '@itrocks/action'
import { Representative } from '@itrocks/class-view'
import { Component }      from '@itrocks/composition'
import { Store }          from '@itrocks/store'
import { PhoneNumber }    from './phone-number'

@ActionFlow('output', 'deduplicate', { css: '/app/contact/deduplicate.css', target: '#modal' })
@Representative('name')
@Store()
export class Contact
{

	address = ''

	name = ''

	@Component()
	phoneNumbers!: PhoneNumber[]

}
