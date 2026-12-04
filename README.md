# manuelmartinrico.github.io

Source of <https://manuelmartinrico.github.io>: a personal site in the form of a CV, drawn as a vintage desktop window. It is published in English at `/` and in Spanish at `/es/`.

It is a static site. There is no server, database or build pipeline of its own: GitHub Pages builds it with Jekyll on every push to `main` and serves the result, which is one HTML file per language, one stylesheet and one small script.

## Technology

| Piece | What it does here |
|---|---|
| **GitHub Pages** | Hosts the site and runs the build. No workflow file is needed in the repo. |
| **Jekyll** | Static site generator built into GitHub Pages. It joins the layout, the page and the data into `index.html`. |
| **Liquid** | Jekyll's template language: the `{{ ... }}` and `{% ... %}` tags in the HTML files. |
| **Sass (SCSS)** | Lets the styles live in several files. Jekyll compiles them into a single `main.css`. |
| **CSS custom properties** | The design tokens (`--face`, `--title`, ...). The browser reads them directly; they are not Sass variables. |
| **JavaScript** | About 25 lines with no dependencies. Optional, see [Views](#views). |

Deliberately absent: plugins, Node, bundlers, frameworks, web fonts and analytics.

GitHub Pages pins old versions (Jekyll 3.10 at the time of writing), and its Sass converter predates Sass modules. That is why the stylesheets use `@import` and not `@use`.

## How the page is built

```
_data/en.yml + index.html ─────┐
_data/es.yml + es/index.html ──┼──> _layouts/default.html + _includes/ ──> index.html, es/index.html
_data/site.yml, _config.yml ───┘

_sass/*.scss ──> assets/css/main.scss ──> assets/css/main.css
assets/js/menu.js ──> copied as is
```

## File structure

```
_config.yml              site title; files Jekyll must not publish
index.html               the English page: only `lang: en` and the views include
es/index.html            the Spanish page: only `lang: es` and the views include
_layouts/
  default.html           the window frame: title bar, menu, body slot, status bar
_includes/
  views.html             every view with its group boxes, then the button row
  atoms/
    button.html          one raised button (label, href, default)
    menu-item.html       one menu entry (id, label, status)
  molecules/
    list-row.html        one row of a list (name, optional title, text)
_data/
  en.yml                 all the English text: the views, their boxes and rows
  es.yml                 the same in Spanish, with the same structure
  site.yml               what both languages share: stack and contact links
_sass/
  _tokens.scss           colours, font, font sizes, touch target
  _base.scss             page defaults and the focus ring
  _atoms.scss            surfaces, button, caption glyph, menu item, status cell
  _molecules.scss        title bar, menu bar, group box, view, list view, button row, status bar
  _organisms.scss        the window
assets/
  favicon.svg            the tab icon: the window at 16 px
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

Changing a token repaints the whole site. No colour is written outside `_tokens.scss`, except in the favicon, which cannot read them.

The HTML follows the same idea only where it removes repetition: the button, the menu entry and the list row are includes; the rest is written directly in the layout and the page.

## Views

The menu works like a set of tabs. Each entry is a plain link to a view (`/#experience`), and CSS shows only the view named in the address with `:target`, or the first one when the address names none. So every view has its own address, the Back button returns to the previous one, and the menu works with scripts turned off.

The rule that hides the other views needs `:has()`. A browser without it ignores the rule and shows all the views one after another. Print does the same on purpose, so the page prints as a full CV.

`menu.js` adds three things: it marks the menu entry of the view on screen, it writes that view's message in the status bar, and it makes the language link open the same view. It reads the address on load and on every change.

## Languages

A page takes its language from `lang` in its front matter, and the layout and the include read every text from `_data/<lang>.yml`. The two data files must keep the same structure and the same view ids; only the text differs.

## Changing the content

| To change | Edit |
|---|---|
| Any text, row or view | `_data/en.yml` and `_data/es.yml`, both. The menu and the counts in the status bar follow. |
| Contact buttons, stack | `_data/site.yml` |
| Title | `_config.yml` |

A new view, such as Projects, is one more entry under `views` in both data files.

Push to `main` and GitHub Pages rebuilds the site.
