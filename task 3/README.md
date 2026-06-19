# Greystone Café — Website

A clean, modern, monochrome café website built with plain HTML, CSS, and JavaScript.
No frameworks. No dependencies. Just fast, semantic code.

## File Structure

```
cafe-website/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All styles (tokens, layout, components)
├── js/
│   └── main.js         ← Nav, tabs, form handling, animations
└── README.md
```

## Sections Included

| Section       | Description                                          |
|---------------|------------------------------------------------------|
| Hero          | Full-viewport landing with headline and CTA buttons  |
| Menu          | Tabbed menu (Coffee / Food / Cold Drinks)            |
| Gallery       | 5-tile grid with placeholder slots for real photos   |
| Reservations  | Contact info + booking form with validation          |
| Footer        | Links and branding                                   |

## How to Customise

### 1. Change the café name
Search and replace `Greystone` in `index.html` with your café's name.

### 2. Add real photos
Replace each `.gallery__item` `<div>` with an `<img>` tag:
```html
<div class="gallery__item gallery__item--tall">
  <img src="images/interior.jpg" alt="Café interior" style="width:100%;height:100%;object-fit:cover" />
</div>
```

### 3. Update menu items
Edit the `.menu__item` blocks inside each tab panel in `index.html`.

### 4. Update contact info
Find the `.reserve__contact` section and update phone, email, and address.

### 5. Connect the form
In `js/main.js`, replace the `setTimeout` simulation block with a real API call
(e.g. EmailJS, Formspree, or your own backend):

```js
// Replace this block:
setTimeout(() => { ... }, 1200);

// With something like:
await emailjs.send('service_id', 'template_id', formData);
```

### 6. Change the accent colour
In `css/style.css`, update the `--accent` token:
```css
--accent: #C8A96E; /* ← change this hex */
```

## Pitch Notes (for Task 3)

**Problem solved:** Most local café websites are either non-existent or outdated.
This site gives the business a professional digital presence with:
- Online table reservations → reduces phone workload
- Clear menu display → sets expectations, reduces order confusion
- Gallery section → Instagram-friendly, drives walk-ins
- Mobile-responsive → captures the majority smartphone audience

**Tech used:** HTML5, CSS3 (custom properties, grid, flexbox), Vanilla JavaScript
**No build tools required** — open `index.html` directly in a browser.
