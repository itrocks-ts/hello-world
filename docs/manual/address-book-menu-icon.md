# Add the menu icon and run the address book

*This documentation was written by an artificial intelligence and may contain errors or approximations.
It has not yet been fully reviewed by a human. If anything seems unclear or incomplete,
please feel free to contact the author of this package.*

Run `mkdir -p app/example/menu` from the project root. Save these two files in that directory, then add the
`container` section to the root `config.yaml`.

## Completed `app/example/menu/address-book.svg`

```svg
<svg fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
	<path d="M7 4h12v16H7zM5 8h4m-4 4h4m-4 4h4m3-7h4m-4 4h4"
		stroke="#222" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
</svg>
```

The `viewBox` defines the 24-by-24 drawing area. The `path` draws the notebook outline and its marks.
`fill="none"` keeps the interior transparent. The stroke settings give the lines their colour, width and rounded ends.

## Completed `app/example/menu/menu.scss`

```scss
body > .app.menu > ul > li.address-book > h3 {
	background-image: url('address-book.svg');
}
```

The menu renders **Address book** as a list item with the class `address-book`. The selector applies the icon
to that item's heading (`h3`). The URL is relative to the compiled stylesheet, which Sass writes next to
`menu.scss` and the SVG.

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
```

`container.styleSheets` tells the standard application shell to load the generated `menu.css`.

## Try it

Run `npm run dev` from the project root. Open the address printed in the terminal and choose **Address book** →
**Contacts**. Click **New**, enter a name and an address, then use **+** in the phone numbers table to add two rows.
Enter one number per row and click **Save**. Reopen the contact from the list and check that both numbers are shown.
Press Ctrl+C in the terminal before moving on to deduplication.

[Back to the steps](../ai-examples.md#build-the-address-book)

[Next step — Install the deduplication dependencies](deduplication-dependencies.md)
