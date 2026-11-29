# Add the action icon and try the merge

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

Save the SVG and SCSS files next to `deduplicate.ts` under `app/example/contact/`. Then add the `css` option
to the `ActionFlow` decorator in `app/example/contact.ts`.

## Completed `app/example/contact/deduplicate.svg`

```svg
<svg fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
	<path d="M5 6h2c4 0 3 6 7 6h5M5 18h2c4 0 3-6 7-6m2-3 3 3-3 3"
		stroke="#222" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
</svg>
```

The `viewBox` sets the 24-by-24 drawing area. The stroke draws two paths converging into one arrow.
The transparent fill and rounded ends match the menu icon.

## Completed `app/example/contact/deduplicate.scss`

```scss
ul.actions > li.deduplicate {
	background-image: url('deduplicate.svg');
}
```

The action bar uses `deduplicate` as the class on the action's list item. The selector applies the SVG to
that item. Its URL is relative to `deduplicate.css`, which Sass writes beside the SCSS source.

## Completed `app/example/contact.ts`

```ts
import { ActionFlow }     from '@itrocks/action'
import { Representative } from '@itrocks/class-view'
import { Component }      from '@itrocks/composition'
import { Store }          from '@itrocks/store'
import { PhoneNumber }    from './phone-number'

@ActionFlow('output', 'deduplicate', { css: '/app/example/contact/deduplicate.css', target: '#modal' })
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

The `css` option tells it.rocks to load the generated stylesheet for **Deduplicate**.

## Try it

1. Run `npm run dev` and open **Address book** → **Contacts**.
2. Create two contacts with the same name and postal address. Give the first `06 12 34 56 78` and
   `06 98 76 54 32`, and the second `06 12 34 56 78` and `07 11 22 33 44`.
3. Open the first contact's details and click **Deduplicate**. Check that the dialog identifies which record
   will be removed and lists three numbers. Cancel once and check that both records are still in the list.
4. Open the same contact again, choose **Deduplicate**, and confirm. Check that one of the matching contacts
   remains and that its details show each of the three numbers once.

[Back to the steps](../ai-examples.md#add-deduplication)
