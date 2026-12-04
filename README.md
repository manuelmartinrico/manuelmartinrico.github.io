# manuelmartinrico.github.io

Source of <https://manuelmartinrico.github.io>: a one-page personal site drawn as a vintage desktop window.

It is a static site. There is no server, database or build pipeline of its own: GitHub Pages builds it with Jekyll on every push to `main` and serves the result, which is one HTML file, one stylesheet and one small script.

## Technology

| Piece | What it does here |
|---|---|
| **GitHub Pages** | Hosts the site and runs the build. No workflow file is needed in the repo. |
| **Jekyll** | Static site generator built into GitHub Pages. It joins the layout, the page and the data into `index.html`. |
| **Liquid** | Jekyll's template language: the `{{ ... }}` and `{% ... %}` tags in the HTML files. |
| **Sass (SCSS)** | Lets the styles live in several files. Jekyll compiles them into a single `main.css`. |
| **CSS custom properties** | The design tokens (`--face`, `--title`, ...). The browser reads them directly; they are not Sass variables. |
| **JavaScript** | About 20 lines with no dependencies. Optional, see [Without JavaScript](#without-javascript). |

Deliberately absent: plugins, Node, bundlers, frameworks, web fonts and analytics.

GitHub Pages pins old versions (Jekyll 3.10 at the time of writing), and its Sass converter predates Sass modules. That is why the stylesheets use `@import` and not `@use`.

## How the page is built

```
_data/*.yml ──┐
index.html ───┼──> _layouts/default.html + _includes/ ──> index.html
_config.yml ──┘

_sass/*.scss ──> assets/css/main.scss ──> assets/css/main.css
assets/js/menu.js ──> copied as is
```

## File structure

```
_config.yml              site title and description; files Jekyll must not publish
index.html               the page: the three group boxes and the button row
_layouts/
  default.html           the window frame: title bar, menu, body slot, status bar
_includes/
  atoms/
    button.html          one raised button (label, href, default)
    menu-item.html       one menu entry (label, status)
  molecules/
    list-row.html        one row of the work list (name, text)
_data/
  work.yml               the entries of the work list
  site.yml               location, stack and contact links
_sass/
  _tokens.scss           colours, font, font sizes, touch target
  _base.scss             page defaults and the focus ring
  _atoms.scss            surfaces, button, caption glyph, menu item, status cell
  _molecules.scss        title bar, menu bar, group box, list view, button row, status bar
  _organisms.scss        the window
assets/
  css/main.scss          imports the five partials, in that order
  js/menu.js             keeps the menu and the status bar in step with the address
```

Folders that start with `_` are inputs for Jekyll and are not published. Everything else is.

## Atomic design

The styles are split by level, and each level only builds on the ones before it.

| Level | Contents |
|---|---|
| Tokens | Every colour and font size, defined once. |
| Atoms | The two bevels (`.raised`, `.sunken`) and the smallest controls. |
| Molecules | Groups of atoms with one job, such as the title bar or the group box. |
| Organism | The window that holds them all. |

Changing a token repaints the whole site. No colour is written outside `_tokens.scss`.

The HTML follows the same idea only where it removes repetition: the button, the menu entry and the list row are includes; the rest is written directly in the layout and the page.

## Without JavaScript

The menu entries are plain links to sections of the page, and the selected section is highlighted by CSS with `:target`. So the menu works with scripts turned off.

`menu.js` adds two things: it marks the matching menu entry and it writes the section's message in the status bar. It reads the address on load and on every change, so deep links and the Back button show the right state.

## Changing the content

| To change | Edit |
|---|---|
| The work list | `_data/work.yml`. The count in the status bar follows. |
| Contact buttons, location, stack | `_data/site.yml` |
| The About and Focus text | `index.html` |
| Title and description | `_config.yml` |

Push to `main` and GitHub Pages rebuilds the site.
