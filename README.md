# my site

All the text is in `content/`. Edit a file, commit, push to `main`, and the site updates itself in a minute or two.

Leave the lines between the two `---` at the top of each file alone. Everything under them is normal markdown. A link is `[words](address)`.

| to do this | do this |
|---|---|
| change the bio | edit `content/home.md` |
| change the photo | replace `public/bighat.jpg` |
| add a paper | add a line to `content/papers.md` |
| add a talk | put the notes PDF in `public/notes/`, then add a line to `content/talks.md` |
| add a class | put its files in `public/teaching/`, then add it to `content/teaching.md` |
| retire a class | cut it from `content/teaching.md` and paste it into `content/former-classes.md` |
| add a CV | write it in `content/cv.md` |
| add a whole new page | add a file to `content/` with a `title` and `order` at the top, like the others |

Talks, cv and "former classes" stay hidden until there's something in them. Text inside `<!-- -->` doesn't count, so put new things below that part.

Anything in `public/` is linked without the word "public": `public/notes/my-talk.pdf` is `/notes/my-talk.pdf`. Avoid spaces in file names, they break links.

## see it on your computer

First time only: `npm install`. Then `npm run dev`. It updates as you save. Ctrl+C stops it.

## where the code is

- `src/style.css`: all the styling
- `src/layouts/Layout.astro`: the page shell
- `src/components/Menu.astro`: the menu
- `src/lib/content.js`: reads `content/` and decides what's hidden
