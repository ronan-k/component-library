# Component Library

**One set of parts. Ten looks.** 40 interface components in plain HTML, CSS and a little JavaScript. No build, no dependency: open one, copy it, paste it.

[![The same booking card, chart and dial in each of the ten styles](assets/styles.gif)](https://ronan-k.github.io/component-library/)

**[Try it live](https://ronan-k.github.io/component-library/)**

## What makes it different

- **The style is separate from the component.** A component only reads variables for colour, shape, type and motion. Change the style and everything follows, down to how a button moves when pressed.
- **The code you copy is the code you saw.** An automatic check pastes every component into a plain page and compares its size with the live preview in all ten styles.
- **Native first.** Real checkboxes, radio buttons, `dialog`, `details` and popovers, so the keyboard works. Motion is cut when the system asks for less.

## The components

| Kind | Components |
| --- | --- |
| Signature | [Booking card](https://ronan-k.github.io/component-library/component.html?c=booking), [Scrub chart](https://ronan-k.github.io/component-library/component.html?c=scrub-chart), [Slide to pay](https://ronan-k.github.io/component-library/component.html?c=slide-pay), [Live island](https://ronan-k.github.io/component-library/component.html?c=island), [Dial](https://ronan-k.github.io/component-library/component.html?c=dial), [Opening pills](https://ronan-k.github.io/component-library/component.html?c=sleep-pills), [Tray](https://ronan-k.github.io/component-library/component.html?c=tray) |
| Actions | [Button](https://ronan-k.github.io/component-library/component.html?c=button), [Status button](https://ronan-k.github.io/component-library/component.html?c=button-status), [Hold to confirm](https://ronan-k.github.io/component-library/component.html?c=button-hold), [Switch](https://ronan-k.github.io/component-library/component.html?c=toggle), [Segmented control](https://ronan-k.github.io/component-library/component.html?c=segmented), [Like](https://ronan-k.github.io/component-library/component.html?c=like), [Stepper](https://ronan-k.github.io/component-library/component.html?c=stepper) |
| Inputs | [Text field](https://ronan-k.github.io/component-library/component.html?c=text-field), [Checkbox list](https://ronan-k.github.io/component-library/component.html?c=checkbox), [Code field](https://ronan-k.github.io/component-library/component.html?c=code-field), [Slider](https://ronan-k.github.io/component-library/component.html?c=slider), [Tag input](https://ronan-k.github.io/component-library/component.html?c=tags), [Rating](https://ronan-k.github.io/component-library/component.html?c=rating) |
| Display | [Card](https://ronan-k.github.io/component-library/component.html?c=card), [Stat](https://ronan-k.github.io/component-library/component.html?c=stat), [Accordion](https://ronan-k.github.io/component-library/component.html?c=accordion), [Table](https://ronan-k.github.io/component-library/component.html?c=table), [Avatar stack](https://ronan-k.github.io/component-library/component.html?c=avatars), [Timeline](https://ronan-k.github.io/component-library/component.html?c=timeline) |
| Feedback | [Toast with undo](https://ronan-k.github.io/component-library/component.html?c=toast), [Dialog](https://ronan-k.github.io/component-library/component.html?c=dialog), [Progress](https://ronan-k.github.io/component-library/component.html?c=progress), [Skeleton](https://ronan-k.github.io/component-library/component.html?c=skeleton), [Notice](https://ronan-k.github.io/component-library/component.html?c=notice) |
| Navigation | [Tabs](https://ronan-k.github.io/component-library/component.html?c=tabs), [Menu](https://ronan-k.github.io/component-library/component.html?c=menu), [Dock](https://ronan-k.github.io/component-library/component.html?c=dock), [Pagination](https://ronan-k.github.io/component-library/component.html?c=pagination) |
| Motion | [Headline reveal](https://ronan-k.github.io/component-library/component.html?c=headline), [Marquee](https://ronan-k.github.io/component-library/component.html?c=marquee), [Tilt card](https://ronan-k.github.io/component-library/component.html?c=tilt-card), [Card stack](https://ronan-k.github.io/component-library/component.html?c=stack), [Before and after](https://ronan-k.github.io/component-library/component.html?c=reveal-slider) |

## Use a component

1. Open its page and pick a style.
2. Copy the HTML, the CSS, the JavaScript when there is some, and the style variables.
3. For a second one on the same page, press Copy again on the HTML: ids and group names change each time, so the two stay independent.

The CSS uses native nesting under one class, so it does not leak into your page. The styles use the open fonts in `fonts/`, and fall back to system fonts without them.

## Make your own style

Copy a block of `styles.css`, rename it and change the values.

## Work on it

Serve the folder with any static server, for example `python3 -m http.server`.

- `index.html`: the gallery, with search and the style switcher.
- `component.html?c=button`: one component, its code, and the same component in all ten styles.
- `styles.css`: the ten styles.
- `components/`: the components. Each one is `{ id, name, note, html, css, init }`.
- `check.html`: the check described above. It runs on every push.

## Thanks

The behaviour of the signature components was studied in [Open UI](https://github.com/21ar/open-ui), a collection of recorded interactions. The code and drawings here are original.

## Licence

Code: MIT. Fonts in `fonts/`: SIL Open Font License 1.1, one licence file per family.
