# Writing the design site

The site has two readers:

- **People making something in the company's name**: a presentation, a post, a document, a sign.
  They need the logo, the colours and the type, ready to copy, and the few rules that keep them
  right. They do not know what a component, a prop or a token is, and should never need to.
- **Developers** building one of the company's apps. They need to see the kit in the company's
  look, and then get the code. How each part of the kit is used is written once, on the kit's own
  site (https://design.mementoit.no): link to it, do not copy it.

Write so that both can use a page without reading all of it.

## The picture first

Every page and every section starts with the live example (`<Demo>`) or the image, right under
the heading, with at most one or two sentences before it. A reader sees what a thing is before
reading about it.

## Then the rules, short, in plain words

- **«When to use»**: one to three bullets, each a situation the reader recognises.
- **Do / Don't**: `::: tip Do` and `::: danger Don't`, side by side in a `<div class="tips">`, one
  or two bullets each. The rule that matters most, not every rule.
- No reasons longer than a clause.

Above the developers' fold: no prop names, class names, CSS variables, file paths or code words in
running text. Say "the filled button", "the grey caption", not `variant="default"` or
`--muted-foreground`. Component names (Callout, Select) are fine as headings: developers search
for them.

Short sentences. No history ("since 0.2.0", "the old logo"): that belongs in the commit messages
and the changelog.

## Developers get a fold

Everything technical goes in one fold at the end of the page (or of a section):

```md
::: details For developers

The import, the file paths, the values, the gotchas, and the demos' source:

<<< ./demos/LogoSet.vue

:::
```

## The colour rule

Every page keeps it, in words and in its examples: the brand's colour is the product at work and
what you can act with, orange waits on you, red is broken or urgent. Done and fine are grey, not
green. (In the kit's own theme the brand's colour is Memento IT's blue; in this one it is the
company's.)

## Words

- The language of the company's people, the one `lang` names in `docs/.vitepress/config.ts`, and
  the site's own words with it (the menu, the search, the top bar). In English: plain, with
  British spelling (colour, centre).
- The demos' data is the company's world: its customers, its products, its people.
- Never invent a rule. A rule comes from the company's brand manual (through
  `profil/tokens.json`), the README, CLAUDE.md, or the kit's own site.

## Placeholders

A page made from the template says what the company's version must hold in a warning block
titled with the placeholder marker the README names. Replace the section and remove the block;
never leave one on a page that holds the company's own content.
