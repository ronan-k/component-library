# Component Library

Live: https://ronan-k.github.io/component-library/

33 interface components in ten visual styles. Plain HTML, CSS and a little JavaScript: no build, no dependency.

- `index.html`: the gallery, with search and the style switcher.
- `component.html?c=button`: one component, its code, and the same component in all ten styles.
- `styles.css`: the ten styles, as variables for colour, shape, type and motion.
- `components/`: the components. Each one is `{ id, name, note, html, css, init }` and reads only the style variables.

## Use a component

Open its page, copy the HTML, the CSS, the JavaScript when there is some, and the style variables. The CSS uses native nesting under one class, so it does not leak into your page.

## Make your own style

Copy a block of `styles.css`, rename it and change the values.

## Work on it

Serve the folder with any static server. `check.html` pastes the code of every component into a plain page and compares it with the preview, in each style.

## Licence

Code: MIT. Fonts in `fonts/`: SIL Open Font License 1.1, one licence file per family.
