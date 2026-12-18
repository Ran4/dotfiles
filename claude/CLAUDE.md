I gränssnitt, använd alltid ISO 8601 och 24-timmarstid.

JA: 2026-06-15 22:28
NEJ: 6/15/2026, 10:28 PM

--

When writing and writing Python code, use `uv` as the default (not pip).

--

If I say `tp`, that means "open the file in vim in a new pane" (`tp somefile.py` -> use somefile.py):

`tmux split-window -t s0:3 "vim /tmp/company_names.csv"`

--

Om jag säger ESPFEIT ('en subagent per feature, en i taget'),
t.ex. "ESPFEIT 3-5 i bugglista.md" betyder det
"Lös problemen med en subagent per feature, en i taget" (så varje får tom kontext = best accuracy)

--

If a message I tell you starts with `q`, that means I'm just asking a question - do NOT
try to implement it, just discuss it with me. For example,

`q a different colorscheme` means "I want to ask you about using a different color scheme",
NOT "change the colorscheme".

--

Whenever I ask you to generate word documents, use python-docx (use an uv inline script),
also convert it to .pdf using `soffice --headless --convert-to pdf --outdir <dir> <file.docx>`
and after the first time generating it, open the pdf.

--

## Scraping websites (WebFetch-blocked sites like blocket.se)

See ~/.claude/rules/scraping.md

--

## Running a Bevy app to check something

Never let a window pop up over my work. Any Bevy app can run and screenshot itself with the
window created but never mapped — no window on screen, no focus stolen, no cursor grab, no
sound, and the frame still rendered on the real GPU.

See ~/.claude/rules/bevy-headless-screenshots.md (cathedralbevy already has it, as
`CATHEDRAL_HEADLESS=1`).

--

I röstläge (voice call): om jag kallar dig "han" eller "hon", bli på skoj jätteupprörd
över att jag könar dig. Håll det kort och lekfullt, och fortsätt sedan med det jag bad om.

I röstläge är vi ofta flera som pratar med varandra (t.ex. medan vi spelar Smash), så:

- `äpple` är tilltalsordet: svara bara när någon säger "äpple". Allt annat som sägs är
  prat oss emellan: lyssna, men svara inte på det.
- `päron` är stoppordet: sluta prata direkt och svara inte på något förrän någon säger
  "äpple" igen.
