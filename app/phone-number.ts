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
