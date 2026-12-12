# Research portfolio

A one-page site for a PhD researcher, built with [Zola](https://www.getzola.org) (0.23 or newer) and Bootstrap 6.

    zola serve     # preview at http://127.0.0.1:1111
    zola build     # write the site to public/

## Where to edit

| What | File |
| --- | --- |
| Name, role, intro, email, CV, profile links, site address | `zola.toml` |
| Research questions and papers (draws the map) | `data/research.toml` |
| Projects, teaching, talks, education | `data/cv.toml` |
| About text | `content/_index.md` |
| Colours, type, layout | `static/css/site.css` |

All the text is placeholder. Before publishing, run
`grep -rnE 'example\.com|Lastname|Your (Field|University)' zola.toml data content`
to find what is left.

## Bootstrap

`static/vendor/bootstrap.min.css` is Bootstrap 6.0.0-alpha.2, unmodified apart from
removing the source map link. It is a pre-release, so class names may change before 6.0.
Theme overrides live at the top of `site.css`; component styles sit in Bootstrap's `custom` layer.
