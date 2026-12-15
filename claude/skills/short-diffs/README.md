# short-diffs

En mod för Claude Code i terminalen. Den visar en rad i stället för hela diffen när
Claude ändrar en fil med Edit eller Write:

```
● Update(tire_data.html)
  ⎿  Added 43 lines
```

`Ctrl+O` visar hela diffen som vanligt, och ett tryck till döljer den igen.
`/diff` visar alla ocommittade ändringar samlat.

## Vad den inte rör

- Felmeddelanden och andra verktyg, även diffar under Bash-kommandon.
- Desktop-appen, VS Code och mobilen.
- Vad Claude ser eller gör. Bara visningen i terminalen ändras.

Inte testat: Code Mode (`CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1`), där Claude ändrar
filer inifrån skript.

## Ladda och ta bort

Mappen ligger i `~/dotfiles/claude/skills/` och symlänkas till `~/.claude/skills/` av
`makesymlinks.sh`, så modden laddas automatiskt i nya sessioner. Skriv `/reload-plugins` i
sessioner som redan är igång. Radera symlänken för att ta bort den.

## Ändra

- `hooks/register.tsx`: all logik. Texten byggs i `summarize`.
- `hooks/register.test.tsx`: testerna.
- `.claude-plugin/types/`: genereras av Claude Code, ändra inte.

```bash
claude plugin validate ~/.claude/skills/short-diffs
claude plugin test ~/.claude/skills/short-diffs
```

Byggd och testad med Claude Code 2.1.347 (2026-12-15).
