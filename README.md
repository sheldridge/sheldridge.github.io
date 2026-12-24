# my site

All the text is in `content/`. Edit a file, commit, push to `main`, and the site updates itself in a minute or two.

Leave the lines between the two `---` at the top of each file alone. Everything under them is normal markdown. A link is `[words](address)`.

| to do this | do this |
|---|---|
| change the bio | edit `content/home.md` |
| change the photo | replace `bighat.jpg` |
| add a paper | add a line to `content/papers.md` |
| add a talk | put the notes PDF in `notes/`, then add a line to `content/talks.md` |
| add a class | put its files in `teaching/`, then add it to `content/teaching.md` |
| retire a class | cut it from `content/teaching.md` and paste it into `content/former-classes.md` |
| add a CV | write it in `content/cv.md` |

Talks, cv and "former classes" stay hidden until there's something in them. Text inside `<!-- -->` doesn't count, so put new things below that part.

File names with spaces break links. Use dashes: `notes/my-talk.pdf`.
